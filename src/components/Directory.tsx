"use client";

import { useMemo, useState } from "react";
import { COUNTIES, EPRA_CLASSES, SERVICES, countyLabel } from "@/lib/catalog";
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
  const [allCounties, setAllCounties] = useState(false);

  const results = useMemo(
    () => filterProviders(providers, { q, county, service, epra, allCounties }),
    [providers, q, county, service, epra, allCounties],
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
              {countyLabel(item.name)}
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
      {county && county !== "Nationwide" ? (
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            className="mt-1"
            checked={allCounties}
            onChange={(event) => setAllCounties(event.target.checked)}
          />
          <span>Also show technicians based in other counties</span>
        </label>
      ) : null}
      <p className="text-sm text-muted">
        {results.length} {results.length === 1 ? "listing" : "listings"}
        {county && !allCounties ? ` for ${county}` : ""}
        {county && allCounties ? " from all counties" : ""}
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
