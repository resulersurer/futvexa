import { Component, output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header">
      <div class="header-left">
        <button class="menu-btn" (click)="toggle.emit()">
          <span>☰</span>
        </button>
        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Oyuncu, takım veya lig ara..."
            class="search-input"
          />
        </div>
      </div>

      <div class="header-right">
        <button class="header-btn" title="Bildirimler">
          <span>🔔</span>
          <span class="badge">3</span>
        </button>
        <div class="user-profile">
          <div class="avatar">R</div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      height: var(--header-height);
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      position: sticky;
      top: 0;
      z-index: 50;
      transition: background-color 0.3s ease;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .menu-btn {
      font-size: 20px;
      padding: 8px;
      border-radius: var(--radius-sm);
      color: var(--text-secondary);

      &:hover {
        background: var(--bg-hover);
      }
    }

    .search-box {
      display: flex;
      align-items: center;
      background: var(--bg-tertiary);
      border-radius: var(--radius-md);
      padding: 8px 16px;
      width: 320px;
      gap: 10px;
    }

    .search-icon {
      font-size: 16px;
      opacity: 0.6;
    }

    .search-input {
      flex: 1;
      border: none;
      background: transparent;
      color: var(--text-primary);
      outline: none;
      font-size: 14px;

      &::placeholder {
        color: var(--text-tertiary);
      }
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .header-btn {
      position: relative;
      font-size: 20px;
      padding: 8px;
      border-radius: var(--radius-sm);

      &:hover {
        background: var(--bg-hover);
      }

      .badge {
        position: absolute;
        top: 4px;
        right: 4px;
        background: var(--accent-danger);
        color: white;
        font-size: 10px;
        font-weight: 600;
        padding: 2px 5px;
        border-radius: 10px;
        min-width: 16px;
        text-align: center;
      }
    }

    .user-profile {
      .avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 600;
        font-size: 14px;
      }
    }
  `]
})
export class HeaderComponent {
  toggle = output<void>();
}
