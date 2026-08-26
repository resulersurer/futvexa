import { Injectable, computed, signal } from '@angular/core';
import { League, Team, Player, ComparisonItem } from '../models';
import { mockLeagues, mockTeams, mockPlayers } from './mock-data';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private leagues = signal<League[]>(mockLeagues);
  private teams = signal<Team[]>(mockTeams);
  private players = signal<Player[]>(mockPlayers);
  private comparisonList = signal<ComparisonItem[]>([]);

  allLeagues = this.leagues.asReadonly();
  allTeams = this.teams.asReadonly();
  allPlayers = this.players.asReadonly();
  comparison = this.comparisonList.asReadonly();

  teamsByLeague = computed(() => {
    const map = new Map<string, Team[]>();
    for (const team of this.teams()) {
      const list = map.get(team.league) || [];
      list.push(team);
      map.set(team.league, list);
    }
    return map;
  });

  playersByTeam = computed(() => {
    const map = new Map<string, Player[]>();
    for (const player of this.players()) {
      const list = map.get(player.teamId) || [];
      list.push(player);
      map.set(player.teamId, list);
    }
    return map;
  });

  topScorers = computed(() =>
    [...this.players()]
      .filter(p => p.stats.appearances > 0)
      .sort((a, b) => b.stats.goals - a.stats.goals)
      .slice(0, 10)
  );

  topAssisters = computed(() =>
    [...this.players()]
      .filter(p => p.stats.appearances > 0)
      .sort((a, b) => b.stats.assists - a.stats.assists)
      .slice(0, 10)
  );

  topRated = computed(() =>
    [...this.players()]
      .filter(p => p.stats.appearances > 0)
      .sort((a, b) => b.stats.rating - a.stats.rating)
      .slice(0, 10)
  );

  getLeague(id: string): League | undefined {
    return this.leagues().find(l => l.id === id);
  }

  getTeam(id: string): Team | undefined {
    return this.teams().find(t => t.id === id);
  }

  getPlayer(id: string): Player | undefined {
    return this.players().find(p => p.id === id);
  }

  getTeamsForLeague(leagueId: string): Team[] {
    return this.teams().filter(t => t.league === leagueId);
  }

  getPlayersForTeam(teamId: string): Player[] {
    return this.players().filter(p => p.teamId === teamId);
  }

  searchPlayers(query: string): Player[] {
    const q = query.toLowerCase();
    return this.players().filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.team.toLowerCase().includes(q) ||
      p.nationality.toLowerCase().includes(q)
    );
  }

  searchTeams(query: string): Team[] {
    const q = query.toLowerCase();
    return this.teams().filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.country.toLowerCase().includes(q)
    );
  }

  addToComparison(item: ComparisonItem): void {
    this.comparisonList.update(list => {
      if (list.length >= 4 || list.some(i => i.id === item.id)) {
        return list;
      }
      return [...list, item];
    });
  }

  removeFromComparison(id: string): void {
    this.comparisonList.update(list => list.filter(i => i.id !== id));
  }

  clearComparison(): void {
    this.comparisonList.set([]);
  }

  isInComparison(id: string): boolean {
    return this.comparisonList().some(i => i.id === id);
  }
}
