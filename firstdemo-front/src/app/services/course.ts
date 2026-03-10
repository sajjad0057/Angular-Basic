import { Injectable } from '@angular/core';
import { ICourse } from '../data/ICourse';
import { Course } from '../data/Course';

@Injectable({
  providedIn: 'root',
})

export class CourseService{
  constructor() { }

  getCourses() : ICourse[] {
    return [
      new Course({ name: 'Angular', fees: 1000 }),
      new Course({ name: 'React', fees: 1200 }),
      new Course({ name: 'Vue', fees: 900 })  
    ];
  }

}
