import Link from "next/link";
import { serviceLabel } from "@/lib/catalog";
import { callHref, formatKenyanPhone, whatsappHref } from "@/lib/phone";
import type { Provider } from "@/lib/types";

export function ProviderCard({ provider }: { provider: Provider }) {
  const wa = provider.whatsapp ? whatsappHref(provider.whatsapp, provider.name) : null;
  const call = provider.phone ? callHref(provider.phone) : null;

  return (
    <article
      className={`rounded-2xl border bg-card p-4 shadow-sm ${
        provider.featured ? "border-amber ring-1 ring-amber/40" : "border-line"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="display text-xl leading-tight text-forest-deep">
            <Link href={`/providers/${provider.slug}`}>{provider.name}</Link>
          </h2>
          <p className="mt-1 text-sm text-muted">
            {provider.county} · {provider.town}
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          {provider.featured ? (
            <span className="rounded-full bg-amber px-2 py-1 text-xs font-bold text-forest-deep">Featured</span>
          ) : null}
          {provider.epraVerified ? (
            provider.epraClasses.map((licence) => (
              <span key={licence} className="rounded-full bg-forest px-2 py-1 text-xs font-bold text-white">
                EPRA {licence}
              </span>
            ))
          ) : (
            <span className="rounded-full border border-line px-2 py-1 text-xs font-semibold text-muted">
              Unverified — Claim to Add EPRA #
            </span>
          )}
        </div>
      </div>
      <p className="mt-3 text-sm leading-6">{provider.summary}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {provider.services.map((service) => (
          <span key={service} className="rounded-full bg-paper px-2 py-1 text-xs font-medium text-forest">
            {serviceLabel(service)}
          </span>
        ))}
      </div>
      {provider.specialties.length > 0 ? (
        <p className="mt-2 text-xs text-muted">{provider.specialties.join(" · ")}</p>
      ) : null}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {wa ? (
          <a
            href={wa}
            className="flex min-h-14 items-center justify-center rounded-xl bg-[#075e54] px-3 py-3 text-center text-sm font-bold text-white"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        ) : (
          <span className="flex min-h-14 items-center justify-center rounded-xl bg-paper px-3 py-3 text-center text-sm text-muted">No WhatsApp yet</span>
        )}
        {call ? (
          <a href={call} className="flex min-h-14 flex-col items-center justify-center rounded-xl border border-forest px-2 py-2 text-center text-forest">
            <span className="text-sm font-bold">Call</span>
            <span className="text-xs font-semibold">{provider.phone ? formatKenyanPhone(provider.phone) : ""}</span>
          </a>
        ) : (
          <span className="flex min-h-14 items-center justify-center rounded-xl bg-paper px-3 py-3 text-center text-sm text-muted">No phone yet</span>
        )}
      </div>
    </article>
  );
}
