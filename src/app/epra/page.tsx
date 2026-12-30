import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Check an EPRA solar licence",
  description: "What EPRA solar licence classes T1, T2, T3, C1, V1 and V2 mean, and where to check the official register.",
};

const classes = [
  ["T1", "Technician, basic", "A licensed person for smaller solar installation work."],
  ["T2", "Technician, intermediate", "A licensed person for medium systems, which may include an inverter."],
  ["T3", "Technician, advanced", "A licensed person for advanced work, including grid-connected and hybrid systems."],
  ["C1", "Company contractor", "A company licensed to design and install solar PV systems. A C1 applicant needs a T3 technician."],
  ["V1", "Company vendor", "A company licensed to design, distribute, sell or install solar PV systems."],
  ["V2", "Manufacturer or importer", "A company licensed to manufacture or import solar PV systems or components."],
];

export default function EpraPage() {
  return (
    <article className="space-y-4">
      <h1 className="display text-4xl text-forest-deep">Check an EPRA licence</h1>
      <p className="text-sm leading-6">
        Solar PV work in Kenya is licensed by the Energy and Petroleum Regulatory Authority. Ask for the licence number, then search the official register and check that the class and expiry date match the business you are about to pay.
      </p>
      <div className="grid gap-3">
        {classes.map(([code, title, detail]) => (
          <section key={code} className="rounded-2xl border border-line bg-card p-4">
            <h2 className="font-bold text-forest-deep">
              {code} · {title}
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted">{detail}</p>
          </section>
        ))}
      </div>
      <p className="text-sm leading-6">
        On JuaFix Kenya, an EPRA badge is shown only when the company was found on the live solar contractor register. Other listings say “Unverified — Claim to Add EPRA #”. Licences expire, so a badge is a starting check, not a guarantee.
      </p>
      <a
        href="https://www.epra.go.ke/renewable-energy-registers"
        className="inline-block rounded-full bg-forest px-4 py-3 text-sm font-bold text-white"
        rel="noreferrer"
      >
        Open the EPRA renewable energy registers
      </a>
    </article>
  );
}
