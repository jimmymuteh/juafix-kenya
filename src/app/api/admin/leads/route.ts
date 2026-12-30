import { requestIsAdmin } from "@/lib/admin";
import { sql } from "@/lib/db";
import { listAdminQuotes, updateLead } from "@/lib/leads";

export async function GET(request: Request) {
  if (!(await requestIsAdmin(request))) {
    return Response.json({ ok: false, error: "Admin access required." }, { status: 401 });
  }
  const quotes = await listAdminQuotes();
  const listings = await sql(
    `select id, business_name, county, town, services, epra_class, epra_number, phone, website, notes, status, created_at
     from listing_requests order by created_at desc limit 200`,
  );
  return Response.json(
    { ok: true, quotes, listings },
    { headers: { "cache-control": "private, no-store" } },
  );
}

export async function POST(request: Request) {
  if (!(await requestIsAdmin(request))) {
    return Response.json({ ok: false, error: "Admin access required." }, { status: 401 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Send the lead update again." }, { status: 400 });
  }
  const result = await updateLead(body);
  if (!result.ok) return Response.json(result, { status: 400 });
  const quotes = await listAdminQuotes();
  return Response.json({ ok: true, quotes });
}
