import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface UploadedFile {
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  errorMessage?: string;
}

@Component({
  selector: 'ou-file-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.css']
})
export class FileUploadComponent {
  @Input() accept: string = '.txt,.pdf,image/*';
  @Input() maxSizeMB: number = 10;
  @Input() multiple: boolean = false;
  @Output() filesSelected = new EventEmitter<File[]>();
  @Output() fileRemoved = new EventEmitter<File>();

  isDragging = signal(false);
  uploadedFiles = signal<UploadedFile[]>([]);

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(true);
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);

    const files = event.dataTransfer?.files;
    if (files) {
      this.handleFiles(Array.from(files));
    }
  }

  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(Array.from(input.files));
      // Reset input so same file can be selected again
      input.value = '';
    }
  }

  private handleFiles(files: File[]) {
    // Validate file size
    const validFiles = files.filter(file => {
      const sizeMB = file.size / (1024 * 1024);
      return sizeMB <= this.maxSizeMB;
    });

    const invalidFiles = files.filter(file => {
      const sizeMB = file.size / (1024 * 1024);
      return sizeMB > this.maxSizeMB;
    });

    // Add valid files to the list
    if (validFiles.length > 0) {
      const newFiles: UploadedFile[] = validFiles.map(file => ({
        file,
        progress: 0,
        status: 'pending'
      }));

      if (this.multiple) {
        this.uploadedFiles.update(current => [...current, ...newFiles]);
      } else {
        this.uploadedFiles.set(newFiles.slice(0, 1));
      }

      this.filesSelected.emit(validFiles);
    }

    // Show error for invalid files
    if (invalidFiles.length > 0) {
      const errorFiles: UploadedFile[] = invalidFiles.map(file => ({
        file,
        progress: 0,
        status: 'error',
        errorMessage: `File size exceeds ${this.maxSizeMB}MB limit`
      }));

      this.uploadedFiles.update(current => [...current, ...errorFiles]);
    }
  }

  removeFile(fileToRemove: UploadedFile) {
    this.uploadedFiles.update(current =>
      current.filter(f => f.file !== fileToRemove.file)
    );
    this.fileRemoved.emit(fileToRemove.file);
  }

  updateFileProgress(file: File, progress: number) {
    this.uploadedFiles.update(current =>
      current.map(f =>
        f.file === file
          ? { ...f, progress, status: progress === 100 ? 'success' : 'uploading' as const }
          : f
      )
    );
  }

  updateFileStatus(file: File, status: 'pending' | 'uploading' | 'success' | 'error', errorMessage?: string) {
    this.uploadedFiles.update(current =>
      current.map(f =>
        f.file === file
          ? { ...f, status, errorMessage }
          : f
      )
    );
  }

  clearFiles() {
    this.uploadedFiles.set([]);
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }

  getFileIcon(file: File): string {
    if (file.type.startsWith('image/')) return '🖼️';
    if (file.type === 'application/pdf') return '📄';
    if (file.type.startsWith('text/')) return '📝';
    return '📎';
  }
}
