import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
export type InputSize = 'sm' | 'md' | 'lg';

@Component({
    selector: 'ou-input',
    standalone: true,
    imports: [CommonModule, FormsModule],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputComponent),
            multi: true
        }
    ],
    template: `
    <div [class]="containerClasses">
      @if (label) {
        <label [for]="id" class="block text-sm font-medium text-ou-gray mb-1.5">
          {{ label }}
          @if (required) {
            <span class="text-error ml-0.5">*</span>
          }
        </label>
      }
      
      <div class="relative">
        @if (prefixIcon) {
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <ng-content select="[prefix]"></ng-content>
          </div>
        }
        
        <input
          [id]="id"
          [type]="type"
          [name]="name"
          [placeholder]="placeholder"
          [disabled]="disabled"
          [readonly]="readonly"
          [required]="required"
          [class]="inputClasses"
          [(ngModel)]="value"
          (blur)="onTouched()"
          (input)="onInput($event)"
        />
        
        @if (suffixIcon) {
          <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <ng-content select="[suffix]"></ng-content>
          </div>
        }
      </div>
      
      @if (helperText && !error) {
        <p class="mt-1.5 text-sm text-gray-500">{{ helperText }}</p>
      }
      
      @if (error) {
        <p class="mt-1.5 text-sm text-error">{{ error }}</p>
      }
    </div>
  `,
    styles: []
})
export class InputComponent implements ControlValueAccessor {
    @Input() id: string = `ou-input-${Math.random().toString(36).substr(2, 9)}`;
    @Input() name: string = '';
    @Input() type: InputType = 'text';
    @Input() label: string = '';
    @Input() placeholder: string = '';
    @Input() helperText: string = '';
    @Input() error: string = '';
    @Input() size: InputSize = 'md';
    @Input() disabled: boolean = false;
    @Input() readonly: boolean = false;
    @Input() required: boolean = false;
    @Input() prefixIcon: boolean = false;
    @Input() suffixIcon: boolean = false;
    @Input() fullWidth: boolean = true;
    @Input() class: string = '';

    value: string = '';
    onChange: any = () => { };
    onTouched: any = () => { };

    get containerClasses(): string {
        const widthClass = this.fullWidth ? 'w-full' : '';
        return `${widthClass} ${this.class}`.trim();
    }

    get inputClasses(): string {
        const baseClasses = 'block w-full rounded-lg border transition-colors duration-normal focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:bg-gray-100 disabled:cursor-not-allowed';

        const sizeClasses = {
            sm: 'px-3 py-1.5 text-sm',
            md: 'px-4 py-2 text-base',
            lg: 'px-4 py-3 text-lg'
        };

        const stateClasses = this.error
            ? 'border-error focus:border-error focus:ring-error'
            : 'border-gray-300 focus:border-ou-crimson focus:ring-ou-crimson';

        const paddingClasses = this.prefixIcon ? 'pl-10' : this.suffixIcon ? 'pr-10' : '';

        return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses} ${paddingClasses}`.trim();
    }

    writeValue(value: any): void {
        this.value = value || '';
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled = isDisabled;
    }

    onInput(event: Event): void {
        const target = event.target as HTMLInputElement;
        this.value = target.value;
        this.onChange(this.value);
    }
}
