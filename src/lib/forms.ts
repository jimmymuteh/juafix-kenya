import { randomUUID } from "node:crypto";
import { EPRA_CLASSES, QUOTE_NEEDS, SERVICES, countyName } from "./catalog";
import { sql } from "./db";
import { normalizeKenyanPhone } from "./phone";

const SERVICE_IDS = new Set(SERVICES.map((service) => service.id));

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

async function tooMany(kind: string, phone: string) {
  const rows = await sql<{ count: string }>(
    `select count(*)::text as count from form_events
     where kind = $1 and phone = $2 and created_at > now() - interval '1 hour'`,
    [kind, phone],
  );
  return Number(rows[0]?.count ?? 0) >= 6;
}

async function recordEvent(kind: string, phone: string) {
  await sql("insert into form_events (kind, phone) values ($1, $2)", [kind, phone]);
}

export async function saveQuote(body: Record<string, unknown>) {
  if (clean(body.company_website, 80)) return { ok: true as const, id: "ignored" };
  const name = clean(body.name, 80);
  const phone = normalizeKenyanPhone(clean(body.phone, 24));
  const county = countyName(clean(body.county, 40));
  const town = clean(body.town, 60);
  const need = clean(body.need, 40);
  const notes = clean(body.notes, 800);
  const budgetRaw = clean(body.budget, 12);
  const budget = budgetRaw === "" ? null : Number(budgetRaw);

  if (name.length < 2) return { ok: false as const, error: "Enter your name." };
  if (!phone) return { ok: false as const, error: "Enter a Kenyan WhatsApp number, for example 0712 345 678." };
  if (!county) return { ok: false as const, error: "Choose a county." };
  if (town.length < 2) return { ok: false as const, error: "Enter your town or estate." };
  if (!QUOTE_NEEDS.includes(need as (typeof QUOTE_NEEDS)[number])) {
    return { ok: false as const, error: "Choose what you need." };
  }
  if (budget !== null && (!Number.isFinite(budget) || budget < 0 || budget > 100_000_000)) {
    return { ok: false as const, error: "Enter the budget in Kenya shillings, or leave it blank." };
  }
  if (await tooMany("quote", phone)) {
    return { ok: false as const, error: "Too many requests from this number. Try again in an hour." };
  }

  const id = randomUUID();
  await sql(
    `insert into quote_requests (id, name, phone, county, town, need, budget_kes, notes)
     values ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [id, name, phone, county, town, need, budget === null ? null : Math.round(budget), notes],
  );
  await recordEvent("quote", phone);
  return { ok: true as const, id };
}

export async function saveListing(body: Record<string, unknown>) {
  if (clean(body.company_website, 80)) return { ok: true as const, id: "ignored" };
  const businessName = clean(body.businessName, 100);
  const county = countyName(clean(body.county, 40));
  const town = clean(body.town, 60);
  const phone = normalizeKenyanPhone(clean(body.phone, 24));
  const website = clean(body.website, 160);
  const notes = clean(body.notes, 800);
  const epraClass = clean(body.epraClass, 4).toUpperCase();
  const epraNumber = clean(body.epraNumber, 40);
  const services = Array.isArray(body.services)
    ? body.services.filter((item): item is string => typeof item === "string" && SERVICE_IDS.has(item as never))
    : [];

  if (businessName.length < 2) return { ok: false as const, error: "Enter the business name." };
  if (!county) return { ok: false as const, error: "Choose a county." };
  if (town.length < 2) return { ok: false as const, error: "Enter the town." };
  if (!phone) return { ok: false as const, error: "Enter a Kenyan phone or WhatsApp number." };
  if (services.length === 0) return { ok: false as const, error: "Choose at least one service." };
  if (epraClass && !EPRA_CLASSES.includes(epraClass as (typeof EPRA_CLASSES)[number])) {
    return { ok: false as const, error: "Choose a valid EPRA class, or leave it blank." };
  }
  if (website && !/^https?:\/\/[^\s]+$/i.test(website)) {
    return { ok: false as const, error: "Website must start with http:// or https://." };
  }
  if (await tooMany("listing", phone)) {
    return { ok: false as const, error: "Too many requests from this number. Try again in an hour." };
  }

  const id = randomUUID();
  await sql(
    `insert into listing_requests (
      id, business_name, county, town, services, epra_class, epra_number, phone, website, notes, status
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'pending')`,
    [id, businessName, county, town, services, epraClass, epraNumber, phone, website, notes],
  );
  await recordEvent("listing", phone);
  return { ok: true as const, id };
}
