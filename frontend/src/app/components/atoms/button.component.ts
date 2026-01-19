import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
    selector: 'ou-button',
    standalone: true,
    imports: [CommonModule],
    template: `
    <button
      [type]="type"
      [disabled]="disabled || loading"
      [class]="buttonClasses"
      (click)="handleClick($event)"
    >
      @if (loading) {
        <svg 
          class="animate-spin -ml-1 mr-2 h-4 w-4" 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24"
        >
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      }
      <ng-content></ng-content>
    </button>
  `,
    styles: []
})
export class ButtonComponent {
    @Input() variant: ButtonVariant = 'primary';
    @Input() size: ButtonSize = 'md';
    @Input() type: 'button' | 'submit' | 'reset' = 'button';
    @Input() disabled: boolean = false;
    @Input() loading: boolean = false;
    @Input() fullWidth: boolean = false;
    @Input() class: string = '';

    @Output() clicked = new EventEmitter<MouseEvent>();

    get buttonClasses(): string {
        const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-normal rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

        const variantClasses = {
            primary: 'bg-ou-crimson text-white hover:bg-ou-crimson-hover active:bg-ou-crimson-active focus:ring-ou-crimson shadow-sm',
            secondary: 'bg-ou-gray text-white hover:bg-opacity-90 active:bg-opacity-80 focus:ring-ou-gray shadow-sm',
            outline: 'border-2 border-ou-crimson text-ou-crimson hover:bg-ou-crimson hover:text-white active:bg-ou-crimson-hover focus:ring-ou-crimson',
            ghost: 'text-ou-crimson hover:bg-ou-crimson hover:bg-opacity-10 active:bg-opacity-20 focus:ring-ou-crimson',
            link: 'text-ou-crimson hover:underline focus:ring-ou-crimson'
        };

        const sizeClasses = {
            sm: 'px-3 py-1.5 text-sm',
            md: 'px-4 py-2 text-base',
            lg: 'px-6 py-3 text-lg'
        };

        const widthClass = this.fullWidth ? 'w-full' : '';

        return `${baseClasses} ${variantClasses[this.variant]} ${sizeClasses[this.size]} ${widthClass} ${this.class}`.trim();
    }

    handleClick(event: MouseEvent): void {
        if (!this.disabled && !this.loading) {
            this.clicked.emit(event);
        }
    }
}
