import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Advertise or feature your solar business",
  description: "Feature a solar business on JuaFix Kenya county pages. Placements are offered in Kenya shillings.",
};

export default function AdvertisePage() {
  return (
    <article className="space-y-4">
      <h1 className="display text-4xl text-forest-deep">Advertise or feature your business</h1>
      <p className="text-sm leading-6">
        Featured cards sit above ordinary listings and carry a Featured label. A county placement puts your business in front of people already searching that county.
      </p>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-6">
        <li>Featured county placement on any of the 47 county pages, priced in KES.</li>
        <li>Repair placement on the inverter repair page.</li>
        <li>A standard listing stays free after the owner approves it.</li>
      </ul>
      <p className="text-sm leading-6 text-muted">
        To request a featured slot, list or claim the business and write “Featured placement” in the notes. The owner reviews those requests with the weekend listings.
      </p>
      <Link href="/list-your-business" className="inline-block rounded-full bg-amber px-4 py-3 text-sm font-bold text-forest-deep">
        List or claim your business
      </Link>
    </article>
  );
}
