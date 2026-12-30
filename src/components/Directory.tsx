"use client";

import { useMemo, useState } from "react";
import { COUNTIES, EPRA_CLASSES, SERVICES } from "@/lib/catalog";
import { filterProviders } from "@/lib/filter";
import type { Provider } from "@/lib/types";
import { ProviderCard } from "./ProviderCard";

export function Directory({
  providers,
  initialCounty = "",
  initialService = "",
  initialQuery = "",
  initialEpra = "",
}: {
  providers: Provider[];
  initialCounty?: string;
  initialService?: string;
  initialQuery?: string;
  initialEpra?: string;
}) {
  const [q, setQ] = useState(initialQuery);
  const [county, setCounty] = useState(initialCounty);
  const [service, setService] = useState(initialService);
  const [epra, setEpra] = useState(initialEpra);

  const results = useMemo(
    () => filterProviders(providers, { q, county, service, epra }),
    [providers, q, county, service, epra],
  );

  return (
    <section className="space-y-4">
      <label className="block">
        <span className="sr-only">Search</span>
        <input
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Search company, town or brand"
          className="w-full rounded-2xl border border-line bg-card px-4 py-3 text-base outline-none ring-amber focus:ring-2"
        />
      </label>
      <div className="grid gap-2 sm:grid-cols-3">
        <select
          value={county}
          onChange={(event) => setCounty(event.target.value)}
          className="rounded-xl border border-line bg-card px-3 py-3"
          aria-label="County"
        >
          <option value="">All counties</option>
          {COUNTIES.map((item) => (
            <option key={item.slug} value={item.name}>
              {item.name === "Uasin Gishu" ? "Eldoret / Uasin Gishu" : item.name}
            </option>
          ))}
        </select>
        <select
          value={service}
          onChange={(event) => setService(event.target.value)}
          className="rounded-xl border border-line bg-card px-3 py-3"
          aria-label="Service type"
        >
          <option value="">All services</option>
          {SERVICES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
        <select
          value={epra}
          onChange={(event) => setEpra(event.target.value)}
          className="rounded-xl border border-line bg-card px-3 py-3"
          aria-label="EPRA licence class"
        >
          <option value="">Any EPRA class</option>
          {EPRA_CLASSES.map((item) => (
            <option key={item} value={item}>
              EPRA {item}
            </option>
          ))}
        </select>
      </div>
      <p className="text-sm text-muted">
        {results.length} {results.length === 1 ? "listing" : "listings"}
        {county ? ` for ${county}` : ""}
      </p>
      <div className="grid gap-3">
        {results.map((provider) => (
          <ProviderCard key={provider.id} provider={provider} />
        ))}
        {results.length === 0 ? (
          <p className="rounded-2xl border border-line bg-card p-4 text-sm">
            No listing matches those filters. Try another county, or ask for quotes and we will pass the request on.
          </p>
        ) : null}
      </div>
    </section>
  );
}
