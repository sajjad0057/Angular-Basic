import { Component, Input } from '@angular/core';
import { ICourse } from '../../data/ICourse';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course {
  @Input() Courses : ICourse[] = [];
}
