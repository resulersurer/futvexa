import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { PlayerPosition } from '../../models';

@Component({
  selector: 'app-players',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="players-page">
      <div class="page-header">
        <h1>Futbolcular</h1>
        <p class="page-subtitle">Avrupa'ın en iyi oyuncuları</p>
      </div>

      <div class="filter-bar">
        <input
          type="text"
          class="search-input"
          placeholder="Oyuncu ara..."
          (input)="onSearch($event)"
        />
        <div class="position-filters">
          @for (pos of positions; track pos) {
            <button
              class="pos-btn"
              [class.active]="selectedPosition() === pos"
              (click)="selectedPosition.set(pos)"
            >
              {{ pos }}
            </button>
          }
        </div>
      </div>

      <div class="players-table">
        <div class="table-header">
          <span class="col-player">Oyuncu</span>
          <span class="col-pos">Poz</span>
          <span class="col-team">Takım</span>
          <span class="col-stat">Maç</span>
          <span class="col-stat">Gol</span>
          <span class="col-stat">Asist</span>
          <span class="col-stat">Puan</span>
          <span class="col-action"></span>
        </div>
        @for (player of filteredPlayers(); track player.id) {
          <div class="table-row">
            <a [routerLink]="['/players', player.id]" class="col-player">
              <span class="player-avatar">{{ player.photo }}</span>
              <div class="player-details">
                <span class="player-name">{{ player.name }}</span>
                <span class="player-nationality">{{ player.nationality }}, {{ player.age }} yaş</span>
              </div>
            </a>
            <span class="col-pos">
              <span class="pos-badge" [class]="player.position">{{ player.position }}</span>
            </span>
            <span class="col-team">{{ player.team }}</span>
            <span class="col-stat">{{ player.stats.appearances }}</span>
            <span class="col-stat highlight">{{ player.stats.goals }}</span>
            <span class="col-stat">{{ player.stats.assists }}</span>
            <span class="col-stat rating">{{ player.stats.rating | number: '1.1-1' }}</span>
            <span class="col-action">
              <button
                class="compare-btn"
                [class.active]="dataService.isInComparison(player.id)"
                (click)="toggleCompare(player)"
                [title]="dataService.isInComparison(player.id) ? 'Karşılaştırmadan çıkar' : 'Karşılaştırmaya ekle'"
              >
                {{ dataService.isInComparison(player.id) ? '✓' : '⚖️' }}
              </button>
            </span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .players-page {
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
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .search-input {
      flex: 1;
      min-width: 200px;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 10px 16px;
      color: var(--text-primary);
      outline: none;

      &:focus {
        border-color: var(--accent-primary);
      }

      &::placeholder {
        color: var(--text-tertiary);
      }
    }

    .position-filters {
      display: flex;
      gap: 8px;
    }

    .pos-btn {
      padding: 10px 16px;
      border-radius: var(--radius-md);
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      font-weight: 500;
      font-size: 13px;
      transition: all 0.2s ease;

      &:hover {
        border-color: var(--accent-primary);
        color: var(--accent-primary);
      }

      &.active {
        background: var(--accent-primary);
        border-color: var(--accent-primary);
        color: white;
      }
    }

    .players-table {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
    }

    .table-header {
      display: grid;
      grid-template-columns: 2fr 60px 1.5fr 60px 60px 60px 70px 50px;
      padding: 12px 16px;
      background: var(--bg-tertiary);
      font-size: 12px;
      font-weight: 600;
      color: var(--text-tertiary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .table-row {
      display: grid;
      grid-template-columns: 2fr 60px 1.5fr 60px 60px 60px 70px 50px;
      padding: 12px 16px;
      align-items: center;
      border-top: 1px solid var(--border-color);
      transition: background 0.2s ease;

      &:hover {
        background: var(--bg-hover);
      }
    }

    .col-player {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--text-primary);

      &:hover {
        text-decoration: none;
      }
    }

    .player-avatar {
      font-size: 28px;
    }

    .player-details {
      display: flex;
      flex-direction: column;
    }

    .player-name {
      font-size: 14px;
      font-weight: 600;
    }

    .player-nationality {
      font-size: 12px;
      color: var(--text-tertiary);
    }

    .pos-badge {
      padding: 4px 8px;
      border-radius: var(--radius-sm);
      font-size: 11px;
      font-weight: 600;
      text-align: center;
      display: inline-block;

      &.GK { background: #fef3c7; color: #92400e; }
      &.DEF { background: #dbeafe; color: #1e40af; }
      &.MID { background: #d1fae5; color: #065f46; }
      &.FWD { background: #fee2e2; color: #991b1b; }
    }

    .col-team {
      font-size: 14px;
      color: var(--text-secondary);
    }

    .col-stat {
      text-align: center;
      font-size: 14px;
      color: var(--text-secondary);

      &.highlight {
        color: var(--accent-primary);
        font-weight: 600;
      }

      &.rating {
        background: var(--bg-tertiary);
        padding: 4px 8px;
        border-radius: var(--radius-sm);
        font-weight: 600;
      }
    }

    .compare-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      background: var(--bg-tertiary);
      transition: all 0.2s ease;

      &:hover {
        background: var(--accent-primary);
        color: white;
      }

      &.active {
        background: var(--accent-success);
        color: white;
      }
    }
  `]
})
export class PlayersComponent {
  positions: (PlayerPosition | 'Tümü')[] = ['Tümü', 'GK', 'DEF', 'MID', 'FWD'];
  selectedPosition = signal<PlayerPosition | 'Tümü'>('Tümü');
  searchQuery = signal<string>('');

  filteredPlayers = computed(() => {
    let players = this.dataService.allPlayers();
    const pos = this.selectedPosition();
    const query = this.searchQuery();

    if (pos !== 'Tümü') {
      players = players.filter(p => p.position === pos);
    }

    if (query) {
      const q = query.toLowerCase();
      players = players.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.team.toLowerCase().includes(q)
      );
    }

    return players;
  });

  constructor(public dataService: DataService) {}

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  toggleCompare(player: any): void {
    if (this.dataService.isInComparison(player.id)) {
      this.dataService.removeFromComparison(player.id);
    } else {
      this.dataService.addToComparison({
        type: 'player',
        id: player.id,
        name: player.name,
        logo: player.photo
      });
    }
  }
}
