"use client";

import { useState } from "react";
import { LEAD_STATUSES, type AdminQuote, type LeadStatus } from "@/lib/lead-types";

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

const STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  confirmed: "Confirmed with homeowner",
  offered: "Offered to technicians",
  sold: "Sold",
  closed: "Closed",
};

export function AdminPanel({
  initialQuotes,
  initialListings,
}: {
  initialQuotes: AdminQuote[];
  initialListings: Listing[];
}) {
  const [quotes, setQuotes] = useState(initialQuotes);
  const [listings, setListings] = useState(initialListings);
  const [error, setError] = useState("");

  async function saveLead(body: Record<string, unknown>) {
    setError("");
    const response = await fetch("/api/admin/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string; quotes?: AdminQuote[] };
    if (!response.ok || !data.ok || !data.quotes) {
      setError(data.error || "Could not update that lead.");
      return false;
    }
    setQuotes(data.quotes);
    return true;
  }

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
        <p className="mt-1 text-sm text-muted">
          Confirm the homeowner first. Record each paid technician here before you send the phone number. One lead can be sold to at most 3 businesses.
        </p>
        <div className="mt-3 grid gap-3">
          {quotes.length === 0 ? <p className="text-sm text-muted">No quote requests yet.</p> : null}
          {quotes.map((quote) => (
            <QuoteLead
              key={`${quote.id}-${quote.status}-${quote.payment_notes}-${quote.sales.length}`}
              quote={quote}
              onSave={saveLead}
            />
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

function QuoteLead({
  quote,
  onSave,
}: {
  quote: AdminQuote;
  onSave: (body: Record<string, unknown>) => Promise<boolean>;
}) {
  const [status, setStatus] = useState<LeadStatus>(quote.status);
  const [paymentNotes, setPaymentNotes] = useState(quote.payment_notes);
  const paid = quote.sales.reduce((sum, sale) => sum + sale.amount_kes, 0);

  return (
    <article className="rounded-2xl border border-line bg-card p-4 text-sm">
      <p className="font-bold">{quote.name} · {quote.phone}</p>
      <p>{quote.need} · {quote.town}, {quote.county}</p>
      <p>Budget: {quote.budget_kes ? `KES ${quote.budget_kes.toLocaleString("en-KE")}` : "Not given"}</p>
      {quote.notes ? <p className="mt-1 text-muted">{quote.notes}</p> : null}
      <p className="mt-2 font-semibold text-forest">{STATUS_LABEL[quote.status]} · Paid so far KES {paid.toLocaleString("en-KE")}</p>

      <form
        className="mt-3 grid gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          void onSave({ action: "status", id: quote.id, status, paymentNotes });
        }}
      >
        <label className="block font-semibold">
          Lead status
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as LeadStatus)}
            className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal"
          >
            {LEAD_STATUSES.map((item) => (
              <option key={item} value={item}>{STATUS_LABEL[item]}</option>
            ))}
          </select>
        </label>
        <label className="block font-semibold">
          Payment notes
          <textarea
            value={paymentNotes}
            onChange={(event) => setPaymentNotes(event.target.value)}
            rows={2}
            placeholder="Who was offered the lead, and any M-Pesa note"
            className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal"
          />
        </label>
        <button className="rounded-lg bg-forest px-3 py-2 font-bold text-white">Save status and notes</button>
      </form>

      <div className="mt-3 space-y-2">
        <p className="font-semibold">Sold to</p>
        {quote.sales.length === 0 ? <p className="text-muted">Not sold yet.</p> : null}
        {quote.sales.map((sale) => (
          <p key={sale.id}>
            {sale.business_name} · KES {sale.amount_kes.toLocaleString("en-KE")}
            {sale.payment_ref ? ` · ${sale.payment_ref}` : ""}
            {sale.notes ? ` · ${sale.notes}` : ""}
          </p>
        ))}
      </div>

      {quote.sales.length < 3 ? (
        <form
          className="mt-3 grid gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const data = new FormData(form);
            void onSave({
              action: "sale",
              id: quote.id,
              businessName: data.get("businessName"),
              amountKes: data.get("amountKes"),
              paymentRef: data.get("paymentRef"),
              notes: data.get("saleNotes"),
            }).then((ok) => {
              if (ok) form.reset();
            });
          }}
        >
          <p className="font-semibold">Record a paid sale</p>
          <input name="businessName" required placeholder="Technician or business" className="rounded-xl border border-line px-3 py-3" />
          <input name="amountKes" required inputMode="numeric" placeholder="Amount paid in KES" className="rounded-xl border border-line px-3 py-3" />
          <input name="paymentRef" placeholder="M-Pesa code" className="rounded-xl border border-line px-3 py-3" />
          <input name="saleNotes" placeholder="Sale note (optional)" className="rounded-xl border border-line px-3 py-3" />
          <button className="rounded-lg bg-amber px-3 py-2 font-bold text-forest-deep">Save sale</button>
        </form>
      ) : (
        <p className="mt-3 text-muted">This lead has been sold to 3 businesses.</p>
      )}
    </article>
  );
}
