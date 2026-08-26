import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="teams-page">
      <div class="page-header">
        <h1>Takımlar</h1>
        <p class="page-subtitle">Avrupa'nın en büyük kulüpleri</p>
      </div>

      <div class="filter-bar">
        <select class="filter-select" (change)="onLeagueChange($event)">
          <option value="">Tüm Ligler</option>
          @for (league of dataService.allLeagues(); track league.id) {
            <option [value]="league.id">{{ league.name }}</option>
          }
        </select>
      </div>

      <div class="teams-grid">
        @for (team of filteredTeams(); track team.id) {
          <a [routerLink]="['/teams', team.id]" class="team-card">
            <div class="team-card-header">
              <span class="team-logo-large">{{ team.logo }}</span>
              <span class="team-position">#{{ team.stats.position }}</span>
            </div>
            <h3 class="team-name">{{ team.name }}</h3>
            <p class="team-meta">{{ team.country }} • Kuruluş: {{ team.founded }}</p>
            <div class="team-stats">
              <div class="team-stat">
                <span class="stat-num">{{ team.stats.wins }}</span>
                <span class="stat-text">G</span>
              </div>
              <div class="team-stat">
                <span class="stat-num">{{ team.stats.draws }}</span>
                <span class="stat-text">B</span>
              </div>
              <div class="team-stat">
                <span class="stat-num">{{ team.stats.losses }}</span>
                <span class="stat-text">M</span>
              </div>
              <div class="team-stat points">
                <span class="stat-num">{{ team.stats.points }}</span>
                <span class="stat-text">P</span>
              </div>
            </div>
          </a>
        }
      </div>
    </div>
  `,
  styles: [`
    .teams-page {
      animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .page-header {
      margin-bottom: 24px;

      h1 {
        font-size: 28px;
        font-weight: 700;
      }

      .page-subtitle {
        color: var(--text-secondary);
        margin-top: 4px;
      }
    }

    .filter-bar {
      margin-bottom: 20px;
    }

    .filter-select {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 10px 16px;
      color: var(--text-primary);
      font-size: 14px;
      cursor: pointer;
      outline: none;

      &:focus {
        border-color: var(--accent-primary);
      }
    }

    .teams-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 20px;
    }

    .team-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: var(--shadow-sm);
      transition: all 0.3s ease;
      color: var(--text-primary);

      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
        border-color: var(--accent-primary);
        text-decoration: none;
      }
    }

    .team-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .team-logo-large {
      font-size: 40px;
    }

    .team-position {
      background: var(--bg-tertiary);
      padding: 4px 10px;
      border-radius: var(--radius-sm);
      font-size: 13px;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .team-name {
      font-size: 16px;
      font-weight: 600;
    }

    .team-meta {
      font-size: 13px;
      color: var(--text-tertiary);
    }

    .team-stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px solid var(--border-color);
    }

    .team-stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }

    .stat-num {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .stat-text {
      font-size: 11px;
      color: var(--text-tertiary);
      text-transform: uppercase;
    }

    .team-stat.points .stat-num {
      color: var(--accent-primary);
    }
  `]
})
export class TeamsComponent {
  selectedLeague = signal<string>('');

  filteredTeams = computed(() => {
    const league = this.selectedLeague();
    if (league) {
      return this.dataService.getTeamsForLeague(league);
    }
    return this.dataService.allTeams();
  });

  constructor(public dataService: DataService) {}

  onLeagueChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedLeague.set(value);
  }
}
