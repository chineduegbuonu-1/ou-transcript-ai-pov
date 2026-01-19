import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

@Component({
    selector: 'ou-avatar',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div [class]="containerClasses">
      @if (src) {
        <img 
          [src]="src" 
          [alt]="alt" 
          class="h-full w-full object-cover"
          (error)="handleImageError()"
        />
      } @else {
        <span [class]="textClasses">
          {{ initials }}
        </span>
      }
      
      @if (status) {
        <span 
          class="absolute block rounded-full ring-2 ring-white bg-green-400" 
          [class]="statusClasses"
        ></span>
      }
    </div>
  `,
    styles: []
})
export class AvatarComponent {
    @Input() src?: string;
    @Input() alt: string = 'Avatar';
    @Input() name: string = '';
    @Input() size: AvatarSize = 'md';
    @Input() status?: 'online' | 'offline' | 'busy' | 'away';
    @Input() class: string = '';

    imageError: boolean = false;

    get initials(): string {
        if (!this.name) return '';
        return this.name
            .split(' ')
            .map(part => part.charAt(0))
            .slice(0, 2)
            .join('')
            .toUpperCase();
    }

    get containerClasses(): string {
        const baseClasses = 'relative inline-flex items-center justify-center rounded-full overflow-hidden bg-ou-gray text-white flex-shrink-0';

        const sizeClasses = {
            xs: 'h-6 w-6',
            sm: 'h-8 w-8',
            md: 'h-10 w-10',
            lg: 'h-12 w-12',
            xl: 'h-16 w-16',
            '2xl': 'h-24 w-24'
        };

        return `${baseClasses} ${sizeClasses[this.size]} ${this.class}`.trim();
    }

    get textClasses(): string {
        const sizeMap = {
            xs: 'text-xs',
            sm: 'text-xs',
            md: 'text-sm font-medium',
            lg: 'text-base font-medium',
            xl: 'text-xl font-medium',
            '2xl': 'text-3xl font-medium'
        };
        return sizeMap[this.size];
    }

    get statusClasses(): string {
        const sizeMap = {
            xs: 'h-1.5 w-1.5 bottom-0 right-0',
            sm: 'h-2 w-2 bottom-0 right-0',
            md: 'h-2.5 w-2.5 bottom-0 right-0',
            lg: 'h-3 w-3 bottom-0.5 right-0.5',
            xl: 'h-3.5 w-3.5 bottom-1 right-1',
            '2xl': 'h-5 w-5 bottom-1.5 right-1.5'
        };

        const colorMap = {
            online: 'bg-green-400',
            offline: 'bg-gray-400',
            busy: 'bg-red-400',
            away: 'bg-yellow-400'
        };

        if (!this.status) return '';
        return `${sizeMap[this.size]} ${colorMap[this.status]}`;
    }

    handleImageError() {
        this.src = undefined;
    }
}
