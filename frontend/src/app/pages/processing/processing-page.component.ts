import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PageContainerComponent } from '../../components/organisms/page-container.component';
import { CardComponent } from '../../components/atoms/card.component';
import { BadgeComponent } from '../../components/atoms/badge.component';

interface ProcessingRun {
  id: string;
  fileName: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  startedAt: Date;
  completedAt?: Date;
  studentName?: string;
  errorMessage?: string;
}

@Component({
  selector: 'ou-processing-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    PageContainerComponent,
    CardComponent,
    BadgeComponent
  ],
  template: `
    <ou-page-container size="xl">
      <div class="processing-page">
        <div class="page-header">
          <div>
            <h1 class="page-title">Processing Results</h1>
            <p class="page-subtitle">Track your document processing runs and their statuses</p>
          </div>
          <div class="header-actions">
            <button class="filter-btn" [class.active]="filterStatus() === 'all'" (click)="filterStatus.set('all')">
              All
            </button>
            <button class="filter-btn" [class.active]="filterStatus() === 'processing'" (click)="filterStatus.set('processing')">
              In Progress
            </button>
            <button class="filter-btn" [class.active]="filterStatus() === 'completed'" (click)="filterStatus.set('completed')">
              Completed
            </button>
            <button class="filter-btn" [class.active]="filterStatus() === 'failed'" (click)="filterStatus.set('failed')">
              Failed
            </button>
          </div>
        </div>

        <ou-card variant="outlined">
          <div card-body>
            <div class="runs-list">
              @for (run of filteredRuns; track run.id) {
                <div class="run-item" [class.clickable]="run.status === 'completed'" (click)="viewResult(run)">
                  <div class="run-icon">
                    @if (run.status === 'completed') {
                      <svg class="icon-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    } @else if (run.status === 'failed') {
                      <svg class="icon-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    } @else if (run.status === 'processing') {
                      <svg class="icon-processing" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    } @else {
                      <svg class="icon-pending" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                  </div>

                  <div class="run-content">
                    <div class="run-header">
                      <h3 class="run-title">{{ run.fileName }}</h3>
                      <ou-badge [variant]="getStatusColor(run.status)" size="sm">
                        {{ run.status }}
                      </ou-badge>
                    </div>

                    @if (run.studentName) {
                      <p class="run-student">{{ run.studentName }}</p>
                    }

                    <div class="run-meta">
                      <span class="meta-item">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Started {{ formatDate(run.startedAt) }}
                      </span>
                      @if (run.completedAt) {
                        <span class="meta-separator">•</span>
                        <span class="meta-item">
                          Completed {{ formatDate(run.completedAt) }}
                        </span>
                      }
                    </div>

                    @if (run.status === 'processing') {
                      <div class="progress-bar">
                        <div class="progress-fill" [style.width.%]="run.progress"></div>
                      </div>
                      <p class="progress-text">{{ run.progress }}% complete</p>
                    }

                    @if (run.errorMessage) {
                      <p class="error-message">{{ run.errorMessage }}</p>
                    }
                  </div>

                  @if (run.status === 'completed') {
                    <svg class="chevron-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  }
                </div>
              } @empty {
                <div class="empty-state">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p>No processing runs found</p>
                </div>
              }
            </div>
          </div>
        </ou-card>
      </div>
    </ou-page-container>
  `,
  styles: [`
    .processing-page {
      padding: 2rem 0;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 2rem;
      gap: 2rem;
    }

    .page-title {
      font-family: 'Inter Tight', sans-serif;
      font-size: 2rem;
      font-weight: 700;
      color: #000000;
      margin: 0 0 0.5rem 0;
    }

    .page-subtitle {
      font-size: 1rem;
      color: #6B7280;
      margin: 0;
    }

    .header-actions {
      display: flex;
      gap: 0.5rem;
    }

    .filter-btn {
      padding: 0.5rem 1rem;
      background: #FFFFFF;
      border: 1px solid #E5E7EB;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: #323232;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .filter-btn:hover {
      border-color: #841617;
      color: #841617;
    }

    .filter-btn.active {
      background: #841617;
      border-color: #841617;
      color: #FFFFFF;
    }

    .runs-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .run-item {
      display: flex;
      gap: 1rem;
      padding: 1.25rem;
      border: 1px solid #E5E7EB;
      border-radius: 0.75rem;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .run-item.clickable {
      cursor: pointer;
    }

    .run-item.clickable:hover {
      border-color: #841617;
      box-shadow: 0 4px 6px -1px rgb(132 22 23 / 0.1);
    }

    .run-icon {
      flex-shrink: 0;
      width: 2.5rem;
      height: 2.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0.5rem;
    }

    .run-icon svg {
      width: 1.5rem;
      height: 1.5rem;
    }

    .icon-success {
      color: #10B981;
    }

    .icon-error {
      color: #EF4444;
    }

    .icon-processing {
      color: #F59E0B;
      animation: spin 2s linear infinite;
    }

    .icon-pending {
      color: #6B7280;
    }

    @keyframes spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .run-content {
      flex: 1;
      min-width: 0;
    }

    .run-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 0.5rem;
    }

    .run-title {
      font-size: 1rem;
      font-weight: 600;
      color: #000000;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .run-student {
      font-size: 0.875rem;
      color: #323232;
      margin: 0 0 0.5rem 0;
    }

    .run-meta {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.75rem;
      color: #6B7280;
      margin-bottom: 0.75rem;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .meta-item svg {
      width: 0.875rem;
      height: 0.875rem;
    }

    .meta-separator {
      opacity: 0.5;
    }

    .progress-bar {
      width: 100%;
      height: 0.5rem;
      background: #F3F4F6;
      border-radius: 9999px;
      overflow: hidden;
      margin-bottom: 0.5rem;
    }

    .progress-fill {
      height: 100%;
      background: #841617;
      border-radius: 9999px;
      transition: width 0.3s ease;
    }

    .progress-text {
      font-size: 0.75rem;
      color: #6B7280;
      margin: 0;
    }

    .error-message {
      font-size: 0.875rem;
      color: #EF4444;
      margin: 0.5rem 0 0 0;
      padding: 0.5rem 0.75rem;
      background: #FEF2F2;
      border-radius: 0.375rem;
    }

    .chevron-icon {
      flex-shrink: 0;
      width: 1.25rem;
      height: 1.25rem;
      color: #9CA3AF;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem 2rem;
      text-align: center;
    }

    .empty-state svg {
      width: 3rem;
      height: 3rem;
      color: #D1D5DB;
      margin-bottom: 1rem;
    }

    .empty-state p {
      font-size: 1rem;
      color: #6B7280;
      margin: 0;
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
      }

      .header-actions {
        width: 100%;
        overflow-x: auto;
      }
    }
  `]
})
export class ProcessingPageComponent {
  filterStatus = signal<string>('all');

