import { Component, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PageContainerComponent } from '../../components/organisms/page-container.component';
import { CardComponent } from '../../components/atoms/card.component';
import { BadgeComponent } from '../../components/atoms/badge.component';

type WorkflowStep = 'upload' | 'preview' | 'review' | 'publish';

interface UploadedFile {
  file: File;
  previewUrl?: SafeResourceUrl;
  uploadProgress?: number;
}

interface ExtractionResults {
  studentName: string;
  studentId: string;
  dob: string;
  school: string;
  gpa: number;
  totalCourses: number;
  totalCredits: number;
}

@Component({
  selector: 'ou-upload-workflow-page',
  standalone: true,
  imports: [
    CommonModule,
    PageContainerComponent,
    CardComponent,
    BadgeComponent
  ],
  templateUrl: './upload-workflow-page.component.html',
  styleUrls: ['./upload-workflow-page.component.css']
})
export class UploadWorkflowPageComponent {
  currentStep = signal<WorkflowStep>('upload');
  uploadedFile = signal<UploadedFile | null>(null);
  isExtracting = signal<boolean>(false);
  extractionResults = signal<ExtractionResults | null>(null);
  isPublishing = signal<boolean>(false);
  uploadError = signal<string | null>(null);

  private apiUrl = 'http://localhost:8000/api';

  steps = [
    { id: 'upload', label: 'Upload', icon: 'upload' },
    { id: 'preview', label: 'Preview & Extract', icon: 'eye' },
    { id: 'review', label: 'Review Results', icon: 'check' },
    { id: 'publish', label: 'Publish', icon: 'checkCircle' }
  ];

  constructor(
    private router: Router,
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) {}

  get stepIndex(): number {
    return this.steps.findIndex(s => s.id === this.currentStep());
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.processFile(file);
    }
  }

  processFile(file: File) {
    // Validate file type
    if (!file.type.includes('pdf') && !file.type.includes('image')) {
      this.uploadError.set('Please upload a PDF or image file');
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      this.uploadError.set('File size must be less than 10MB');
      return;
    }

    this.uploadError.set(null);

    // Create object URL for preview
    const objectUrl = URL.createObjectURL(file);
    const safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);

    this.uploadedFile.set({
      file,
      previewUrl: safeUrl,
      uploadProgress: 0
    });

    // Upload to backend
    this.uploadToBackend(file);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();

    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      const file = event.dataTransfer.files[0];
      this.processFile(file);
    }
  }

  uploadToBackend(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    // Simulate upload progress (in real app, use HttpClient with progress events)
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      this.uploadedFile.update(f => f ? { ...f, uploadProgress: progress } : null);

      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 100);

    // In a real app, you would call:
    // this.http.post(`${this.apiUrl}/upload`, formData, {
    //   reportProgress: true,
    //   observe: 'events'
    // }).subscribe(...)
  }

  removeFile() {
    this.uploadedFile.set(null);
  }

  proceedToPreview() {
    if (this.uploadedFile()) {
      this.currentStep.set('preview');
    }
  }

  startExtraction() {
    this.isExtracting.set(true);

    // In a real app, call backend API:
    // this.http.post(`${this.apiUrl}/extract`, {
    //   fileId: this.uploadedFile()?.file.name
    // }).subscribe(...)

    // Simulate AI extraction process with realistic data
    setTimeout(() => {
      this.extractionResults.set({
        studentName: 'Emily Smith',
        studentId: '675318',
        dob: '12/5/2005',
        school: 'Norman High School',
        gpa: 3.43,
        totalCourses: 21,
        totalCredits: 21.5
      });
      this.isExtracting.set(false);
      this.currentStep.set('review');
    }, 3000);
  }

  rerunExtraction() {
    this.extractionResults.set(null);
    this.currentStep.set('preview');
    setTimeout(() => this.startExtraction(), 100);
  }

  confirmResults() {
    this.currentStep.set('publish');
  }

  publishTranscript() {
    this.isPublishing.set(true);

    // Simulate publishing process
    setTimeout(() => {
      this.isPublishing.set(false);
      // Navigate to results page or dashboard
      this.router.navigate(['/dashboard']);
    }, 2000);
  }

  cancelWorkflow() {
    this.router.navigate(['/dashboard']);
  }

  goToStep(stepId: string) {
    const targetIndex = this.steps.findIndex(s => s.id === stepId);
    const currentIndex = this.stepIndex;

    // Only allow going back to previous steps
    if (targetIndex < currentIndex) {
      this.currentStep.set(stepId as WorkflowStep);
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }
}
