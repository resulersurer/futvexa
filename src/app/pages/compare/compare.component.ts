import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Player, Team } from '../../models';

@Component({
  selector: 'app-compare',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="compare-page">
      <div class="page-header">
        <h1>Karşılaştırma</h1>
        <p class="page-subtitle">Oyuncu ve takımları karşılaştırın</p>
      </div>

      @if (comparisonItems().length === 0) {
        <div class="empty-state">
          <span class="empty-icon">⚖️</span>
          <h2>Karşılaştırma listesi boş</h2>
          <p>Futbolcular veya takımlar sayfasından karşılaştırmak istediğiniz öğeleri ekleyin.</p>
          <div class="empty-actions">
            <a routerLink="/players" class="action-link">Futbolculara Göz At</a>
            <a routerLink="/teams" class="action-link">Takımlara Göz At</a>
          </div>
        </div>
      } @else {
        <div class="compare-container">
          <div class="compare-header">
            <h2>Karşılaştırma ({{ comparisonItems().length }}/4)</h2>
            <button class="clear-btn" (click)="dataService.clearComparison()">Temizle</button>
          </div>

          <div class="compare-grid">
            @for (item of comparisonItems(); track item.id) {
              <div class="compare-card">
                <button class="remove-btn" (click)="dataService.removeFromComparison(item.id)">×</button>
                <div class="compare-card-header">
                  <span class="compare-logo">{{ item.logo }}</span>
                  <h3>{{ item.name }}</h3>
                </div>

                @if (item.type === 'player') {
                  @if (getPlayer(item.id); as p) {
                    <div class="compare-stats">
                      <div class="compare-stat">
                        <span class="compare-stat-label">Gol</span>
                        <span class="compare-stat-value">{{ p.stats.goals }}</span>
                      </div>
                      <div class="compare-stat">
                        <span class="compare-stat-label">Asist</span>
                        <span class="compare-stat-value">{{ p.stats.assists }}</span>
                      </div>
                      <div class="compare-stat">
                        <span class="compare-stat-label">Maç</span>
                        <span class="compare-stat-value">{{ p.stats.appearances }}</span>
                      </div>
                      <div class="compare-stat">
                        <span class="compare-stat-label">Puan</span>
                        <span class="compare-stat-value rating">{{ p.stats.rating | number: '1.1-1' }}</span>
                      </div>
                    </div>
                  }
                } @else {
                  @if (getTeam(item.id); as t) {
                    <div class="compare-stats">
                      <div class="compare-stat">
                        <span class="compare-stat-label">Galibiyet</span>
                        <span class="compare-stat-value">{{ t.stats.wins }}</span>
                      </div>
                      <div class="compare-stat">
                        <span class="compare-stat-label">Beraberlik</span>
                        <span class="compare-stat-value">{{ t.stats.draws }}</span>
                      </div>
                      <div class="compare-stat">
                        <span class="compare-stat-label">Mağlubiyet</span>
                        <span class="compare-stat-value">{{ t.stats.losses }}</span>
                      </div>
                      <div class="compare-stat">
                        <span class="compare-stat-label">Puan</span>
                        <span class="compare-stat-value rating">{{ t.stats.points }}</span>
                      </div>
                    </div>
                  }
                }
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .compare-page {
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

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      text-align: center;
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
    }

    .empty-state h2 {
      font-size: 20px;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .empty-state p {
      color: var(--text-secondary);
      margin-bottom: 24px;
    }

    .empty-actions {
      display: flex;
      gap: 12px;
    }

    .action-link {
      padding: 10px 20px;
      background: var(--accent-primary);
      color: white;
      border-radius: var(--radius-md);
      font-weight: 500;
      font-size: 14px;

      &:hover {
        opacity: 0.9;
        text-decoration: none;
      }
    }

    .compare-container {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 24px;
      box-shadow: var(--shadow-sm);
    }

    .compare-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .compare-header h2 {
      font-size: 18px;
      font-weight: 600;
    }

    .clear-btn {
      padding: 8px 16px;
      background: var(--bg-tertiary);
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-size: 13px;
      font-weight: 500;

      &:hover {
        background: var(--accent-danger);
        color: white;
      }
    }

    .compare-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 16px;
    }

    .compare-card {
      background: var(--bg-secondary);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 20px;
      position: relative;
    }

    .remove-btn {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--bg-tertiary);
      color: var(--text-secondary);
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        background: var(--accent-danger);
        color: white;
      }
    }

    .compare-card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }

    .compare-logo {
      font-size: 32px;
    }

    .compare-card-header h3 {
      font-size: 15px;
      font-weight: 600;
    }

    .compare-stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .compare-stat {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 10px;
      background: var(--bg-tertiary);
      border-radius: var(--radius-sm);
    }

    .compare-stat-label {
      font-size: 11px;
      color: var(--text-tertiary);
      text-transform: uppercase;
    }

    .compare-stat-value {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-primary);

      &.rating {
        color: var(--accent-primary);
      }
    }
  `]
})
export class CompareComponent {
  comparisonItems = computed(() => this.dataService.comparison());

  constructor(public dataService: DataService) {}

  getPlayer(id: string): Player | undefined {
    return this.dataService.getPlayer(id);
  }

  getTeam(id: string): Team | undefined {
    return this.dataService.getTeam(id);
  }
}
