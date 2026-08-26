import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="dashboard">
      <div class="page-header">
        <h1>Dashboard</h1>
        <p class="page-subtitle">Futbol dünyasının son durumu</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background: linear-gradient(135deg, #3b82f6, #6366f1);">🏆</div>
          <div class="stat-content">
            <span class="stat-value">{{ dataService.allLeagues().length }}</span>
            <span class="stat-label">Lig</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: linear-gradient(135deg, #22c55e, #10b981);">🛡️</div>
          <div class="stat-content">
            <span class="stat-value">{{ dataService.allTeams().length }}</span>
            <span class="stat-label">Takım</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: linear-gradient(135deg, #f59e0b, #f97316);">👤</div>
          <div class="stat-content">
            <span class="stat-value">{{ dataService.allPlayers().length }}</span>
            <span class="stat-label">Oyuncu</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon" style="background: linear-gradient(135deg, #ef4444, #ec4899);">⚽</div>
          <div class="stat-content">
            <span class="stat-value">{{ totalGoals() }}</span>
            <span class="stat-label">Toplam Gol</span>
          </div>
        </div>
      </div>

      <div class="dashboard-grid">
        <section class="dashboard-section">
          <div class="section-header">
            <h2>🥅 Gol Kralı</h2>
            <a routerLink="/players" class="see-all">Tümünü Gör →</a>
          </div>
          <div class="top-list">
            @for (player of dataService.topScorers(); track player.id; let i = $index) {
              <div class="top-item">
                <span class="rank" [class.top3]="i < 3">{{ i + 1 }}</span>
                <span class="player-photo">{{ player.photo }}</span>
                <div class="player-info">
                  <span class="player-name">{{ player.name }}</span>
                  <span class="player-team">{{ player.team }}</span>
                </div>
                <span class="player-stat">{{ player.stats.goals }} gol</span>
              </div>
            }
          </div>
        </section>

        <section class="dashboard-section">
          <div class="section-header">
            <h2>🎯 Asist Kralı</h2>
            <a routerLink="/players" class="see-all">Tümünü Gör →</a>
          </div>
          <div class="top-list">
            @for (player of dataService.topAssisters(); track player.id; let i = $index) {
              <div class="top-item">
                <span class="rank" [class.top3]="i < 3">{{ i + 1 }}</span>
                <span class="player-photo">{{ player.photo }}</span>
                <div class="player-info">
                  <span class="player-name">{{ player.name }}</span>
                  <span class="player-team">{{ player.team }}</span>
                </div>
                <span class="player-stat">{{ player.stats.assists }} asist</span>
              </div>
            }
          </div>
        </section>

        <section class="dashboard-section">
          <div class="section-header">
            <h2>⭐ En Yüksek Puan</h2>
            <a routerLink="/players" class="see-all">Tümünü Gör →</a>
          </div>
          <div class="top-list">
            @for (player of dataService.topRated(); track player.id; let i = $index) {
              <div class="top-item">
                <span class="rank" [class.top3]="i < 3">{{ i + 1 }}</span>
                <span class="player-photo">{{ player.photo }}</span>
                <div class="player-info">
                  <span class="player-name">{{ player.name }}</span>
                  <span class="player-team">{{ player.team }}</span>
                </div>
                <span class="player-stat rating">{{ player.stats.rating | number: '1.1-1' }}</span>
              </div>
            }
          </div>
        </section>

        <section class="dashboard-section">
          <div class="section-header">
            <h2>🏆 Popüler Ligler</h2>
            <a routerLink="/leagues" class="see-all">Tümünü Gör →</a>
          </div>
          <div class="leagues-list">
            @for (league of dataService.allLeagues(); track league.id) {
              <a [routerLink]="['/leagues', league.id]" class="league-item">
                <span class="league-logo">{{ league.logo }}</span>
                <div class="league-info">
                  <span class="league-name">{{ league.name }}</span>
                  <span class="league-country">{{ league.country }}</span>
                </div>
                <span class="league-season">{{ league.season }}</span>
              </a>
            }
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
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
        color: var(--text-primary);
      }

      .page-subtitle {
        color: var(--text-secondary);
        margin-top: 4px;
      }
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 16px;
      box-shadow: var(--shadow-sm);
      transition: transform 0.2s ease, box-shadow 0.2s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
      }
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      flex-shrink: 0;
    }

    .stat-content {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .stat-label {
      font-size: 13px;
      color: var(--text-tertiary);
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }

    .dashboard-section {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 20px;
      box-shadow: var(--shadow-sm);
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      h2 {
        font-size: 16px;
        font-weight: 600;
      }
    }

    .see-all {
      font-size: 13px;
      color: var(--accent-primary);
      font-weight: 500;

      &:hover {
        text-decoration: underline;
      }
    }

    .top-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .top-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px;
      border-radius: var(--radius-md);
      transition: background 0.2s ease;

      &:hover {
        background: var(--bg-hover);
      }
    }

    .rank {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--bg-tertiary);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      flex-shrink: 0;

      &.top3 {
        background: linear-gradient(135deg, #fbbf24, #f59e0b);
        color: white;
      }
    }

    .player-photo {
      font-size: 24px;
      flex-shrink: 0;
    }

    .player-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .player-name {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .player-team {
      font-size: 12px;
      color: var(--text-tertiary);
    }

    .player-stat {
      font-size: 14px;
      font-weight: 600;
      color: var(--accent-primary);
      flex-shrink: 0;

      &.rating {
        background: var(--bg-tertiary);
        padding: 4px 10px;
        border-radius: var(--radius-sm);
        font-size: 13px;
      }
    }

    .leagues-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .league-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: var(--radius-md);
      transition: background 0.2s ease;
      color: var(--text-primary);

      &:hover {
        background: var(--bg-hover);
        text-decoration: none;
      }
    }

    .league-logo {
      font-size: 24px;
    }

    .league-info {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .league-name {
      font-size: 14px;
      font-weight: 600;
    }

    .league-country {
      font-size: 12px;
      color: var(--text-tertiary);
    }

    .league-season {
      font-size: 12px;
      color: var(--text-secondary);
      background: var(--bg-tertiary);
      padding: 4px 8px;
      border-radius: var(--radius-sm);
    }

    @media (max-width: 1024px) {
      .dashboard-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent {
  totalGoals = computed(() =>
    this.dataService.allPlayers().reduce((sum, p) => sum + p.stats.goals, 0)
  );

  constructor(
    public dataService: DataService,
    public themeService: ThemeService
  ) {}
}
