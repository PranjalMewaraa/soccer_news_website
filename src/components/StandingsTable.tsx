import type { Standings } from "@/lib/football-types";

export default function StandingsTable({ standings }: { standings: Standings }) {
  return (
    <div className="card overflow-hidden">
      <div className="brand-gradient px-3 py-2 text-sm font-bold text-white">
        {standings.league}
        <span className="ml-1 font-normal text-white/70">
          {standings.season}
        </span>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-[11px] uppercase text-muted">
            <th className="px-2 py-1.5 text-left font-semibold">#</th>
            <th className="px-1 py-1.5 text-left font-semibold">Team</th>
            <th className="px-1 py-1.5 text-center font-semibold">PL</th>
            <th className="px-1 py-1.5 text-center font-semibold">GD</th>
            <th className="px-2 py-1.5 text-center font-semibold">Pts</th>
          </tr>
        </thead>
        <tbody>
          {standings.rows.map((r) => (
            <tr
              key={r.rank}
              className="border-b border-border last:border-0 hover:bg-background"
            >
              <td className="px-2 py-1.5">
                <span
                  className={`inline-block w-5 text-center text-xs font-bold ${
                    r.rank <= 4
                      ? "text-brand"
                      : r.rank >= standings.rows.length - 2
                        ? "text-muted"
                        : ""
                  }`}
                >
                  {r.rank}
                </span>
              </td>
              <td className="px-1 py-1.5">
                <span className="flex items-center gap-1.5">
                  {r.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={r.logo} alt="" className="h-4 w-4 object-contain" />
                  ) : null}
                  <span className="truncate">{r.team}</span>
                </span>
              </td>
              <td className="px-1 py-1.5 text-center text-muted">{r.played}</td>
              <td className="px-1 py-1.5 text-center text-muted">
                {r.goalsDiff > 0 ? `+${r.goalsDiff}` : r.goalsDiff}
              </td>
              <td className="px-2 py-1.5 text-center font-bold">{r.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
