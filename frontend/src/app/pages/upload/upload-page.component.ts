import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FileUploadComponent } from '../../components/molecules/file-upload/file-upload.component';
import { ButtonComponent } from '../../components/atoms/button.component';
import { CardComponent } from '../../components/atoms/card.component';
import { BadgeComponent } from '../../components/atoms/badge.component';
import { PageContainerComponent } from '../../components/organisms/page-container.component';
import { TranscriptService, UploadResponse } from '../../services/transcript.service';

interface UploadState {
  status: 'idle' | 'uploading' | 'processing' | 'success' | 'error';
  progress: number;
  message: string;
  result?: UploadResponse;
}

@Component({
  selector: 'ou-upload-page',
  standalone: true,
  imports: [
    CommonModule,
    FileUploadComponent,
    ButtonComponent,
    CardComponent,
    BadgeComponent,
    PageContainerComponent
  ],
  templateUrl: './upload-page.component.html',
  styleUrls: ['./upload-page.component.css']
})
export class UploadPageComponent {
  selectedFile = signal<File | null>(null);
  uploadState = signal<UploadState>({
    status: 'idle',
    progress: 0,
    message: ''
  });

  constructor(
    private transcriptService: TranscriptService,
    private router: Router
  ) {}

  onFilesSelected(files: File[]) {
    if (files.length > 0) {
      this.selectedFile.set(files[0]);
      // Reset upload state when new file is selected
      this.uploadState.set({
        status: 'idle',
        progress: 0,
        message: ''
      });
    }
  }

  onFileRemoved() {
    this.selectedFile.set(null);
    this.uploadState.set({
      status: 'idle',
      progress: 0,
      message: ''
    });
  }

  processTranscript() {
    const file = this.selectedFile();
    if (!file) return;

    this.uploadState.set({
      status: 'uploading',
      progress: 0,
      message: 'Uploading transcript...'
    });

    this.transcriptService.uploadTranscript(file).subscribe({
      next: (event) => {
        if (event.type === 'progress') {
          const progressData = event.data as any;
          this.uploadState.update(state => ({
            ...state,
            progress: progressData.progress,
            message: progressData.progress < 100
              ? `Uploading transcript... ${progressData.progress}%`
              : 'Processing transcript...'
          }));

          // When upload completes, switch to processing state
          if (progressData.progress === 100) {
            this.uploadState.update(state => ({
              ...state,
              status: 'processing',
              message: 'Processing transcript with AI...'
            }));
          }
        } else if (event.type === 'response') {
          const response = event.data as UploadResponse;
          this.uploadState.set({
            status: 'success',
            progress: 100,
            message: response.message,
            result: response
          });

          // Navigate to results page after a short delay
          setTimeout(() => {
            this.router.navigate(['/results'], {
              state: { transcriptData: response.data }
            });
          }, 1500);
        }
      },
      error: (error) => {
        console.error('Upload error:', error);
        this.uploadState.set({
          status: 'error',
          progress: 0,
          message: error.error?.message || 'Failed to process transcript. Please try again.'
        });
      }
    });
  }

  resetUpload() {
    this.selectedFile.set(null);
    this.uploadState.set({
      status: 'idle',
      progress: 0,
      message: ''
    });
  }

  get canProcess(): boolean {
    return this.selectedFile() !== null && this.uploadState().status === 'idle';
  }

  get isProcessing(): boolean {
    const status = this.uploadState().status;
    return status === 'uploading' || status === 'processing';
  }

  get statusBadgeVariant(): 'default' | 'primary' | 'success' | 'error' | 'info' {
    const status = this.uploadState().status;
    switch (status) {
      case 'uploading':
      case 'processing':
        return 'info';
      case 'success':
        return 'success';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  }

  get statusText(): string {
    const status = this.uploadState().status;
    switch (status) {
      case 'uploading':
        return 'Uploading';
      case 'processing':
        return 'Processing';
      case 'success':
        return 'Success';
      case 'error':
        return 'Error';
      default:
        return 'Ready';
    }
  }
}
