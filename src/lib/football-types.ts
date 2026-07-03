export type MatchStatus = "SCHEDULED" | "LIVE" | "FINISHED";

export interface MatchTeam {
  name: string;
  logo: string | null;
}

export interface Match {
  id: number;
  league: string;
  leagueLogo: string | null;
  kickoff: string; // ISO string
  status: MatchStatus;
  statusLabel: string; // e.g. "23'", "FT", "17:30"
  home: MatchTeam;
  away: MatchTeam;
  homeGoals: number | null;
  awayGoals: number | null;
}

export interface StandingRow {
  rank: number;
  team: string;
  logo: string | null;
  played: number;
  goalsDiff: number;
  points: number;
}

export interface Standings {
  league: string;
  leagueLogo: string | null;
  season: number;
  rows: StandingRow[];
}
