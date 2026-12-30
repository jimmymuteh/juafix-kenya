import { randomUUID } from "node:crypto";
import { sql } from "./db";
import { LEAD_STATUSES, type AdminQuote, type LeadSale, type LeadStatus } from "./lead-types";

export { LEAD_STATUSES, type AdminQuote, type LeadSale, type LeadStatus };

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function listAdminQuotes(): Promise<AdminQuote[]> {
  const quotes = await sql<Omit<AdminQuote, "sales">>(
    `select id, name, phone, county, town, need, budget_kes, notes, status, payment_notes, created_at
     from quote_requests order by created_at desc limit 200`,
  );
  const sales = await sql<LeadSale>(
    `select id, quote_id, business_name, amount_kes, payment_ref, notes, created_at
     from lead_sales order by created_at desc`,
  );
  return quotes.map((quote) => ({
    ...quote,
    status: LEAD_STATUSES.includes(quote.status) ? quote.status : "new",
    sales: sales.filter((sale) => sale.quote_id === quote.id),
  }));
}

export async function updateLead(body: Record<string, unknown>) {
  const id = clean(body.id, 80);
  if (!id) return { ok: false as const, error: "Choose a quote request." };

  const existing = await sql<{ id: string }>("select id from quote_requests where id = $1", [id]);
  if (!existing[0]) return { ok: false as const, error: "That quote request was not found." };

  if (body.action === "status") {
    const status = clean(body.status, 20);
    if (!LEAD_STATUSES.includes(status as LeadStatus)) {
      return { ok: false as const, error: "Choose a valid lead status." };
    }
    const paymentNotes = clean(body.paymentNotes, 800);
    await sql("update quote_requests set status = $2, payment_notes = $3 where id = $1", [
      id,
      status,
      paymentNotes,
    ]);
    return { ok: true as const };
  }

  if (body.action === "sale") {
    const businessName = clean(body.businessName, 100);
    const paymentRef = clean(body.paymentRef, 40);
    const notes = clean(body.notes, 400);
    const amount = Number(body.amountKes);
    if (businessName.length < 2) return { ok: false as const, error: "Enter the technician or business name." };
    if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000) {
      return { ok: false as const, error: "Enter the amount paid in Kenya shillings." };
    }
    const count = await sql<{ count: string }>(
      "select count(*)::text as count from lead_sales where quote_id = $1",
      [id],
    );
    if (Number(count[0]?.count ?? 0) >= 3) {
      return { ok: false as const, error: "This lead is already sold to 3 businesses." };
    }
    await sql(
      `insert into lead_sales (id, quote_id, business_name, amount_kes, payment_ref, notes)
       values ($1,$2,$3,$4,$5,$6)`,
      [randomUUID(), id, businessName, Math.round(amount), paymentRef, notes],
    );
    await sql("update quote_requests set status = 'sold' where id = $1", [id]);
    return { ok: true as const };
  }

  return { ok: false as const, error: "Choose a lead action." };
}
