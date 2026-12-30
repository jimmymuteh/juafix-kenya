import type { Metadata } from "next";
import Link from "next/link";
import { COUNTIES, countyLabel } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Solar technicians by county",
  description: "Open the JuaFix Kenya solar directory for any of Kenya's 47 counties, or browse nationwide technicians.",
};

export default function CountiesPage() {
  const counties = COUNTIES.filter((county) => county.slug !== "nationwide");

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-forest">Kenya</p>
        <h1 className="display mt-1 text-4xl text-forest-deep">Solar help in every county</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Choose your county to see local firms and nationwide technicians you can call or WhatsApp. If your county has no local listing yet, you can still reach firms that serve the whole country, or ask for quotes.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {counties.map((county) => (
          <Link
            key={county.slug}
            href={`/county/${county.slug}`}
            className="rounded-2xl border border-line bg-card px-3 py-3 text-sm font-semibold text-forest"
          >
            {countyLabel(county.name)}
          </Link>
        ))}
      </div>
      <Link href="/county/nationwide" className="inline-block text-sm font-bold text-forest underline">
        Nationwide technicians
      </Link>
    </div>
  );
}
