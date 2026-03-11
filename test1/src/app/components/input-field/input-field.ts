import { Component, input, output, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-field',
  imports: [FormsModule],
  templateUrl: './input-field.html',
  styleUrl: './input-field.scss',
})
export class InputField {

  // ✅ Parent থেকে যা আসবে
  label = input<string>('');
  type = input<string>('text');
  placeholder = input<string>('');
  required = input<boolean>(false);
  minlength = input<number>(0);

  // ✅ model() = দুইদিকে data যাবে (parent ↔ child)
  value = model<string>('');

  // ✅ Validation error parent-কে জানাবো
  hasError = output<boolean>();

  isTouched = false;

  get isInvalid(): boolean {
    const invalid =
      (this.required() && !this.value()) ||
      (this.minlength() > 0 && this.value().length < this.minlength() && this.value().length > 0);
    this.hasError.emit(invalid);
    return invalid;
  }

  onTouch() {
    this.isTouched = true;
  }

  
}
