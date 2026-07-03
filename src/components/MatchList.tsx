import type { Match } from "@/lib/football-types";

function TeamRow({
  name,
  logo,
  goals,
  bold,
}: {
  name: string;
  logo: string | null;
  goals: number | null;
  bold: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt="" className="h-5 w-5 object-contain" />
      ) : (
        <span className="grid h-5 w-5 place-items-center rounded-full bg-border text-[9px] font-bold text-muted">
          {name.slice(0, 2).toUpperCase()}
        </span>
      )}
      <span className={`flex-1 truncate text-sm ${bold ? "font-bold" : ""}`}>
        {name}
      </span>
      {goals != null && (
        <span className={`w-5 text-right text-sm ${bold ? "font-bold" : ""}`}>
          {goals}
        </span>
      )}
    </div>
  );
}

function StatusPill({ match }: { match: Match }) {
  if (match.status === "LIVE") {
    return (
      <span className="flex items-center gap-1 text-xs font-bold text-live">
        <span className="live-dot inline-block h-2 w-2 rounded-full bg-live" />
        {match.statusLabel}
      </span>
    );
  }
  if (match.status === "FINISHED") {
    return <span className="text-xs font-semibold text-muted">FT</span>;
  }
  return (
    <span className="text-xs font-semibold text-brand">{match.statusLabel}</span>
  );
}

export default function MatchList({ matches }: { matches: Match[] }) {
  if (!matches.length) {
    return (
      <p className="card p-4 text-sm text-muted">No matches scheduled today.</p>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map((m) => {
        const homeWin =
          m.homeGoals != null &&
          m.awayGoals != null &&
          m.homeGoals > m.awayGoals;
        const awayWin =
          m.homeGoals != null &&
          m.awayGoals != null &&
          m.awayGoals > m.homeGoals;
        return (
          <div key={m.id} className="card p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="truncate text-[11px] font-semibold uppercase tracking-wide text-muted">
                {m.league}
              </span>
              <StatusPill match={m} />
            </div>
            <div className="space-y-1.5">
              <TeamRow
                name={m.home.name}
                logo={m.home.logo}
                goals={m.homeGoals}
                bold={homeWin}
              />
              <TeamRow
                name={m.away.name}
                logo={m.away.logo}
                goals={m.awayGoals}
                bold={awayWin}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
