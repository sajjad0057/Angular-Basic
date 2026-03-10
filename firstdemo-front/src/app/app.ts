import { Component, signal } from '@angular/core';
import { Button } from "./components/button/button";
import { Course } from "./components/course/course";
import { CourseService } from './services/course';
import { ICourse } from './data/ICourse';

@Component({
  selector: 'app-root',
  imports: [Button, Course],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('firstdemo-front');

  courses : ICourse[] = [];

  constructor(private courseService : CourseService) {
  }

  update(){
    this.courses = this.courseService.getCourses();
  }


  printMessage(): void {
    console.log('Hello from App component!');
  }

  printMessage2(): void {
    console.log('This is another message from App component!');
  }
}
