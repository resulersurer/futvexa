import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar" [class.collapsed]="collapsed">
      <div class="sidebar-header">
        <div class="logo">
          <span class="logo-icon">⚽</span>
          @if (!collapsed) {
            <span class="logo-text">FutVeza</span>
          }
        </div>
      </div>

      <nav class="sidebar-nav">
        <a
          routerLink="/"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
          class="nav-item"
          title="Home"
        >
          <span class="nav-icon">🏠</span>
          @if (!collapsed) {
            <span class="nav-label">Home</span>
          }
        </a>

        <a
          routerLink="/football"
          routerLinkActive="active"
          class="nav-item"
          title="Football"
        >
          <span class="nav-icon">⚽</span>
          @if (!collapsed) {
            <span class="nav-label">Football</span>
          }
        </a>

        <a
          routerLink="/crypto"
          routerLinkActive="active"
          class="nav-item"
          title="Crypto"
        >
          <span class="nav-icon">🪙</span>
          @if (!collapsed) {
            <span class="nav-label">Crypto</span>
          }
        </a>

        <a
          routerLink="/news"
          routerLinkActive="active"
          class="nav-item"
          title="News"
        >
          <span class="nav-icon">📰</span>
          @if (!collapsed) {
            <span class="nav-label">News</span>
          }
        </a>

        <a
          routerLink="/community"
          routerLinkActive="active"
          class="nav-item"
          title="Community"
        >
          <span class="nav-icon">👥</span>
          @if (!collapsed) {
            <span class="nav-label">Community</span>
          }
        </a>

        <a
          routerLink="/ai"
          routerLinkActive="active"
          class="nav-item"
          title="AI"
        >
          <span class="nav-icon">🤖</span>
          @if (!collapsed) {
            <span class="nav-label">AI</span>
          }
        </a>
      </nav>

      <div class="sidebar-footer">
        <button class="nav-item theme-toggle" (click)="themeService.toggle()" title="Tema Değiştir">
          <span class="nav-icon">{{ themeService.theme() === 'dark' ? '☀️' : '🌙' }}</span>
          @if (!collapsed) {
            <span class="nav-label">{{ themeService.theme() === 'dark' ? 'Açık Tema' : 'Koyu Tema' }}</span>
          }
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
      transition: width 0.3s ease, background-color 0.3s ease;

      &.collapsed {
        width: 72px;
      }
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

    .sidebar-nav {
      flex: 1;
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-weight: 500;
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
      font-size: 20px;
      min-width: 24px;
      text-align: center;
    }

    .nav-label {
      font-size: 14px;
      white-space: nowrap;
    }

    .sidebar-footer {
      padding: 16px 12px;
      border-top: 1px solid var(--border-color);
    }

    .theme-toggle {
      width: 100%;
      justify-content: flex-start;
    }
  `]
})
export class SidebarComponent {
  collapsed = false;

  constructor(public themeService: ThemeService) {}
}
