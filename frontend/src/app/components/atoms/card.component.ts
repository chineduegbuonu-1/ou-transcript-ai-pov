import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'interactive' | 'gradient' | 'colored';

@Component({
    selector: 'ou-card',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div [class]="cardClasses">
      @if (hasHeader) {
        <div [class]="headerClasses">
          <ng-content select="[card-header]"></ng-content>
        </div>
      }

      <div [class]="bodyClasses">
        <ng-content select="[card-body]"></ng-content>
        <ng-content></ng-content>
      </div>

      @if (hasFooter) {
        <div [class]="footerClasses">
          <ng-content select="[card-footer]"></ng-content>
        </div>
      }
    </div>
  `,
    styles: []
})
export class CardComponent {
    @Input() variant: CardVariant = 'default';
    @Input() padding: boolean = true;
    @Input() hasHeader: boolean = false;
    @Input() hasFooter: boolean = false;
    @Input() hoverable: boolean = false;
    @Input() class: string = '';
    @Input() color: 'crimson' | 'green' | 'blue' | 'yellow' | 'gray' = 'crimson';

    get cardClasses(): string {
        const baseClasses = 'bg-white rounded-lg overflow-hidden transition-all duration-200';

        const variantClasses = {
            default: 'border border-gray-200',
            elevated: 'shadow-md border border-gray-100',
            outlined: 'border-2 border-gray-300',
            interactive: 'border border-gray-200 hover:shadow-lg hover:border-gray-300 cursor-pointer',
            gradient: this.getGradientClass(),
            colored: this.getColoredClass()
        };

        const hoverClass = this.hoverable && this.variant !== 'interactive'
            ? 'hover:shadow-md hover:border-gray-300'
            : '';

        return `${baseClasses} ${variantClasses[this.variant]} ${hoverClass} ${this.class}`.trim();
    }

    get headerClasses(): string {
        if (this.variant === 'gradient' || this.variant === 'colored') {
            return 'px-5 py-4';
        }
        return 'px-5 py-4 border-b border-gray-200 bg-gray-50';
    }

    get bodyClasses(): string {
        return this.padding ? 'px-5 py-4' : '';
    }

    get footerClasses(): string {
        return 'px-5 py-4 border-t border-gray-100 bg-gray-50';
    }

    private getGradientClass(): string {
        const gradients = {
            crimson: 'bg-gradient-to-br from-red-50 to-pink-50 border border-red-100',
            green: 'bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100',
            blue: 'bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100',
            yellow: 'bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-100',
            gray: 'bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-100'
        };
        return gradients[this.color];
    }

    private getColoredClass(): string {
        const colored = {
            crimson: 'bg-white border-l-4 border-l-ou-crimson border border-gray-200',
            green: 'bg-white border-l-4 border-l-green-500 border border-gray-200',
            blue: 'bg-white border-l-4 border-l-blue-500 border border-gray-200',
            yellow: 'bg-white border-l-4 border-l-yellow-500 border border-gray-200',
            gray: 'bg-white border-l-4 border-l-gray-400 border border-gray-200'
        };
        return colored[this.color];
    }
}
