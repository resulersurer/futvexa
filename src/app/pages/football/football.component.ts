import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-football',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>⚽ Football</h1>
        <p class="page-subtitle">Futbol ligleri, takımlar ve oyuncular</p>
      </div>

      <div class="feature-grid">
        <a routerLink="/leagues" class="feature-card">
          <span class="feature-icon">🏆</span>
          <h3>Ligler</h3>
          <p>Avrupa'nın en popüler futbol ligleri</p>
        </a>
        <a routerLink="/teams" class="feature-card">
          <span class="feature-icon">🛡️</span>
          <h3>Takımlar</h3>
          <p>En büyük kulüpler ve istatistikleri</p>
        </a>
        <a routerLink="/players" class="feature-card">
          <span class="feature-icon">👤</span>
          <h3>Oyuncular</h3>
          <p>En iyi oyuncular ve kariyer bilgileri</p>
        </a>
        <a routerLink="/compare" class="feature-card">
          <span class="feature-icon">⚖️</span>
          <h3>Karşılaştır</h3>
          <p>Oyuncu ve takımları karşılaştır</p>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .page-header {
      margin-bottom: 32px;

      h1 {
        font-size: 28px;
        font-weight: 700;
      }

      .page-subtitle {
        color: var(--text-secondary);
        margin-top: 4px;
      }
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
    }

    .feature-card {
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

    .feature-icon {
      font-size: 40px;
    }

    .feature-card h3 {
      font-size: 18px;
      font-weight: 600;
    }

    .feature-card p {
      font-size: 14px;
      color: var(--text-secondary);
    }
  `]
})
export class FootballComponent {}
