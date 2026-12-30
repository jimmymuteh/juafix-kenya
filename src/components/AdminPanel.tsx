"use client";

import { useState } from "react";

type Quote = {
  id: string;
  name: string;
  phone: string;
  county: string;
  town: string;
  need: string;
  budget_kes: number | null;
  notes: string;
  created_at: string;
};

type Listing = {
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
  created_at: string;
};

export function AdminPanel({
  initialQuotes,
  initialListings,
}: {
  initialQuotes: Quote[];
  initialListings: Listing[];
}) {
  const [quotes] = useState(initialQuotes);
  const [listings, setListings] = useState(initialListings);
  const [error, setError] = useState("");

  async function act(id: string, action: "approve" | "reject", verifyEpra: boolean) {
    const response = await fetch("/api/admin/listings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, action, verifyEpra }),
    });
    if (!response.ok) {
      setError("Could not update that listing.");
      return;
    }
    setListings((current) =>
      current.map((listing) =>
        listing.id === id ? { ...listing, status: action === "approve" ? "approved" : "rejected" } : listing,
      ),
    );
  }

  return (
    <div className="space-y-6">
      {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
      <section>
        <h2 className="display text-2xl text-forest-deep">Quote requests</h2>
        <div className="mt-3 grid gap-3">
          {quotes.length === 0 ? <p className="text-sm text-muted">No quote requests yet.</p> : null}
          {quotes.map((quote) => (
            <article key={quote.id} className="rounded-2xl border border-line bg-card p-4 text-sm">
              <p className="font-bold">{quote.name} · {quote.phone}</p>
              <p>{quote.need} · {quote.town}, {quote.county}</p>
              <p>Budget: {quote.budget_kes ? `KES ${quote.budget_kes.toLocaleString("en-KE")}` : "Not given"}</p>
              {quote.notes ? <p className="mt-1 text-muted">{quote.notes}</p> : null}
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2 className="display text-2xl text-forest-deep">Business listings</h2>
        <div className="mt-3 grid gap-3">
          {listings.length === 0 ? <p className="text-sm text-muted">No listing requests yet.</p> : null}
          {listings.map((listing) => (
            <article key={listing.id} className="rounded-2xl border border-line bg-card p-4 text-sm">
              <p className="font-bold">{listing.business_name} · {listing.status}</p>
              <p>{listing.town}, {listing.county} · {listing.phone}</p>
              <p>{listing.services.join(", ")}</p>
              <p>EPRA: {listing.epra_class || "none"} {listing.epra_number}</p>
              {listing.notes ? <p className="mt-1 text-muted">{listing.notes}</p> : null}
              {listing.status === "pending" ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="rounded-lg bg-forest px-3 py-2 font-bold text-white" onClick={() => act(listing.id, "approve", false)}>
                    Approve unverified
                  </button>
                  <button className="rounded-lg bg-amber px-3 py-2 font-bold text-forest-deep" onClick={() => act(listing.id, "approve", true)}>
                    Approve and mark EPRA checked
                  </button>
                  <button className="rounded-lg border border-line px-3 py-2 font-bold" onClick={() => act(listing.id, "reject", false)}>
                    Reject
                  </button>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
