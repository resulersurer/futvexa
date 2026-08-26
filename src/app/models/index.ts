export interface League {
  id: string;
  name: string;
  country: string;
  logo: string;
  season: string;
  teamsCount: number;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  league: string;
  country: string;
  founded: number;
  stadium: string;
  stats: TeamStats;
}

export interface TeamStats {
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  position: number;
}

export interface Player {
  id: string;
  name: string;
  fullName: string;
  nationality: string;
  age: number;
  position: PlayerPosition;
  team: string;
  teamId: string;
  photo: string;
  stats: PlayerStats;
}

export interface PlayerStats {
  appearances: number;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
  minutesPlayed: number;
  rating: number;
}

export type PlayerPosition = 'GK' | 'DEF' | 'MID' | 'FWD';

export interface ComparisonItem {
  type: 'player' | 'team';
  id: string;
  name: string;
  logo: string;
}
