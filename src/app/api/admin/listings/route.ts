import { requestIsAdmin } from "@/lib/admin";
import { sql } from "@/lib/db";
import { ensureSeeded } from "@/lib/providers";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export async function POST(request: Request) {
  if (!(await requestIsAdmin(request))) {
    return Response.json({ ok: false, error: "Admin access required." }, { status: 401 });
  }
  const body = (await request.json()) as { id?: string; action?: string; verifyEpra?: boolean };
  const id = typeof body.id === "string" ? body.id : "";
  if (!id || (body.action !== "approve" && body.action !== "reject")) {
    return Response.json({ ok: false, error: "Choose a listing and an action." }, { status: 400 });
  }

  const rows = await sql<{
    id: string;
    business_name: string;
    county: string;
    town: string;
    services: string[];
    epra_class: string;
    epra_number: string;
    phone: string;
    website: string;
    notes: string;
    status: string;
  }>("select * from listing_requests where id = $1", [id]);
  const listing = rows[0];
  if (!listing || listing.status !== "pending") {
    return Response.json({ ok: false, error: "That listing is no longer pending." }, { status: 404 });
  }

  if (body.action === "reject") {
    await sql("update listing_requests set status = 'rejected' where id = $1", [id]);
    return Response.json({ ok: true });
  }

  await ensureSeeded();
  const base = slugify(listing.business_name) || "listing";
  const slug = `${base}-${id.slice(0, 6)}`;
  const verified = Boolean(body.verifyEpra && listing.epra_class);
  await sql(
    `insert into providers (
      id, slug, name, aliases, county, town, address, counties_served, phone, whatsapp, website,
      epra_verified, epra_classes, epra_numbers, services, specialties, summary, featured, source, status
    ) values (
      $1,$2,$3,'{}',$4,$5,$6,$7,$8,$8,$9,$10,$11,$12,$13,'{}',$14,false,$15,'published'
    )`,
    [
      `listing-${id}`,
      slug,
      listing.business_name,
      listing.county,
      listing.town,
      `${listing.town}, ${listing.county}`,
      [listing.county],
      listing.phone,
      listing.website,
      verified,
      verified ? [listing.epra_class] : [],
      verified && listing.epra_number ? [listing.epra_number] : [],
      listing.services,
      listing.notes || `${listing.business_name} serves ${listing.town}, ${listing.county}.`,
      "Approved from a business listing request.",
    ],
  );
  await sql("update listing_requests set status = 'approved' where id = $1", [id]);
  return Response.json({ ok: true, slug });
}
