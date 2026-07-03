import Link from "next/link";
import { logoutAction } from "../auth-actions";

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="brand-gradient text-white">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded bg-gold text-brand-dark font-black">
              G
            </span>
            <span className="font-extrabold">GoalWire Admin</span>
          </Link>
          <nav className="ml-4 hidden gap-1 sm:flex">
            <Link
              href="/admin"
              className="rounded px-3 py-1.5 text-sm font-semibold hover:bg-white/10"
            >
              Articles
            </Link>
            <Link
              href="/admin/articles/new"
              className="rounded px-3 py-1.5 text-sm font-semibold hover:bg-white/10"
            >
              New article
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="rounded px-3 py-1.5 text-sm font-semibold text-white/90 hover:bg-white/10"
            >
              View site ↗
            </Link>
            <form action={logoutAction}>
              <button className="rounded bg-white/15 px-3 py-1.5 text-sm font-semibold hover:bg-white/25">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}
