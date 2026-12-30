import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-line bg-forest-deep text-paper">
      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-8 text-sm md:grid-cols-3">
        <div>
          <p className="display text-xl">JuaFix Kenya</p>
          <p className="mt-2 text-paper/80">
            A directory of solar installers, repair technicians and equipment dealers. Always confirm an EPRA licence on the official register before you hire.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/epra">Check an EPRA licence</Link>
          <Link href="/advertise">Advertise or feature a business</Link>
          <Link href="/list-your-business">List or claim a business</Link>
          <a href="https://www.epra.go.ke/renewable-energy-registers" rel="noreferrer">
            EPRA renewable energy registers
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/counties">All 47 counties</Link>
          <Link href="/county/nairobi">Nairobi</Link>
          <Link href="/county/nakuru">Nakuru</Link>
          <Link href="/county/mombasa">Mombasa</Link>
          <Link href="/county/kisumu">Kisumu</Link>
          <Link href="/admin">Owner leads</Link>
        </div>
      </div>
    </footer>
  );
}
