import type { Metadata } from "next";
import { ListingForm } from "@/components/ListingForm";

export const metadata: Metadata = {
  title: "List or claim your solar business",
  description: "Submit a solar business listing or claim an existing JuaFix Kenya listing for review.",
};

export default function ListBusinessPage() {
  return (
    <div className="space-y-4">
      <h1 className="display text-4xl text-forest-deep">List or claim your business</h1>
      <p className="text-sm leading-6 text-muted">
        Send the business name, county, services and phone number. The listing stays pending until the owner checks it. If you have an EPRA number, include it so the licence badge can be confirmed.
      </p>
      <ListingForm />
    </div>
  );
}
