import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";
import { getIdentity } from "../../cursor/identity";
import { sql } from "./db";

const COOKIE = "juafix_admin";

async function signingSecret() {
  const rows = await sql<{ value: string }>("select value from app_secrets where name = $1", [
    "admin_cookie",
  ]);
  if (rows[0]?.value) return rows[0].value;
  const value = randomBytes(32).toString("hex");
  await sql(
    "insert into app_secrets (name, value) values ($1, $2) on conflict (name) do nothing",
    ["admin_cookie", value],
  );
  const stored = await sql<{ value: string }>("select value from app_secrets where name = $1", [
    "admin_cookie",
  ]);
  return stored[0]?.value ?? value;
}

function sign(secret: string, value: string) {
  return createHmac("sha256", secret).update(value).digest("hex");
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function adminCookieValue() {
  const secret = await signingSecret();
  return sign(secret, "juafix-admin-ok");
}

export async function requestIsAdmin(request: Request): Promise<boolean> {
  const identity = await getIdentity(request);
  const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
  if (identity.verified && (!published || identity.appVisibility !== "public")) {
    return true;
  }
  const token = process.env.ADMIN_ACCESS_TOKEN?.trim() ?? "";
  if (!token) return false;
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(/(?:^|;\s*)juafix_admin=([^;]+)/);
  if (!match) return false;
  const expected = await adminCookieValue();
  return safeEqual(decodeURIComponent(match[1]), expected);
}

export async function pageIsAdmin(): Promise<boolean> {
  const incoming = await headers();
  return requestIsAdmin(new Request("http://juafix.local/admin", { headers: incoming }));
}

export function adminCookieName() {
  return COOKIE;
}

export function tokenMatches(candidate: string) {
  const token = process.env.ADMIN_ACCESS_TOKEN?.trim() ?? "";
  if (!token || !candidate) return false;
  return safeEqual(candidate, token);
}
