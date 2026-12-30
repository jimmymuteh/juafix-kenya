"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { COUNTIES, QUOTE_NEEDS } from "@/lib/catalog";

export function QuoteForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/quotes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        phone: form.get("phone"),
        county: form.get("county"),
        town: form.get("town"),
        need: form.get("need"),
        budget: form.get("budget"),
        notes: form.get("notes"),
        company_website: form.get("company_website"),
      }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    setPending(false);
    if (!response.ok || !data.ok) {
      setError(data.error || "Could not send the request.");
      return;
    }
    router.push("/quotes/thanks");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-line bg-card p-4">
      <label className="block text-sm font-semibold">
        Your name
        <input name="name" required className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <label className="block text-sm font-semibold">
        WhatsApp number
        <input name="phone" required inputMode="tel" placeholder="0712 345 678" className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <label className="block text-sm font-semibold">
        County
        <select name="county" required className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" defaultValue="">
          <option value="" disabled>Choose county</option>
          {COUNTIES.map((county) => (
            <option key={county.slug} value={county.name}>{county.name}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-semibold">
        Town or estate
        <input name="town" required className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <label className="block text-sm font-semibold">
        What do you need?
        <select name="need" required className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" defaultValue="">
          <option value="" disabled>Choose one</option>
          {QUOTE_NEEDS.map((need) => (
            <option key={need} value={need}>{need}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-semibold">
        Estimated budget in KES (optional)
        <input name="budget" inputMode="numeric" className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <label className="block text-sm font-semibold">
        Notes (optional)
        <textarea name="notes" rows={3} className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
      <button disabled={pending} className="w-full rounded-xl bg-amber px-4 py-3 font-bold text-forest-deep disabled:opacity-60">
        {pending ? "Sending…" : "Get 3 free solar quotes"}
      </button>
    </form>
  );
}
