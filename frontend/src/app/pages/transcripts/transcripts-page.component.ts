import { Component, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PageContainerComponent } from '../../components/organisms/page-container.component';
import { CardComponent } from '../../components/atoms/card.component';
import { BadgeComponent } from '../../components/atoms/badge.component';
import { ChatInterfaceComponent } from '../../components/organisms/chat-interface.component';

interface TranscriptFile {
  id: string;
  name: string;
  uploadDate: Date;
  status: 'processed' | 'processing' | 'error';
  studentName?: string;
  gpa?: number;
  totalCourses?: number;
  path: string;
}

interface Folder {
  name: string;
  path: string;
  fileCount: number;
}

@Component({
  selector: 'ou-transcripts-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    PageContainerComponent,
    CardComponent,
    BadgeComponent,
    ChatInterfaceComponent
  ],
  templateUrl: './transcripts-page.component.html',
  styleUrls: ['./transcripts-page.component.css']
})
export class TranscriptsPageComponent {
  @ViewChild(ChatInterfaceComponent) chatInterface!: ChatInterfaceComponent;

  currentPath = signal<string>('transcripts/');
  selectedFile = signal<TranscriptFile | null>(null);
  searchQuery = signal<string>('');
  viewMode = signal<'grid' | 'list'>('list');

  // Mock GCS bucket data
  folders: Folder[] = [
    { name: '2024-fall', path: 'transcripts/2024-fall/', fileCount: 15 },
    { name: '2024-spring', path: 'transcripts/2024-spring/', fileCount: 23 },
    { name: '2023-fall', path: 'transcripts/2023-fall/', fileCount: 18 }
  ];

  // Mock transcript files
  transcripts = signal<TranscriptFile[]>([
    {
      id: '1',
      name: 'transcript_jane_doe_2024.pdf',
      uploadDate: new Date('2024-01-15'),
      status: 'processed',
      studentName: 'Jane Doe',
      gpa: 3.8,
      totalCourses: 24,
      path: 'transcripts/transcript_jane_doe_2024.pdf'
    },
    {
      id: '2',
      name: 'transcript_john_smith_2024.pdf',
      uploadDate: new Date('2024-01-14'),
      status: 'processed',
      studentName: 'John Smith',
      gpa: 3.5,
      totalCourses: 22,
      path: 'transcripts/transcript_john_smith_2024.pdf'
    },
    {
      id: '3',
      name: 'transcript_sarah_wilson_2024.pdf',
      uploadDate: new Date('2024-01-13'),
      status: 'processing',
      path: 'transcripts/transcript_sarah_wilson_2024.pdf'
    },
    {
      id: '4',
      name: 'transcript_michael_brown_2024.pdf',
      uploadDate: new Date('2024-01-12'),
      status: 'processed',
      studentName: 'Michael Brown',
      gpa: 3.9,
      totalCourses: 26,
      path: 'transcripts/transcript_michael_brown_2024.pdf'
    },
    {
      id: '5',
      name: 'transcript_emily_davis_2024.pdf',
      uploadDate: new Date('2024-01-11'),
      status: 'error',
      path: 'transcripts/transcript_emily_davis_2024.pdf'
    }
  ]);

  suggestedPrompts = [
    'Show me all transcripts with GPA above 3.5',
    'List transcripts uploaded this week',
    'Find students who took AP Calculus',
    'What is the average GPA across all transcripts?'
  ];

  constructor(private router: Router) {}

  get filteredTranscripts() {
    const query = this.searchQuery().toLowerCase();
    if (!query) return this.transcripts();

    return this.transcripts().filter(t =>
      t.name.toLowerCase().includes(query) ||
      t.studentName?.toLowerCase().includes(query)
    );
  }

  selectFile(file: TranscriptFile) {
    this.selectedFile.set(file);
  }

  openFolder(folder: Folder) {
    this.currentPath.set(folder.path);
    // In a real app, this would fetch files from that folder
  }

  navigateUp() {
    const parts = this.currentPath().split('/').filter(p => p);
    parts.pop();
    this.currentPath.set(parts.join('/') + '/');
  }

  getStatusColor(status: string): 'success' | 'info' | 'error' {
    switch (status) {
      case 'processed': return 'success';
      case 'processing': return 'info';
      case 'error': return 'error';
      default: return 'info';
    }
  }

  formatDate(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  viewDetails(file: TranscriptFile) {
    if (file.status === 'processed') {
      // Navigate to results page with this transcript's data
      this.router.navigate(['/results'], {
        state: {
          transcriptData: {
            student_info: {
              name: file.studentName || 'Unknown',
              student_id: file.id,
              dob: '2006-05-15',
              school: 'Oklahoma High School'
            },
            raw_courses: [],
            calculated_gpa: file.gpa,
            validation_status: 'Passed'
          }
        }
      });
    }
  }

  onMessageSent(message: string) {
    // Simulate AI response
    this.chatInterface.setTyping(true);

    setTimeout(() => {
      this.chatInterface.setTyping(false);

      let response = '';

      // Simple keyword-based responses (in real app, this would call backend)
      if (message.toLowerCase().includes('gpa above 3.5')) {
        const highGPA = this.transcripts().filter(t => t.gpa && t.gpa > 3.5);
        response = `I found ${highGPA.length} transcripts with GPA above 3.5:\n\n${highGPA.map(t => `• ${t.studentName} (${t.gpa})`).join('\n')}`;
      } else if (message.toLowerCase().includes('this week')) {
        const thisWeek = this.transcripts().filter(t => {
          const diff = new Date().getTime() - t.uploadDate.getTime();
          return diff < 7 * 24 * 60 * 60 * 1000;
        });
        response = `${thisWeek.length} transcripts were uploaded this week.`;
      } else if (message.toLowerCase().includes('average gpa')) {
        const gpas = this.transcripts().filter(t => t.gpa).map(t => t.gpa!);
        const avg = gpas.reduce((a, b) => a + b, 0) / gpas.length;
        response = `The average GPA across all processed transcripts is ${avg.toFixed(2)}.`;
      } else {
        response = `I understand you're asking about: "${message}". In a production environment, I would analyze your transcripts and provide detailed insights. For now, try one of the suggested prompts to see how I can help!`;
      }

      this.chatInterface.addAssistantMessage(response);
    }, 1500);
  }
}
