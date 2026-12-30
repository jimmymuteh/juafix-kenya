import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get 3 free solar quotes",
  description: "Request solar installation, inverter repair, battery replacement or maintenance quotes in Kenya.",
};

export default function QuotesPage() {
  return (
    <div className="space-y-4">
      <h1 className="display text-4xl text-forest-deep">Get 3 free solar quotes</h1>
      <p className="text-sm leading-6 text-muted">
        Tell us the county, the job and a WhatsApp number. The request is saved for the directory owner to match with suitable businesses. This form does not charge you.
      </p>
      <QuoteForm />
    </div>
  );
}
