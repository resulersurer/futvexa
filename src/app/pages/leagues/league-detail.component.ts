import { Component, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-league-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (league(); as l) {
      <div class="league-detail">
        <div class="page-header">
          <a routerLink="/leagues" class="back-link">← Ligler</a>
          <div class="league-title">
            <span class="league-flag">{{ l.logo }}</span>
            <div>
              <h1>{{ l.name }}</h1>
              <p class="page-subtitle">{{ l.country }} • {{ l.season }}</p>
            </div>
          </div>
        </div>

        <div class="standings">
          <h2>Puan Durumu</h2>
          <div class="standings-table">
            <div class="table-header">
              <span class="col-pos">#</span>
              <span class="col-team">Takım</span>
              <span class="col-stat">O</span>
              <span class="col-stat">G</span>
              <span class="col-stat">B</span>
              <span class="col-stat">M</span>
              <span class="col-stat">AG</span>
              <span class="col-stat">YG</span>
              <span class="col-pts">P</span>
            </div>
            @for (team of teams(); track team.id) {
              <a [routerLink]="['/teams', team.id]" class="table-row">
                <span class="col-pos">{{ team.stats.position }}</span>
                <span class="col-team">
                  <span class="team-logo">{{ team.logo }}</span>
                  {{ team.name }}
                </span>
                <span class="col-stat">{{ team.stats.played }}</span>
                <span class="col-stat win">{{ team.stats.wins }}</span>
                <span class="col-stat draw">{{ team.stats.draws }}</span>
                <span class="col-stat loss">{{ team.stats.losses }}</span>
                <span class="col-stat">{{ team.stats.goalsFor }}</span>
                <span class="col-stat">{{ team.stats.goalsAgainst }}</span>
                <span class="col-pts">{{ team.stats.points }}</span>
              </a>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .league-detail {
      animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .page-header {
      margin-bottom: 24px;
    }

    .back-link {
      font-size: 14px;
      color: var(--accent-primary);
      display: inline-block;
      margin-bottom: 12px;

      &:hover {
        text-decoration: underline;
      }
    }

    .league-title {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .league-flag {
      font-size: 48px;
    }

    h1 {
      font-size: 28px;
      font-weight: 700;
    }

    .page-subtitle {
      color: var(--text-secondary);
      margin-top: 4px;
    }

    .standings {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 24px;
      box-shadow: var(--shadow-sm);
    }

    .standings h2 {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .standings-table {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .table-header, .table-row {
      display: grid;
      grid-template-columns: 40px 1fr 40px 40px 40px 40px 40px 40px 50px;
      align-items: center;
      padding: 12px 16px;
      border-radius: var(--radius-md);
    }

    .table-header {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-tertiary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .table-row {
      color: var(--text-primary);
      transition: background 0.2s ease;

      &:hover {
        background: var(--bg-hover);
        text-decoration: none;
      }
    }

    .col-pos {
      font-weight: 600;
      color: var(--text-secondary);
    }

    .col-team {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 500;
    }

    .team-logo {
      font-size: 20px;
    }

    .col-stat {
      text-align: center;
      font-size: 14px;
      color: var(--text-secondary);

      &.win { color: var(--accent-success); font-weight: 600; }
      &.draw { color: var(--accent-warning); font-weight: 600; }
      &.loss { color: var(--accent-danger); font-weight: 600; }
    }

    .col-pts {
      text-align: center;
      font-weight: 700;
      color: var(--text-primary);
    }
  `]
})
export class LeagueDetailComponent {
  league = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return id ? this.dataService.getLeague(id) : undefined;
  });

  teams = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return id ? this.dataService.getTeamsForLeague(id).sort((a, b) => a.stats.position - b.stats.position) : [];
  });

  constructor(
    private route: ActivatedRoute,
    public dataService: DataService
  ) {}
}
