import { connection } from "next/server";
import { Suspense } from "react";
import { AdminLogin } from "@/components/AdminLogin";
import { AdminPanel } from "@/components/AdminPanel";
import { pageIsAdmin } from "@/lib/admin";
import { sql } from "@/lib/db";

async function AdminBody() {
  await connection();
  const allowed = await pageIsAdmin();
  if (!allowed) {
    return (
      <div className="space-y-3">
        <h1 className="display text-4xl text-forest-deep">Owner leads</h1>
        <p className="text-sm leading-6 text-muted">
          Quote requests and pending business listings are private. On this computer the local preview can open them. On the public site, enter the admin access token from the app secrets card.
        </p>
        <AdminLogin />
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <h1 className="display text-4xl text-forest-deep">Owner leads</h1>
      <p className="text-sm text-muted">Review quote requests and approve or reject new business listings.</p>
      <AdminPanel
        initialQuotes={await sql(`select id, name, phone, county, town, need, budget_kes, notes, created_at from quote_requests order by created_at desc limit 200`)}
        initialListings={await sql(`select id, business_name, county, town, services, epra_class, epra_number, phone, website, notes, status, created_at from listing_requests order by created_at desc limit 200`)}
      />
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading leads…</p>}>
      <AdminBody />
    </Suspense>
  );
}
