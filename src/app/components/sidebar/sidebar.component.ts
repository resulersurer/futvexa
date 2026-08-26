import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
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

      <div class="sidebar-content">
        <div class="quick-links">
          <h4>Kısayollar</h4>
          <div class="link-item">
            <span class="link-icon">🏆</span>
            <span class="link-text">Favori Ligler</span>
          </div>
          <div class="link-item">
            <span class="link-icon">⭐</span>
            <span class="link-text">Favori Takımlar</span>
          </div>
          <div class="link-item">
            <span class="link-icon">📊</span>
            <span class="link-text">İstatistikler</span>
          </div>
        </div>
      </div>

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

    .sidebar-content {
      flex: 1;
      padding: 20px 16px;
    }

    .quick-links h4 {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-tertiary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 12px;
    }

    .link-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s ease;

      &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
      }
    }

    .link-icon {
      font-size: 18px;
    }

    .link-text {
      font-weight: 500;
    }

    .sidebar-footer {
      padding: 16px 12px;
      border-top: 1px solid var(--border-color);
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
      width: 100%;

      &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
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
  `]
})
export class SidebarComponent {
  collapsed = false;

  constructor(public themeService: ThemeService) {}
}
