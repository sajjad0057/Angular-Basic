import { ICourse } from "./ICourse";

export class Course implements ICourse {
  name: string = '';
  fees: number = 0;   

  constructor(init?: Partial<Course>) {
    Object.assign(this, init);
  }

}
