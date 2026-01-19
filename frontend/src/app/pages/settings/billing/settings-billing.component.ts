import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ou-settings-billing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="settings-section">
      <div class="section-header">
        <h2 class="section-title">Billing</h2>
        <p class="section-description">Manage your billing information and payment methods.</p>
      </div>

      <div class="settings-form">
        <div class="form-row">
          <label class="form-label">Payment method</label>
          <div class="form-value">Visa ending in 4242</div>
          <button class="update-btn">Update</button>
        </div>

        <div class="form-row">
          <label class="form-label">Billing email</label>
          <div class="form-value">billing@example.com</div>
          <button class="update-btn">Update</button>
        </div>

        <div class="form-row">
          <label class="form-label">Billing address</label>
          <div class="form-value">123 Main St, Norman, OK</div>
          <button class="update-btn">Update</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings-section {
      max-width: 56rem;
    }

    .section-header {
      margin-bottom: 2rem;
    }

    .section-title {
      font-family: 'Inter Tight', sans-serif;
      font-size: 1.5rem;
      font-weight: 600;
      color: #000000;
      margin: 0 0 0.5rem 0;
    }

    .section-description {
      font-size: 0.9375rem;
      color: #6B7280;
      margin: 0;
      line-height: 1.5;
    }

    .settings-form {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    .form-row {
      display: grid;
      grid-template-columns: 10rem 1fr auto;
      align-items: center;
      gap: 2rem;
      padding: 1.25rem 0;
      border-bottom: 1px solid #F0F0F0;
    }

    .form-row:last-child {
      border-bottom: none;
    }

    .form-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: #000000;
    }

    .form-value {
      font-size: 0.875rem;
      color: #323232;
    }

    .update-btn {
      padding: 0.5rem 1rem;
      background: transparent;
      border: none;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: #6366F1;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .update-btn:hover {
      background-color: #F5F3FF;
    }
  `]
})
export class SettingsBillingComponent {}
