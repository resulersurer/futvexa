import { Component, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-team-detail',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    @if (team(); as t) {
      <div class="team-detail">
        <div class="page-header">
          <a [routerLink]="['/teams']" class="back-link">← Takımlar</a>
          <div class="team-title">
            <span class="team-logo-huge">{{ t.logo }}</span>
            <div>
              <h1>{{ t.name }}</h1>
              <p class="page-subtitle">{{ t.country }} • {{ t.stadium }}</p>
            </div>
          </div>
        </div>

        <div class="team-info-grid">
          <div class="info-card">
            <h3>Kadro</h3>
            <div class="squad-list">
              @for (player of players(); track player.id) {
                <a [routerLink]="['/players', player.id]" class="squad-item">
                  <span class="squad-number">{{ player.stats.appearances }}</span>
                  <span class="squad-photo">{{ player.photo }}</span>
                  <div class="squad-info">
                    <span class="squad-name">{{ player.name }}</span>
                    <span class="squad-pos">{{ player.position }}</span>
                  </div>
                  <span class="squad-rating">{{ player.stats.rating | number: '1.1-1' }}</span>
                </a>
              } @empty {
                <p class="empty-state">Kadro bilgisi bulunamadı</p>
              }
            </div>
          </div>

          <div class="info-card">
            <h3>Sezon İstatistikleri</h3>
            <div class="season-stats">
              <div class="season-stat">
                <span class="season-stat-value">{{ t.stats.played }}</span>
                <span class="season-stat-label">Maç</span>
              </div>
              <div class="season-stat">
                <span class="season-stat-value win">{{ t.stats.wins }}</span>
                <span class="season-stat-label">Galibiyet</span>
              </div>
              <div class="season-stat">
                <span class="season-stat-value draw">{{ t.stats.draws }}</span>
                <span class="season-stat-label">Beraberlik</span>
              </div>
              <div class="season-stat">
                <span class="season-stat-value loss">{{ t.stats.losses }}</span>
                <span class="season-stat-label">Mağlubiyet</span>
              </div>
              <div class="season-stat">
                <span class="season-stat-value">{{ t.stats.goalsFor }}</span>
                <span class="season-stat-label">Atılan Gol</span>
              </div>
              <div class="season-stat">
                <span class="season-stat-value">{{ t.stats.goalsAgainst }}</span>
                <span class="season-stat-label">Yenen Gol</span>
              </div>
              <div class="season-stat">
                <span class="season-stat-value points">{{ t.stats.points }}</span>
                <span class="season-stat-label">Puan</span>
              </div>
              <div class="season-stat">
                <span class="season-stat-value">#{{ t.stats.position }}</span>
                <span class="season-stat-label">Sıralama</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .team-detail {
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

    .team-title {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .team-logo-huge {
      font-size: 56px;
    }

    h1 {
      font-size: 28px;
      font-weight: 700;
    }

    .page-subtitle {
      color: var(--text-secondary);
      margin-top: 4px;
    }

    .team-info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    .info-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 24px;
      box-shadow: var(--shadow-sm);
    }

    .info-card h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .squad-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .squad-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px;
      border-radius: var(--radius-md);
      color: var(--text-primary);
      transition: background 0.2s ease;

      &:hover {
        background: var(--bg-hover);
        text-decoration: none;
      }
    }

    .squad-number {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--bg-tertiary);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .squad-photo {
      font-size: 24px;
    }

    .squad-info {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .squad-name {
      font-size: 14px;
      font-weight: 600;
    }

    .squad-pos {
      font-size: 12px;
      color: var(--text-tertiary);
    }

    .squad-rating {
      background: var(--bg-tertiary);
      padding: 4px 10px;
      border-radius: var(--radius-sm);
      font-size: 13px;
      font-weight: 600;
    }

    .empty-state {
      color: var(--text-tertiary);
      font-size: 14px;
      text-align: center;
      padding: 20px;
    }

    .season-stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
    }

    .season-stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 12px;
      background: var(--bg-tertiary);
      border-radius: var(--radius-md);
    }

    .season-stat-value {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-primary);

      &.win { color: var(--accent-success); }
      &.draw { color: var(--accent-warning); }
      &.loss { color: var(--accent-danger); }
      &.points { color: var(--accent-primary); }
    }

    .season-stat-label {
      font-size: 12px;
      color: var(--text-tertiary);
    }

    @media (max-width: 768px) {
      .team-info-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class TeamDetailComponent {
  team = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return id ? this.dataService.getTeam(id) : undefined;
  });

  players = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return id ? this.dataService.getPlayersForTeam(id) : [];
  });

  constructor(
    private route: ActivatedRoute,
    public dataService: DataService
  ) {}
}
