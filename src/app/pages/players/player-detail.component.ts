import { Component, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-player-detail',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    @if (player(); as p) {
      <div class="player-detail">
        <div class="page-header">
          <a routerLink="/players" class="back-link">← Futbolcular</a>
          <div class="player-hero">
            <div class="player-avatar-huge">{{ p.photo }}</div>
            <div class="player-hero-info">
              <h1>{{ p.name }}</h1>
              <p class="player-fullname">{{ p.fullName }}</p>
              <div class="player-meta">
                <span class="meta-badge">{{ p.nationality }}</span>
                <span class="meta-badge">{{ p.age }} yaş</span>
                <span class="meta-badge pos" [class]="p.position">{{ p.position }}</span>
              </div>
              <a [routerLink]="['/teams', p.teamId]" class="team-link">{{ p.team }} →</a>
            </div>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-box">
            <span class="stat-box-value">{{ p.stats.appearances }}</span>
            <span class="stat-box-label">Maç</span>
          </div>
          <div class="stat-box highlight">
            <span class="stat-box-value">{{ p.stats.goals }}</span>
            <span class="stat-box-label">Gol</span>
          </div>
          <div class="stat-box">
            <span class="stat-box-value">{{ p.stats.assists }}</span>
            <span class="stat-box-label">Asist</span>
          </div>
          <div class="stat-box">
            <span class="stat-box-value">{{ p.stats.minutesPlayed }}</span>
            <span class="stat-box-label">Dakika</span>
          </div>
          <div class="stat-box">
            <span class="stat-box-value">{{ p.stats.yellowCards }}</span>
            <span class="stat-box-label">Sarı Kart</span>
          </div>
          <div class="stat-box">
            <span class="stat-box-value">{{ p.stats.redCards }}</span>
            <span class="stat-box-label">Kırmızı Kart</span>
          </div>
          <div class="stat-box rating">
            <span class="stat-box-value">{{ p.stats.rating | number: '1.1-1' }}</span>
            <span class="stat-box-label">Puan</span>
          </div>
        </div>

        <div class="player-actions">
          <button
            class="action-btn"
            [class.active]="dataService.isInComparison(p.id)"
            (click)="toggleCompare()"
          >
            {{ dataService.isInComparison(p.id) ? '✓ Karşılaştırmada' : '⚖️ Karşılaştırmaya Ekle' }}
          </button>
        </div>
      </div>
    }
  `,
  styles: [`
    .player-detail {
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
      margin-bottom: 16px;

      &:hover {
        text-decoration: underline;
      }
    }

    .player-hero {
      display: flex;
      align-items: center;
      gap: 24px;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 32px;
      box-shadow: var(--shadow-sm);
    }

    .player-avatar-huge {
      font-size: 80px;
      width: 120px;
      height: 120px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-tertiary);
      border-radius: 50%;
    }

    .player-hero-info {
      flex: 1;
    }

    h1 {
      font-size: 32px;
      font-weight: 700;
    }

    .player-fullname {
      font-size: 16px;
      color: var(--text-tertiary);
      margin-top: 4px;
    }

    .player-meta {
      display: flex;
      gap: 8px;
      margin-top: 12px;
    }

    .meta-badge {
      padding: 6px 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-tertiary);
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);

      &.pos {
        &.GK { background: #fef3c7; color: #92400e; }
        &.DEF { background: #dbeafe; color: #1e40af; }
        &.MID { background: #d1fae5; color: #065f46; }
        &.FWD { background: #fee2e2; color: #991b1b; }
      }
    }

    .team-link {
      display: inline-block;
      margin-top: 12px;
      font-size: 14px;
      color: var(--accent-primary);
      font-weight: 500;

      &:hover {
        text-decoration: underline;
      }
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .stat-box {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      box-shadow: var(--shadow-sm);
    }

    .stat-box-value {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .stat-box-label {
      font-size: 13px;
      color: var(--text-tertiary);
    }

    .stat-box.highlight .stat-box-value {
      color: var(--accent-primary);
    }

    .stat-box.rating .stat-box-value {
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .player-actions {
      display: flex;
      gap: 12px;
    }

    .action-btn {
      padding: 12px 24px;
      border-radius: var(--radius-md);
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      font-weight: 600;
      font-size: 14px;
      transition: all 0.2s ease;

      &:hover {
        border-color: var(--accent-primary);
        color: var(--accent-primary);
      }

      &.active {
        background: var(--accent-success);
        border-color: var(--accent-success);
        color: white;
      }
    }
  `]
})
export class PlayerDetailComponent {
  player = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return id ? this.dataService.getPlayer(id) : undefined;
  });

  constructor(
    private route: ActivatedRoute,
    public dataService: DataService
  ) {}

  toggleCompare(): void {
    const p = this.player();
    if (!p) return;

    if (this.dataService.isInComparison(p.id)) {
      this.dataService.removeFromComparison(p.id);
    } else {
      this.dataService.addToComparison({
        type: 'player',
        id: p.id,
        name: p.name,
        logo: p.photo
      });
    }
  }
}
