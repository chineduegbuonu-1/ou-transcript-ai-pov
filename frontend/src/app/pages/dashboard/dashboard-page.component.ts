import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PageContainerComponent } from '../../components/organisms/page-container.component';
import { CardComponent } from '../../components/atoms/card.component';
import { BadgeComponent } from '../../components/atoms/badge.component';

interface StatCard {
  label: string;
  value: number;
  change: number;
  period: string;
  trend: 'up' | 'down';
}

interface RecentTranscript {
  id: string;
  name: string;
  studentName: string;
  processedAt: Date;
  status: 'completed' | 'processing' | 'failed';
  gpa?: number;
}

@Component({
  selector: 'ou-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    PageContainerComponent,
    CardComponent,
    BadgeComponent
  ],
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.css']
})
export class DashboardPageComponent {
  currentTime = new Date();
  userName = 'Demo User';

  stats = signal<StatCard[]>([
    { label: 'Today', value: 12, change: 5, period: 'vs yesterday', trend: 'up' },
    { label: 'This Week', value: 47, change: 12, period: 'vs last week', trend: 'up' },
    { label: 'This Month', value: 189, change: 3, period: 'vs last month', trend: 'down' },
    { label: 'This Quarter', value: 542, change: 8, period: 'vs last quarter', trend: 'up' }
  ]);

  recentTranscripts = signal<RecentTranscript[]>([
    {
      id: '1',
      name: 'transcript_jane_doe_2024.pdf',
      studentName: 'Jane Doe',
      processedAt: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
      status: 'completed',
      gpa: 3.8
    },
    {
      id: '2',
      name: 'transcript_john_smith_2024.pdf',
      studentName: 'John Smith',
      processedAt: new Date(Date.now() - 1000 * 60 * 45), // 45 mins ago
      status: 'completed',
      gpa: 3.5
    },
    {
      id: '3',
      name: 'transcript_sarah_wilson_2024.pdf',
      studentName: 'Sarah Wilson',
      processedAt: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
      status: 'processing'
    },
    {
      id: '4',
      name: 'transcript_mike_brown_2024.pdf',
      studentName: 'Mike Brown',
      processedAt: new Date(Date.now() - 1000 * 60 * 180), // 3 hours ago
      status: 'completed',
      gpa: 3.9
    }
  ]);

  constructor(private router: Router) {}

  get greeting(): string {
    const hour = this.currentTime.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }

  startUploadWorkflow() {
    this.router.navigate(['/upload-workflow']);
  }

  viewAllTranscripts() {
    this.router.navigate(['/transcripts']);
  }

  viewTranscript(transcript: RecentTranscript) {
    if (transcript.status === 'completed') {
      this.router.navigate(['/results'], { queryParams: { id: transcript.id } });
    }
  }

  getStatusColor(status: string): 'success' | 'warning' | 'error' {
    switch (status) {
      case 'completed': return 'success';
      case 'processing': return 'warning';
      case 'failed': return 'error';
      default: return 'warning';
    }
  }

  formatTimeAgo(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }
}
