import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DirectoryLoader } from "@/components/DirectoryLoader";
import { COUNTIES, countyBySlug } from "@/lib/catalog";

export function generateStaticParams() {
  return COUNTIES.map((county) => ({ slug: county.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const county = countyBySlug(slug);
  if (!county) return { title: "County" };
  const place = county.name === "Uasin Gishu" ? "Eldoret and Uasin Gishu" : county.name;
  return {
    title: `Solar installers in ${place}`,
    description: `Find solar installers, inverter repair technicians and solar dealers serving ${place}.`,
  };
}

async function CountyBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const county = countyBySlug(slug);
  if (!county) notFound();
  const place = county.name === "Uasin Gishu" ? "Eldoret / Uasin Gishu" : county.name;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-forest">County directory</p>
        <h1 className="display mt-1 text-4xl text-forest-deep">Solar companies in {place}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Listings that serve {place}, including nationwide firms you can call or WhatsApp from this county. Use the checkbox to also see technicians based elsewhere in Kenya. Featured cards are paid or reserved placements.
        </p>
      </div>
      <DirectoryLoader county={county.name} />
      <p className="text-sm">
        Need someone to call you back? <Link href="/quotes" className="font-bold text-forest underline">Get 3 free quotes</Link>
      </p>
    </div>
  );
}

export default function CountyPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading county listings…</p>}>
      <CountyBody params={params} />
    </Suspense>
  );
}