  // Mock processing runs data
  processingRuns = signal<ProcessingRun[]>([
    {
      id: '1',
      fileName: 'transcript_jane_doe_2024.pdf',
      status: 'completed',
      progress: 100,
      startedAt: new Date('2024-01-15T10:30:00'),
      completedAt: new Date('2024-01-15T10:32:15'),
      studentName: 'Jane Doe'
    },
    {
      id: '2',
      fileName: 'transcript_john_smith_2024.pdf',
      status: 'processing',
      progress: 65,
      startedAt: new Date('2024-01-18T14:20:00'),
      studentName: 'John Smith'
    },
    {
      id: '3',
      fileName: 'transcript_sarah_wilson_2023.pdf',
      status: 'completed',
      progress: 100,
      startedAt: new Date('2024-01-14T09:15:00'),
      completedAt: new Date('2024-01-14T09:17:30'),
      studentName: 'Sarah Wilson'
    },
    {
      id: '4',
      fileName: 'transcript_mike_johnson_2024.pdf',
      status: 'failed',
      progress: 45,
      startedAt: new Date('2024-01-17T16:45:00'),
      studentName: 'Mike Johnson',
      errorMessage: 'Failed to extract student information. Please check file format.'
    },
    {
      id: '5',
      fileName: 'transcript_emily_brown_2023.pdf',
      status: 'pending',
      progress: 0,
      startedAt: new Date('2024-01-18T15:00:00'),
      studentName: 'Emily Brown'
    }
  ]);

  constructor(private router: Router) {}

  get filteredRuns(): ProcessingRun[] {
    const status = this.filterStatus();
    if (status === 'all') {
      return this.processingRuns();
    }
    return this.processingRuns().filter(run => run.status === status);
  }

  getStatusColor(status: string): 'success' | 'warning' | 'error' | 'default' {
    switch (status) {
      case 'completed':
        return 'success';
      case 'processing':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  }

  formatDate(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  viewResult(run: ProcessingRun) {
    if (run.status === 'completed') {
      this.router.navigate(['/results'], { queryParams: { id: run.id } });
    }
  }
}
