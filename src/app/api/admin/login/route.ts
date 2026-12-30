import { adminCookieName, adminCookieValue, tokenMatches } from "@/lib/admin";

export async function POST(request: Request) {
  let body: { token?: string };
  try {
    body = (await request.json()) as { token?: string };
  } catch {
    return Response.json({ ok: false, error: "Enter the admin access token." }, { status: 400 });
  }
  if (!tokenMatches(body.token ?? "")) {
    return Response.json({ ok: false, error: "That access token is not valid." }, { status: 401 });
  }
  const value = await adminCookieValue();
  const response = Response.json({ ok: true });
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.headers.append(
    "set-cookie",
    `${adminCookieName()}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800${secure}`,
  );
  return response;
}
