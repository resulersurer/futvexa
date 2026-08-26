import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-leagues',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="leagues-page">
      <div class="page-header">
        <h1>Ligler</h1>
        <p class="page-subtitle">Avrupa'nın en popüler futbol ligleri</p>
      </div>

      <div class="leagues-grid">
        @for (league of dataService.allLeagues(); track league.id) {
          <a [routerLink]="['/leagues', league.id]" class="league-card">
            <div class="league-card-header">
              <span class="league-flag">{{ league.logo }}</span>
              <span class="league-badge">{{ league.teamsCount }} takım</span>
            </div>
            <h3 class="league-card-name">{{ league.name }}</h3>
            <p class="league-card-country">{{ league.country }}</p>
            <div class="league-card-footer">
              <span class="league-season">{{ league.season }}</span>
              <span class="league-arrow">→</span>
            </div>
          </a>
        }
      </div>
    </div>
  `,
  styles: [`
    .leagues-page {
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

    .leagues-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }

    .league-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 24px;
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

    .league-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .league-flag {
      font-size: 40px;
    }

    .league-badge {
      background: var(--bg-tertiary);
      color: var(--text-secondary);
      padding: 4px 10px;
      border-radius: var(--radius-sm);
      font-size: 12px;
      font-weight: 500;
    }

    .league-card-name {
      font-size: 18px;
      font-weight: 600;
    }

    .league-card-country {
      font-size: 14px;
      color: var(--text-secondary);
    }

    .league-card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px solid var(--border-color);
    }

    .league-season {
      font-size: 13px;
      color: var(--text-tertiary);
    }

    .league-arrow {
      color: var(--accent-primary);
      font-size: 18px;
      transition: transform 0.2s ease;
    }

    .league-card:hover .league-arrow {
      transform: translateX(4px);
    }
  `]
})
export class LeaguesComponent {
  constructor(public dataService: DataService) {}
}
