import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AvatarComponent } from '../atoms/avatar.component';

@Component({
  selector: 'ou-user-menu',
  standalone: true,
  imports: [CommonModule, RouterLink, AvatarComponent],
  template: `
    <div class="user-menu">
      <button
        class="user-menu-trigger"
        (click)="toggleMenu()"
        [attr.aria-expanded]="isOpen()"
        aria-label="User menu"
      >
        <ou-avatar
          [src]="userAvatar"
          [alt]="userName"
          [name]="userName"
          size="md"
        ></ou-avatar>
        <span class="user-name">{{ userName }}</span>
        <svg class="chevron" [class.rotate]="isOpen()" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      @if (isOpen()) {
        <div class="menu-dropdown" (click)="closeMenu()">
          <div class="menu-header">
            <ou-avatar
              [src]="userAvatar"
              [alt]="userName"
              [name]="userName"
              size="lg"
            ></ou-avatar>
            <div class="user-info">
              <p class="user-display-name">{{ userName }}</p>
              <p class="user-email">{{ userEmail }}</p>
            </div>
          </div>

          <div class="menu-divider"></div>

          <nav class="menu-items">
            <a routerLink="/dashboard" class="menu-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </a>

            <a routerLink="/upload" class="menu-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Transcript
            </a>

            <a routerLink="/settings" class="menu-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Settings
            </a>
          </nav>

          <div class="menu-divider"></div>

          <button class="menu-item logout" (click)="logout()">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </button>
        </div>
      }
    </div>

    @if (isOpen()) {
      <div class="menu-backdrop" (click)="closeMenu()"></div>
    }
  `,
  styles: [`
    .user-menu {
      position: relative;
    }

    .user-menu-trigger {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.375rem 0.75rem;
      background: transparent;
      border: 1px solid transparent;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .user-menu-trigger:hover {
      background-color: #FEF9F9;
      border-color: #FADEDE;
    }

    .user-name {
      font-size: 0.875rem;
      font-weight: 500;
      color: #323232;
      display: none;
    }

    @media (min-width: 768px) {
      .user-name {
        display: block;
      }
    }

    .chevron {
      width: 1rem;
      height: 1rem;
      color: #323232;
      transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .chevron.rotate {
      transform: rotate(180deg);
    }

    .menu-dropdown {
      position: absolute;
      top: calc(100% + 0.5rem);
      right: 0;
      width: 20rem;
      background: #FFFFFF;
      border: 1px solid #E5E7EB;
      border-radius: 0.75rem;
      box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
      z-index: 100;
      animation: dropdown-in 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    @keyframes dropdown-in {
      from {
        opacity: 0;
        transform: translateY(-0.5rem);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .menu-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem;
    }

    .user-info {
      flex: 1;
      min-width: 0;
    }

    .user-display-name {
      font-size: 0.875rem;
      font-weight: 600;
      color: #000000;
      margin: 0 0 0.125rem 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .user-email {
      font-size: 0.75rem;
      color: #323232;
      opacity: 0.7;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .menu-divider {
      height: 1px;
      background-color: #F0F0F0;
      margin: 0.25rem 0;
    }

    .menu-items {
      padding: 0.5rem;
    }

    .menu-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      padding: 0.75rem;
      background: transparent;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      color: #323232;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      text-align: left;
    }

    .menu-item:hover {
      background-color: #FEF9F9;
      color: #841617;
    }

    .menu-item svg {
      width: 1.25rem;
      height: 1.25rem;
      flex-shrink: 0;
    }

    .menu-item.logout {
      color: #DC2626;
    }

    .menu-item.logout:hover {
      background-color: #FEF2F2;
      color: #B91C1C;
    }

    .menu-backdrop {
      position: fixed;
      inset: 0;
      z-index: 99;
    }
  `]
})
export class UserMenuComponent {
  isOpen = signal(false);

  // Demo user data
  userName = 'Demo User';
  userEmail = 'demo.user@ou.edu';
  userInitials = 'DU';
  userAvatar = '';

  constructor(private router: Router) {}

  toggleMenu() {
    this.isOpen.update(val => !val);
  }

  closeMenu() {
    this.isOpen.set(false);
  }

  logout() {
    this.closeMenu();
    console.log('Logging out...');
    // Add logout logic here
  }
}
