import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ContainerWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

@Component({
    selector: 'ou-page-container',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div [class]="containerClasses">
      <ng-content></ng-content>
    </div>
  `,
    styles: []
})
export class PageContainerComponent {
    @Input() maxWidth: ContainerWidth = 'xl';
    @Input() padding: boolean = true;
    @Input() centered: boolean = true;
    @Input() class: string = '';

    get containerClasses(): string {
        const baseClasses = 'w-full';

        const widthClasses = {
            sm: 'max-w-screen-sm',
            md: 'max-w-screen-md',
            lg: 'max-w-screen-lg',
            xl: 'max-w-screen-xl',
            '2xl': 'max-w-screen-2xl',
            full: 'max-w-full'
        };

        const paddingClass = this.padding ? 'px-4 sm:px-6 lg:px-8 py-6' : '';
        const centerClass = this.centered ? 'mx-auto' : '';

        return `${baseClasses} ${widthClasses[this.maxWidth]} ${paddingClass} ${centerClass} ${this.class}`.trim();
    }
}
