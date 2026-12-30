import Link from "next/link";
import { Suspense } from "react";
import { DirectoryLoader } from "@/components/DirectoryLoader";
import { COUNTIES, POPULAR_COUNTIES } from "@/lib/catalog";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-forest-deep px-5 py-6 text-paper">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber">Kenya solar directory</p>
        <h1 className="display mt-2 text-4xl leading-tight">Find a solar technician near you</h1>
        <p className="mt-3 max-w-2xl text-paper/85">
          Search EPRA-listed installers, inverter repair workshops and solar dealers by county, town or brand. Call or WhatsApp the business directly.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a href="#directory" className="rounded-full bg-amber px-4 py-2 text-sm font-bold text-forest-deep">
            Find a technician
          </a>
          <Link href="/quotes" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-forest-deep">
            Get 3 free quotes
          </Link>
          <Link href="/list-your-business" className="rounded-full border border-paper/40 px-4 py-2 text-sm font-bold">
            List your business
          </Link>
        </div>
      </section>

      <section className="flex gap-2 overflow-x-auto pb-1">
        <Link
          href="/counties"
          className="shrink-0 rounded-full border border-forest bg-forest px-3 py-2 text-sm font-semibold text-white"
        >
          All 47 counties
        </Link>
        {POPULAR_COUNTIES.map((slug) => {
          const county = COUNTIES.find((item) => item.slug === slug);
          if (!county) return null;
          return (
            <Link
              key={county.slug}
              href={`/county/${county.slug}`}
              className="shrink-0 rounded-full border border-line bg-card px-3 py-2 text-sm font-semibold text-forest"
            >
              {county.name === "Uasin Gishu" ? "Eldoret" : county.name}
            </Link>
          );
        })}
      </section>

      <section className="rounded-2xl border border-amber bg-card p-4">
        <p className="text-sm font-bold text-forest-deep">Advertise or feature your business</p>
        <p className="mt-1 text-sm text-muted">
          Featured county placements are marked on the listing cards. Ask about a featured slot in your county, priced in KES.
        </p>
        <Link href="/advertise" className="mt-3 inline-block text-sm font-bold text-forest underline">
          See featured placements
        </Link>
      </section>

      <div id="directory">
        <Suspense fallback={<p className="text-sm text-muted">Loading listings…</p>}>
          <DirectoryLoader />
        </Suspense>
      </div>

      <section className="rounded-2xl border border-line bg-card p-4">
        <h2 className="display text-2xl text-forest-deep">Check an EPRA licence</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          EPRA licenses solar technicians as T1, T2 and T3, and companies as C1, V1 and V2. A badge on this site means the company was found on the live contractor register. Always confirm the current row yourself.
        </p>
        <Link href="/epra" className="mt-3 inline-block text-sm font-bold text-forest underline">
          Read the licence classes
        </Link>
      </section>
    </div>
  );
}
