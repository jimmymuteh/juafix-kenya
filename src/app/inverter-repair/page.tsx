import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DirectoryLoader } from "@/components/DirectoryLoader";

export const metadata: Metadata = {
  title: "Inverter and battery repair in Kenya",
  description: "Find inverter and battery repair technicians in Kenya, including board-level solar inverter repair.",
};

export default function InverterRepairPage() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-forest">Repair</p>
        <h1 className="display mt-1 text-4xl text-forest-deep">Inverter and battery repair</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Workshops and technicians who repair solar inverters, batteries and backup systems. Search by brand, such as Growatt or Victron, then WhatsApp or call.
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted">Loading listings…</p>}>
        <DirectoryLoader service="inverter-repair" />
      </Suspense>
      <p className="text-sm">
        Prefer a callback? <Link href="/quotes" className="font-bold text-forest underline">Request inverter repair quotes</Link>
      </p>
    </div>
  );
}
