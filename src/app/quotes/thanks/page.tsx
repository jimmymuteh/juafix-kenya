import Link from "next/link";
import { ScrollTop } from "@/components/ScrollTop";

export default function QuoteThanksPage() {
  return (
    <div className="rounded-3xl border border-line bg-card p-6">
      <ScrollTop />
      <h1 className="display text-4xl text-forest-deep">Request received</h1>
      <p className="mt-3 text-sm leading-6">
        Your quote request is saved. Keep your phone nearby. A suitable installer or technician may contact you on WhatsApp.
      </p>
      <Link href="/" className="mt-5 inline-block rounded-full bg-forest px-4 py-3 text-sm font-bold text-white">
        Back to the directory
      </Link>
    </div>
  );
}
