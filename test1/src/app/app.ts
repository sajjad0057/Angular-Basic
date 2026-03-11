import { Component, Input, signal } from '@angular/core';
import { InputField } from './components/input-field/input-field';
import { SelectField } from './components/select-field/select-field';


@Component({
  selector: 'app-root',
  imports: [InputField, SelectField],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('test1');
   // ✅ Form data — Signal দিয়ে
  name = signal('');
  email = signal('');
  phone = signal('');
  city = signal('');

  submittedData = signal<any>(null);

  // ✅ City options
  cityOptions = [
    { value: 'dhaka', label: 'ঢাকা' },
    { value: 'chittagong', label: 'চট্টগ্রাম' },
    { value: 'rajshahi', label: 'রাজশাহী' },
    { value: 'khulna', label: 'খুলনা' },
  ];

  onSubmit() {
    // সব field valid কিনা চেক করো
    if (!this.name() || !this.email() || !this.phone() || !this.city()) {
      alert('সব field পূরণ করো! ⚠️');
      return;
    }

    this.submittedData.set({
      name: this.name(),
      email: this.email(),
      phone: this.phone(),
      city: this.city(),
    });
  }
}
