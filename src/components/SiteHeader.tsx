import Link from "next/link";

const NAV = [
  { label: "Matches", href: "/#matches" },
  { label: "News", href: "/#news" },
  { label: "Transfers", href: "/#transfers" },
  { label: "Related", href: "/#related-news" },
  { label: "Standings", href: "/#standings" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 brand-gradient text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-gold text-brand-dark font-black text-lg">
            G
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            Goal<span className="text-gold-light">Wire</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded px-3 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/admin"
            className="rounded-md bg-gold px-3 py-1.5 text-sm font-bold text-brand-dark transition hover:bg-gold-light"
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
