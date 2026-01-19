import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface StudentInfo {
  name: string;
  student_id: string;
  dob: string;
  school: string;
}

export interface Course {
  year: string;
  grade: string;
  course: string;
  mark: string;
  credit: number;
}

export interface TranscriptData {
  student_info: StudentInfo;
  raw_courses: Course[];
  calculated_gpa?: number;
  validation_status?: string;
}

export interface UploadResponse {
  filename: string;
  status: string;
  message: string;
  data: TranscriptData;
}

export interface UploadProgress {
  progress: number;
  loaded: number;
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class TranscriptService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8000';

  /**
   * Upload a transcript file to the backend
   * @param file The transcript file to upload
   * @returns Observable with upload progress and final response
   */
  uploadTranscript(file: File): Observable<{ type: 'progress' | 'response', data: UploadProgress | UploadResponse }> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<UploadResponse>(`${this.apiUrl}/upload`, formData, {
      reportProgress: true,
      observe: 'events'
    }).pipe(
      map((event: HttpEvent<UploadResponse>) => {
        switch (event.type) {
          case HttpEventType.UploadProgress:
            const progress = event.total
              ? Math.round((100 * event.loaded) / event.total)
              : 0;
            return {
              type: 'progress' as const,
              data: {
                progress,
                loaded: event.loaded,
                total: event.total || 0
              }
            };

          case HttpEventType.Response:
            return {
              type: 'response' as const,
              data: event.body as UploadResponse
            };

          default:
            return {
              type: 'progress' as const,
              data: {
                progress: 0,
                loaded: 0,
                total: 0
              }
            };
        }
      })
    );
  }

  /**
   * Calculate GPA from letter grades
   * @param courses Array of courses with marks
   * @returns Calculated GPA
   */
  calculateGPA(courses: Course[]): number {
    if (courses.length === 0) return 0;

    const gradePoints: { [key: string]: number } = {
      'A': 4.0,
      'A-': 3.7,
      'B+': 3.3,
      'B': 3.0,
      'B-': 2.7,
      'C+': 2.3,
      'C': 2.0,
      'C-': 1.7,
      'D+': 1.3,
      'D': 1.0,
      'D-': 0.7,
      'F': 0.0
    };

    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(course => {
      const points = gradePoints[course.mark] ?? 0;
      totalPoints += points * course.credit;
      totalCredits += course.credit;
    });

    return totalCredits > 0 ? Math.round((totalPoints / totalCredits) * 100) / 100 : 0;
  }

  /**
   * Format student info for display
   * @param studentInfo Raw student info from backend
   * @returns Formatted student info
   */
  formatStudentInfo(studentInfo: StudentInfo): { label: string, value: string }[] {
    return [
      { label: 'Name', value: studentInfo.name },
      { label: 'Student ID', value: studentInfo.student_id },
      { label: 'Date of Birth', value: this.formatDate(studentInfo.dob) },
      { label: 'School', value: studentInfo.school }
    ];
  }

  /**
   * Format date string
   * @param dateString Date string in YYYY-MM-DD format
   * @returns Formatted date string
   */
  private formatDate(dateString: string): string {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  }

  /**
   * Group courses by academic year
   * @param courses Array of courses
   * @returns Courses grouped by year
   */
  groupCoursesByYear(courses: Course[]): { year: string, courses: Course[] }[] {
    const grouped = courses.reduce((acc, course) => {
      if (!acc[course.year]) {
        acc[course.year] = [];
      }
      acc[course.year].push(course);
      return acc;
    }, {} as { [year: string]: Course[] });

    return Object.entries(grouped)
      .map(([year, courses]) => ({ year, courses }))
      .sort((a, b) => a.year.localeCompare(b.year));
  }

  /**
   * Export transcript data as JSON
   * @param data Transcript data to export
   */
  exportAsJSON(data: TranscriptData): void {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    this.downloadBlob(blob, 'transcript-data.json');
  }

  /**
   * Export transcript data as CSV
   * @param data Transcript data to export
   */
  exportAsCSV(data: TranscriptData): void {
    const headers = ['Year', 'Grade', 'Course', 'Mark', 'Credit'];
    const rows = data.raw_courses.map(course => [
      course.year,
      course.grade,
      course.course,
      course.mark,
      course.credit.toString()
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    this.downloadBlob(blob, 'transcript-data.csv');
  }

  /**
   * Helper to download a blob as a file
   * @param blob Blob to download
   * @param filename Filename to save as
   */
  private downloadBlob(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}
