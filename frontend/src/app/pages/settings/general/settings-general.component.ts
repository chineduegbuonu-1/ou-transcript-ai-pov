import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'ou-settings-general',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="settings-section">
      <!-- Profile Section -->
      <div class="section-header">
        <h2 class="section-title">Profile</h2>
        <p class="section-description">This information will be displayed publicly so be careful what you share.</p>
      </div>

      <div class="settings-form">
        <!-- Full Name -->
        <div class="form-row">
          <label class="form-label">Full name</label>
          <div class="form-value">{{ profile().fullName }}</div>
          <button class="update-btn">Update</button>
        </div>

        <!-- Email Address -->
        <div class="form-row">
          <label class="form-label">Email address</label>
          <div class="form-value">{{ profile().email }}</div>
          <button class="update-btn">Update</button>
        </div>

        <!-- Title -->
        <div class="form-row">
          <label class="form-label">Title</label>
          <div class="form-value">{{ profile().title }}</div>
          <button class="update-btn">Update</button>
        </div>
      </div>

      <!-- Bank Accounts Section -->
      <div class="section-header section-spacer">
        <h2 class="section-title">Bank accounts</h2>
        <p class="section-description">Connect bank accounts to your account.</p>
      </div>

      <div class="settings-form">
        <!-- Bank Account -->
        <div class="form-row">
          <label class="form-label">TD Canada Trust</label>
          <div class="form-value"></div>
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

    .section-spacer {
      margin-top: 3rem;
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
      min-height: 1.25rem;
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

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }

      .update-btn {
        justify-self: start;
      }
    }
  `]
})
export class SettingsGeneralComponent {
  profile = signal({
    fullName: 'Tom Cook',
    email: 'tom.cook@example.com',
    title: 'Human Resources Manager'
  });
}
