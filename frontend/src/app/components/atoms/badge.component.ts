import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
export type BadgeSize = 'sm' | 'md' | 'lg';

@Component({
    selector: 'ou-badge',
    standalone: true,
    imports: [CommonModule],
    template: `
    <span [class]="badgeClasses">
      @if (dot) {
        <span class="mr-1.5 h-1.5 w-1.5 rounded-full" [class]="dotColorClass"></span>
      }
      <ng-content></ng-content>
    </span>
  `,
    styles: []
})
export class BadgeComponent {
    @Input() variant: BadgeVariant = 'default';
    @Input() size: BadgeSize = 'md';
    @Input() dot: boolean = false;
    @Input() rounded: boolean = false;
    @Input() class: string = '';

    get badgeClasses(): string {
        const baseClasses = 'inline-flex items-center font-medium';

        // Rounded full vs rounded-md
        const roundedClass = this.rounded ? 'rounded-full' : 'rounded-md';

        const variantClasses = {
            default: 'bg-gray-100 text-gray-800',
            primary: 'bg-ou-crimson/10 text-ou-crimson',
            success: 'bg-ou-leaf/10 text-ou-leaf-dark',
            warning: 'bg-warning-light/20 text-warning-dark',
            error: 'bg-error-light/10 text-error-dark',
            info: 'bg-ou-sky/20 text-ou-sky-dark'
        };

        const sizeClasses = {
            sm: 'px-2 py-0.5 text-xs',
            md: 'px-2.5 py-0.5 text-sm',
            lg: 'px-3 py-1 text-base'
        };

        return `${baseClasses} ${roundedClass} ${variantClasses[this.variant]} ${sizeClasses[this.size]} ${this.class}`.trim();
    }

    get dotColorClass(): string {
        const colorMap = {
            default: 'bg-gray-500',
            primary: 'bg-ou-crimson',
            success: 'bg-ou-leaf-dark',
            warning: 'bg-warning-dark',
            error: 'bg-error-dark',
            info: 'bg-ou-sky-dark'
        };
        return colorMap[this.variant];
    }
}
