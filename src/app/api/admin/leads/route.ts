import { requestIsAdmin } from "@/lib/admin";
import { sql } from "@/lib/db";

export async function GET(request: Request) {
  if (!(await requestIsAdmin(request))) {
    return Response.json({ ok: false, error: "Admin access required." }, { status: 401 });
  }
  const quotes = await sql(
    `select id, name, phone, county, town, need, budget_kes, notes, created_at
     from quote_requests order by created_at desc limit 200`,
  );
  const listings = await sql(
    `select id, business_name, county, town, services, epra_class, epra_number, phone, website, notes, status, created_at
     from listing_requests order by created_at desc limit 200`,
  );
  return Response.json(
    { ok: true, quotes, listings },
    { headers: { "cache-control": "private, no-store" } },
  );
}
