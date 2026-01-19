import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CardComponent } from '../../../components/atoms/card.component';
import { BadgeComponent } from '../../../components/atoms/badge.component';

interface Course {
  id?: string;
  name: string;
  code: string;
  credits: number;
  category: string;
  description?: string;
}

@Component({
  selector: 'ou-settings-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, BadgeComponent],
  templateUrl: './settings-courses.component.html',
  styleUrls: ['./settings-courses.component.css']
})
export class SettingsCoursesComponent {
  private apiUrl = 'http://localhost:8000/api';

  courses = signal<Course[]>([]);
  isLoading = signal<boolean>(false);
  showAddModal = signal<boolean>(false);
  editingCourse = signal<Course | null>(null);

  newCourse: Course = {
    name: '',
    code: '',
    credits: 0,
    category: '',
    description: ''
  };

  categories = [
    'English',
    'Mathematics',
    'Science',
    'Social Studies',
    'Foreign Language',
    'Arts',
    'Physical Education',
    'Elective',
    'Other'
  ];

  constructor(private http: HttpClient) {
    this.loadCourses();
  }

  loadCourses() {
    this.isLoading.set(true);
    this.http.get<{ courses: Course[] }>(`${this.apiUrl}/courses`)
      .subscribe({
        next: (response) => {
          this.courses.set(response.courses);
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Error loading courses:', error);
          this.isLoading.set(false);
        }
      });
  }

  openAddModal() {
    this.editingCourse.set(null);
    this.newCourse = {
      name: '',
      code: '',
      credits: 0,
      category: '',
      description: ''
    };
    this.showAddModal.set(true);
  }

  openEditModal(course: Course) {
    this.editingCourse.set(course);
    this.newCourse = { ...course };
    this.showAddModal.set(true);
  }

  closeModal() {
    this.showAddModal.set(false);
    this.editingCourse.set(null);
  }

  saveCourse() {
    if (this.editingCourse()) {
      // Update existing course
      const course = this.editingCourse()!;
      this.http.put(`${this.apiUrl}/courses/${course.id}`, this.newCourse)
        .subscribe({
          next: () => {
            this.loadCourses();
            this.closeModal();
          },
          error: (error) => console.error('Error updating course:', error)
        });
    } else {
      // Create new course
      this.http.post(`${this.apiUrl}/courses`, this.newCourse)
        .subscribe({
          next: () => {
            this.loadCourses();
            this.closeModal();
          },
          error: (error) => console.error('Error creating course:', error)
        });
    }
  }

  deleteCourse(course: Course) {
    if (confirm(`Are you sure you want to delete "${course.name}"?`)) {
      this.http.delete(`${this.apiUrl}/courses/${course.id}`)
        .subscribe({
          next: () => this.loadCourses(),
          error: (error) => console.error('Error deleting course:', error)
        });
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.importCourses(file);
    }
  }

  importCourses(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    this.http.post(`${this.apiUrl}/courses/import`, formData)
      .subscribe({
        next: () => {
          alert('Courses imported successfully');
          this.loadCourses();
        },
        error: (error) => {
          console.error('Error importing courses:', error);
          alert('Failed to import courses');
        }
      });
  }

  exportCourses() {
    // Export courses as CSV
    const headers = ['Name', 'Code', 'Credits', 'Category', 'Description'];
    const rows = this.courses().map(c => [
      c.name,
      c.code,
      c.credits.toString(),
      c.category,
      c.description || ''
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'courses.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  }
}
