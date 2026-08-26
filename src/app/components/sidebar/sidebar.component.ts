import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo">
          <span class="logo-icon">⚽</span>
          <span class="logo-text">FutVeza</span>
        </div>
      </div>

      <div class="sidebar-content">
        <div class="nav-section">
          <h4 class="section-title">Football</h4>
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-item">
            <span class="nav-icon">📊</span>
            <span class="nav-label">Overview</span>
          </a>
          <a routerLink="/matches" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">⚔️</span>
            <span class="nav-label">Matches</span>
          </a>
          <a routerLink="/players" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">👤</span>
            <span class="nav-label">Players</span>
          </a>
          <a routerLink="/teams" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">🛡️</span>
            <span class="nav-label">Teams</span>
          </a>
          <a routerLink="/leagues" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">🏆</span>
            <span class="nav-label">Competitions</span>
          </a>
          <a routerLink="/rankings" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📈</span>
            <span class="nav-label">Rankings</span>
          </a>
          <a routerLink="/scout" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">🔍</span>
            <span class="nav-label">Scout</span>
          </a>
          <a routerLink="/compare" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">⚖️</span>
            <span class="nav-label">Compare</span>
          </a>
          <a routerLink="/statistics" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📉</span>
            <span class="nav-label">Statistics</span>
          </a>
          <a routerLink="/injury" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">🏥</span>
            <span class="nav-label">Injury Tracker</span>
          </a>
        </div>

        <div class="nav-section">
          <h4 class="section-title">My Tools</h4>
          <a routerLink="/saved-players" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">⭐</span>
            <span class="nav-label">Saved Players</span>
          </a>
          <a routerLink="/watchlist" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">👁️</span>
            <span class="nav-label">Watchlist</span>
          </a>
          <a routerLink="/alerts" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">🔔</span>
            <span class="nav-label">Custom Alerts</span>
          </a>
          <a routerLink="/my-comparisons" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📋</span>
            <span class="nav-label">My Comparisons</span>
          </a>
        </div>
      </div>

      <div class="sidebar-footer">
        <a routerLink="/ai" class="ai-btn">
          <span class="ai-icon">🤖</span>
          <span class="ai-label">Ask Futvexa AI</span>
        </a>

        <button class="theme-toggle" (click)="themeService.toggle()" title="Tema Değiştir">
          <span class="theme-icon">{{ themeService.theme() === 'dark' ? '☀️' : '🌙' }}</span>
          <span class="theme-label">{{ themeService.theme() === 'dark' ? 'Light Mode' : 'Dark Mode' }}</span>
        </button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      position: fixed;
      left: 0;
      top: 0;
      bottom: 0;
      width: var(--sidebar-width);
      background: var(--bg-secondary);
      border-right: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      z-index: 100;
      transition: background-color 0.3s ease;
    }

    .sidebar-header {
      padding: 20px 16px;
      border-bottom: 1px solid var(--border-color);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .logo-icon {
      font-size: 28px;
    }

    .logo-text {
      font-size: 22px;
      font-weight: 700;
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .sidebar-content {
      flex: 1;
      padding: 16px 12px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .nav-section {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .section-title {
      font-size: 11px;
      font-weight: 600;
      color: var(--text-tertiary);
      text-transform: uppercase;
      letter-spacing: 0.8px;
      padding: 12px 12px 6px;
      margin-top: 4px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-weight: 500;
      font-size: 14px;
      transition: all 0.2s ease;
      cursor: pointer;

      &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
        text-decoration: none;
      }

      &.active {
        background: var(--accent-primary);
        color: white;
      }
    }

    .nav-icon {
      font-size: 18px;
      min-width: 22px;
      text-align: center;
    }

    .nav-label {
      white-space: nowrap;
    }

    .sidebar-footer {
      padding: 16px 12px;
      border-top: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .ai-btn {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 16px;
      border-radius: var(--radius-md);
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      color: white;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.2s ease;

      &:hover {
        opacity: 0.9;
        transform: translateY(-1px);
        text-decoration: none;
      }
    }

    .ai-icon {
      font-size: 20px;
    }

    .theme-toggle {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s ease;

      &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
      }
    }

    .theme-icon {
      font-size: 18px;
      min-width: 22px;
      text-align: center;
    }
  `]
})
export class SidebarComponent {
  constructor(public themeService: ThemeService) {}
}
