import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { ProviderCard } from "@/components/ProviderCard";
import { getProvider } from "@/lib/providers";

export const metadata: Metadata = {
  title: "Solar listing",
};

async function ProviderDetail({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const provider = await getProvider(slug);
  if (!provider) notFound();
  return (
    <div className="space-y-4">
      <ProviderCard provider={provider} />
      <section className="rounded-2xl border border-line bg-card p-4 text-sm leading-6">
        <p>{provider.address}</p>
        {provider.website ? (
          <p className="mt-2">
            <a href={provider.website} className="font-bold text-forest underline" rel="noreferrer">
              {provider.website}
            </a>
          </p>
        ) : null}
        {provider.epraVerified ? (
          <p className="mt-2">Licence numbers: {provider.epraNumbers.join(", ")}</p>
        ) : (
          <p className="mt-2">
            This listing is unverified. <Link href="/list-your-business" className="font-bold text-forest underline">Claim it to add an EPRA number</Link>.
          </p>
        )}
        <p className="mt-2 text-muted">Confirm the current licence on the EPRA register before you pay a deposit.</p>
      </section>
    </div>
  );
}

export default function ProviderPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading listing…</p>}>
      <ProviderDetail params={params} />
    </Suspense>
  );
}
