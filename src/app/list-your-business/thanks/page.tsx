import Link from "next/link";
import { ScrollTop } from "@/components/ScrollTop";

export default function ListingThanksPage() {
  return (
    <div className="rounded-3xl border border-line bg-card p-6">
      <ScrollTop />
      <h1 className="display text-4xl text-forest-deep">Listing submitted</h1>
      <p className="mt-3 text-sm leading-6">
        The business is saved as a pending listing. It will appear in the public directory after the owner reviews and approves it.
      </p>
      <Link href="/" className="mt-5 inline-block rounded-full bg-forest px-4 py-3 text-sm font-bold text-white">
        Back to the directory
      </Link>
    </div>
  );
}
