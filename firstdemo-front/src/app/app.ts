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

  getCourses(){
	  this.courseService.getToken().subscribe((token:string) =>
  	(
    	this.courseService.getCourses(token).subscribe((data:ICourse[]) =>
      	(this.courses = data)
    	)
  	)
	);   
  }


  printMessage(): void {
    console.log('Hello from App component!');
  }

  printMessage2(): void {
    console.log('This is another message from App component!');
  }
}
