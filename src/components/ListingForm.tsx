"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { COUNTIES, EPRA_CLASSES, SERVICES } from "@/lib/catalog";

export function ListingForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/listings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        businessName: form.get("businessName"),
        county: form.get("county"),
        town: form.get("town"),
        services: form.getAll("services"),
        epraClass: form.get("epraClass"),
        epraNumber: form.get("epraNumber"),
        phone: form.get("phone"),
        website: form.get("website"),
        notes: form.get("notes"),
        company_website: form.get("company_website"),
      }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    setPending(false);
    if (!response.ok || !data.ok) {
      setError(data.error || "Could not send the listing.");
      return;
    }
    router.push("/list-your-business/thanks");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-line bg-card p-4">
      <label className="block text-sm font-semibold">
        Business name
        <input name="businessName" required className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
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
        Town
        <input name="town" required className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">Services</legend>
        <div className="mt-2 grid gap-2">
          {SERVICES.map((service) => (
            <label key={service.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="services" value={service.id} />
              {service.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm font-semibold">
        EPRA licence class (optional)
        <select name="epraClass" className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" defaultValue="">
          <option value="">Not sure yet</option>
          {EPRA_CLASSES.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-semibold">
        EPRA licence number (optional)
        <input name="epraNumber" placeholder="EPRA/SPVC/…" className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <label className="block text-sm font-semibold">
        WhatsApp or phone
        <input name="phone" required inputMode="tel" className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <label className="block text-sm font-semibold">
        Website (optional)
        <input name="website" placeholder="https://" className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <label className="block text-sm font-semibold">
        Notes (optional)
        <textarea name="notes" rows={3} className="mt-1 w-full rounded-xl border border-line px-3 py-3 font-normal" />
      </label>
      <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
      <button disabled={pending} className="w-full rounded-xl bg-forest px-4 py-3 font-bold text-white disabled:opacity-60">
        {pending ? "Sending…" : "Submit for review"}
      </button>
    </form>
  );
}
