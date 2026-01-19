import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../components/atoms/button.component';
import { InputComponent } from '../../components/atoms/input.component';
import { CardComponent } from '../../components/atoms/card.component';
import { BadgeComponent } from '../../components/atoms/badge.component';
import { AvatarComponent } from '../../components/atoms/avatar.component';
import { BreadcrumbsComponent } from '../../components/molecules/breadcrumbs.component';
import { PageContainerComponent } from '../../components/organisms/page-container.component';

@Component({
    selector: 'app-design-system-page',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ButtonComponent,
        InputComponent,
        CardComponent,
        BadgeComponent,
        AvatarComponent,
        BreadcrumbsComponent,
        PageContainerComponent
    ],
    template: `
    <ou-page-container maxWidth="xl" class="py-12">
      <div class="mb-12">
        <ou-breadcrumbs [items]="[{label: 'Design System'}]"></ou-breadcrumbs>
        <h1 class="mt-4 text-4xl font-bold text-gray-900 font-display">OU Transcript AI Design System</h1>
        <p class="mt-2 text-lg text-gray-600">
          A collection of accessible, reusable, and themed components following the University of Oklahoma brand guidelines.
        </p>
      </div>

      <!-- Colors Section -->
      <section class="mb-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-6 font-display border-b pb-2">theme Colors</h2>
        
        <div class="space-y-8">
          <div>
            <h3 class="text-lg font-semibold mb-4">Primary Brand Colors</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-ou-crimson shadow-sm flex items-end p-3 text-white font-mono text-xs">crimson</div>
                <p class="text-sm font-medium">Oklahoma Crimson</p>
                <p class="text-xs text-gray-500">201 C</p>
              </div>
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-ou-crimson-dark shadow-sm flex items-end p-3 text-white font-mono text-xs">crimson-dark</div>
                <p class="text-sm font-medium">Dark Crimson</p>
                <p class="text-xs text-gray-500">4102</p>
              </div>
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-ou-crimson-hover shadow-sm flex items-end p-3 text-white font-mono text-xs">crimson-hover</div>
                <p class="text-sm font-medium">Crimson Hover</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-semibold mb-4">Neutral Colors</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-black shadow-sm flex items-end p-3 text-white font-mono text-xs">black</div>
                <p class="text-sm font-medium">Black</p>
              </div>
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-ou-gray shadow-sm flex items-end p-3 text-white font-mono text-xs">gray</div>
                <p class="text-sm font-medium">Dark Gray</p>
              </div>
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-gray-500 shadow-sm flex items-end p-3 text-white font-mono text-xs">gray-500</div>
                <p class="text-sm font-medium">Medium Gray</p>
              </div>
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-ou-gray-light shadow-sm border border-gray-200 flex items-end p-3 text-gray-800 font-mono text-xs">gray-light</div>
                <p class="text-sm font-medium">Light Gray</p>
              </div>
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-white shadow-sm border border-gray-200 flex items-end p-3 text-gray-800 font-mono text-xs">white</div>
                <p class="text-sm font-medium">White</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-semibold mb-4">Accent Colors</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-ou-sky shadow-sm flex items-end p-3 text-gray-800 font-mono text-xs">sky</div>
                <p class="text-sm font-medium">Sky</p>
                <p class="text-xs text-gray-500">290</p>
              </div>
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-ou-leaf shadow-sm flex items-end p-3 text-white font-mono text-xs">leaf</div>
                <p class="text-sm font-medium">Leaf</p>
                <p class="text-xs text-gray-500">4206</p>
              </div>
              <div class="space-y-2">
                <div class="h-24 rounded-lg bg-ou-stone shadow-sm flex items-end p-3 text-gray-800 font-mono text-xs">stone</div>
                <p class="text-sm font-medium">Stone</p>
                <p class="text-xs text-gray-500">4267</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Typography -->
      <section class="mb-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-6 font-display border-b pb-2">Typography</h2>
        
        <div class="space-y-8 bg-white p-8 rounded-xl border border-gray-200">
          <div>
            <p class="text-sm text-gray-500 mb-2">Display</p>
            <h1 class="text-display font-display">Make it Matter</h1>
          </div>
          <div>
            <p class="text-sm text-gray-500 mb-2">Heading 1</p>
            <h1 class="text-h1 font-display">University of Oklahoma</h1>
          </div>
          <div>
            <p class="text-sm text-gray-500 mb-2">Heading 2</p>
            <h2 class="text-h2 font-display">Transcript Analysis AI</h2>
          </div>
          <div>
            <p class="text-sm text-gray-500 mb-2">Heading 3</p>
            <h3 class="text-h3 font-display">Student Performance Metrics</h3>
          </div>
          <div>
            <p class="text-sm text-gray-500 mb-2">Body Text</p>
            <p class="text-body max-w-2xl">
              The University of Oklahoma is a public research university in Norman, Oklahoma. Founded in 1890, it had existed in Oklahoma Territory near Indian Territory for 17 years before the two became the state of Oklahoma.
            </p>
          </div>
        </div>
      </section>

      <!-- Buttons -->
      <section class="mb-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-6 font-display border-b pb-2">Buttons</h2>
        
        <div class="grid gap-8 p-6 bg-white rounded-xl border border-gray-200">
          <div>
            <h3 class="text-sm font-medium text-gray-500 mb-4">Variants</h3>
            <div class="flex flex-wrap gap-4">
              <ou-button variant="primary">Primary</ou-button>
              <ou-button variant="secondary">Secondary</ou-button>
              <ou-button variant="outline">Outline</ou-button>
              <ou-button variant="ghost">Ghost</ou-button>
              <ou-button variant="link">Link Button</ou-button>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500 mb-4">Sizes</h3>
            <div class="flex flex-wrap items-center gap-4">
              <ou-button size="sm">Small</ou-button>
              <ou-button size="md">Medium</ou-button>
              <ou-button size="lg">Large</ou-button>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500 mb-4">States</h3>
            <div class="flex flex-wrap gap-4">
              <ou-button [disabled]="true">Disabled</ou-button>
              <ou-button [loading]="true">Loading</ou-button>
              <ou-button variant="outline" [loading]="true">Processing</ou-button>
            </div>
          </div>
        </div>
      </section>

      <!-- Input Fields -->
      <section class="mb-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-6 font-display border-b pb-2">Form Inputs</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-white rounded-xl border border-gray-200">
          <ou-input 
            label="Email Address" 
            placeholder="sooners@ou.edu" 
            helperText="We'll never share your email."
          ></ou-input>
          
          <ou-input 
            label="Password" 
            type="password" 
            placeholder="••••••••"
            [required]="true"
          ></ou-input>

          <ou-input 
            label="Student ID" 
            placeholder="123456789"
            [prefixIcon]="true"
          >
            <svg prefix class="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
            </svg>
          </ou-input>

          <ou-input 
            label="Search" 
            placeholder="Search transcripts..."
            [suffixIcon]="true"
          >
            <svg suffix class="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
            </svg>
          </ou-input>

          <ou-input 
            label="Error State" 
            value="Invalid Input" 
            error="Please enter a valid student ID"
          ></ou-input>

          <ou-input 
            label="Disabled State" 
            value="Cannot edit this" 
            [disabled]="true"
          ></ou-input>
        </div>
      </section>

      <!-- Cards -->
      <section class="mb-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-6 font-display border-b pb-2">Cards</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ou-card>
            <h3 class="text-lg font-bold text-gray-900">Default Card</h3>
            <p class="mt-2 text-gray-600">This is a standard card component used for grouping related content.</p>
          </ou-card>

          <ou-card variant="elevated">
            <h3 class="text-lg font-bold text-gray-900">Elevated Card</h3>
            <p class="mt-2 text-gray-600">Use this for content that needs to stand out from the background.</p>
          </ou-card>

          <ou-card variant="outlined">
            <h3 class="text-lg font-bold text-ou-crimson">Outlined Card</h3>
            <p class="mt-2 text-gray-600">Highlighted content with brand stroke color.</p>
          </ou-card>

          <ou-card [hasHeader]="true" [hasFooter]="true" class="md:col-span-3">
            <div header class="flex items-center justify-between">
              <span class="font-bold text-gray-900">Transcript Summary</span>
              <ou-badge variant="success">Completed</ou-badge>
            </div>
            
            <div class="space-y-4">
              <div class="flex items-center justify-between py-2 border-b border-gray-100">
                <span class="text-gray-600">Student Name</span>
                <span class="font-medium">John Doe</span>
              </div>
              <div class="flex items-center justify-between py-2 border-b border-gray-100">
                <span class="text-gray-600">GPA</span>
                <span class="font-medium">3.85</span>
              </div>
              <div class="flex items-center justify-between py-2 border-b border-gray-100">
                <span class="text-gray-600">Major</span>
                <span class="font-medium">Computer Science</span>
              </div>
            </div>

            <div footer class="flex justify-end gap-3">
              <ou-button variant="ghost" size="sm">Cancel</ou-button>
              <ou-button variant="primary" size="sm">View Details</ou-button>
            </div>
          </ou-card>
        </div>
      </section>

      <!-- Badges & Avatars -->
      <section class="mb-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-6 font-display border-b pb-2">Badges & Avatars</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-white rounded-xl border border-gray-200">
          <div>
            <h3 class="text-sm font-medium text-gray-500 mb-4">Badges</h3>
            <div class="flex flex-wrap gap-2 mb-6">
              <ou-badge variant="default">Default</ou-badge>
              <ou-badge variant="primary">Primary</ou-badge>
              <ou-badge variant="success">Success</ou-badge>
              <ou-badge variant="warning">Warning</ou-badge>
              <ou-badge variant="error">Error</ou-badge>
              <ou-badge variant="info">Info</ou-badge>
            </div>
            
            <h3 class="text-sm font-medium text-gray-500 mb-4">Badge Styles</h3>
            <div class="flex flex-wrap gap-2">
              <ou-badge variant="success" [dot]="true">Online</ou-badge>
              <ou-badge variant="warning" [dot]="true">Away</ou-badge>
              <ou-badge variant="error" [rounded]="true">99+</ou-badge>
              <ou-badge variant="primary" [rounded]="true">New</ou-badge>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500 mb-4">Avatars</h3>
            <div class="flex flex-wrap items-end gap-4 mb-6">
              <ou-avatar size="sm" name="John Doe"></ou-avatar>
              <ou-avatar size="md" name="Jane Smith" status="online"></ou-avatar>
              <ou-avatar size="lg" name="Robert Johnson" status="busy"></ou-avatar>
              <ou-avatar size="xl" name="Sarah Williams" status="away"></ou-avatar>
            </div>
          </div>
        </div>
      </section>

    </ou-page-container>
  `,
    styles: []
})
export class DesignSystemPageComponent { }
