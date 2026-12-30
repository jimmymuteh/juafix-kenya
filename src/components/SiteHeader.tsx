import Link from "next/link";

const links = [
  { href: "/", label: "Find" },
  { href: "/inverter-repair", label: "Repair" },
  { href: "/quotes", label: "Quotes" },
  { href: "/list-your-business", label: "List" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-sm font-bold text-amber">
            JF
          </span>
          <span>
            <span className="display block text-lg leading-none text-forest-deep">JuaFix Kenya</span>
            <span className="text-xs text-muted">Solar help by county</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-4 text-sm font-medium text-forest md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-forest-deep">
              {link.label}
            </Link>
          ))}
          <Link
            href="/quotes"
            className="rounded-full bg-amber px-3 py-2 text-forest-deep"
          >
            Get 3 free quotes
          </Link>
        </nav>
      </div>
    </header>
  );
}
