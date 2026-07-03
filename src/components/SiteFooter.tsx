export default function SiteFooter() {
  return (
    <footer className="mt-12 brand-gradient text-white/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-bold text-white">
          Goal<span className="text-gold-light">Wire</span>
          <span className="ml-2 font-normal text-white/70">
            Soccer news, scores &amp; transfers
          </span>
        </p>
        <p className="text-white/60">
          © {new Date().getFullYear()} GoalWire. Match data via API-Football.
        </p>
      </div>
    </footer>
  );
}
