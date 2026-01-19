import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CardComponent } from '../../components/atoms/card.component';
import { ButtonComponent } from '../../components/atoms/button.component';
import { BadgeComponent } from '../../components/atoms/badge.component';
import { PageContainerComponent } from '../../components/organisms/page-container.component';
import { BreadcrumbsComponent } from '../../components/molecules/breadcrumbs.component';
import { TranscriptService, TranscriptData, Course } from '../../services/transcript.service';

interface CoursesByYear {
  year: string;
  courses: Course[];
}

@Component({
  selector: 'ou-results-page',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    ButtonComponent,
    BadgeComponent,
    PageContainerComponent,
    BreadcrumbsComponent
  ],
  templateUrl: './results-page.component.html',
  styleUrls: ['./results-page.component.css']
})
export class ResultsPageComponent implements OnInit {
  transcriptData = signal<TranscriptData | null>(null);
  coursesByYear = signal<CoursesByYear[]>([]);
  gpa = signal<number>(0);
  studentInfo = signal<{ label: string, value: string }[]>([]);

  breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Upload', path: '/upload' },
    { label: 'Results', path: '/results' }
  ];

  constructor(
    private router: Router,
    private transcriptService: TranscriptService
  ) {
    // Get data from navigation state
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras?.state;

    if (state && state['transcriptData']) {
      this.transcriptData.set(state['transcriptData']);
    }
  }

  ngOnInit() {
    const data = this.transcriptData();

    if (!data) {
      // No data available, redirect to upload
      this.router.navigate(['/upload']);
      return;
    }

    // Process and format data
    this.studentInfo.set(this.transcriptService.formatStudentInfo(data.student_info));
    this.coursesByYear.set(this.transcriptService.groupCoursesByYear(data.raw_courses));
    this.gpa.set(data.calculated_gpa ?? this.transcriptService.calculateGPA(data.raw_courses));
  }

  exportJSON() {
    const data = this.transcriptData();
    if (data) {
      this.transcriptService.exportAsJSON(data);
    }
  }

  exportCSV() {
    const data = this.transcriptData();
    if (data) {
      this.transcriptService.exportAsCSV(data);
    }
  }

  uploadAnother() {
    this.router.navigate(['/upload']);
  }

  getGradeColor(mark: string): 'success' | 'info' | 'warning' | 'error' | 'default' {
    if (mark === 'A' || mark === 'A-') return 'success';
    if (mark === 'B+' || mark === 'B' || mark === 'B-') return 'info';
    if (mark === 'C+' || mark === 'C' || mark === 'C-') return 'warning';
    if (mark === 'D+' || mark === 'D' || mark === 'D-' || mark === 'F') return 'error';
    return 'default';
  }

  getGPAColor(): string {
    const gpaValue = this.gpa();
    if (gpaValue >= 3.5) return '#8CA57D';
    if (gpaValue >= 3.0) return '#BCDCEB';
    if (gpaValue >= 2.5) return '#F59E0B';
    return '#DC2626';
  }

  getTotalCredits(): number {
    const data = this.transcriptData();
    if (!data) return 0;
    return data.raw_courses.reduce((total, course) => total + course.credit, 0);
  }
}
