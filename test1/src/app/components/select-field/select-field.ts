import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-select-field',
  imports: [FormsModule],
  templateUrl: './select-field.html',
  styleUrl: './select-field.scss',
})
export class SelectField {

  label = input<string>('');
  options = input<{ value: string; label: string }[]>([]);
  required = input<boolean>(false);

  // ✅ দুইদিকে data যাবে
  value = model<string>('');

  isTouched = false;

  get isInvalid(): boolean {
    return this.required() && !this.value();
  }

  onTouch() {
    this.isTouched = true;
  }
}
