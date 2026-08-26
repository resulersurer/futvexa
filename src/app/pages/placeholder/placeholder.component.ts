import { Component } from '@angular/core';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  template: `
    <div class="page-container">
      <div class="placeholder-content">
        <span class="placeholder-icon">{{ icon }}</span>
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
        <div class="coming-soon">Çok Yakında</div>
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

    .placeholder-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 80px 20px;
      text-align: center;
    }

    .placeholder-icon {
      font-size: 80px;
      margin-bottom: 24px;
    }

    .placeholder-content h1 {
      font-size: 32px;
      font-weight: 700;
      margin-bottom: 12px;
    }

    .placeholder-content p {
      font-size: 16px;
      color: var(--text-secondary);
      margin-bottom: 24px;
    }

    .coming-soon {
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      color: white;
      padding: 12px 32px;
      border-radius: var(--radius-md);
      font-weight: 600;
      font-size: 14px;
    }
  `]
})
export class PlaceholderComponent {
  title = 'Yakında';
  description = 'Bu sayfa yapım aşamasında';
  icon = '🚧';
}
