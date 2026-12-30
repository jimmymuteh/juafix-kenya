import Link from "next/link";

export function MobileBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 px-3 py-2 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-5xl grid-cols-3 gap-2 text-center text-xs font-semibold leading-tight">
        <Link href="/" className="flex min-h-12 items-center justify-center rounded-xl bg-forest px-2 py-2 text-white">
          Find a technician
        </Link>
        <Link href="/quotes" className="flex min-h-12 items-center justify-center rounded-xl bg-amber px-2 py-2 text-forest-deep">
          Free quotes
        </Link>
        <Link href="/list-your-business" className="flex min-h-12 items-center justify-center rounded-xl border border-forest px-2 py-2 text-forest">
          List business
        </Link>
      </div>
    </nav>
  );
}
