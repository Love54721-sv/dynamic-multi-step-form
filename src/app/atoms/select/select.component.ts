import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="mb-4">
      <label class="block mb-1 font-medium">
        {{ label }}
      </label>

      <select
        [formControlName]="controlName"
        [formGroup]="form"
        class="w-full border p-2 rounded-lg"
      >
        <option value="">Select</option>
        <option *ngFor="let option of options" [value]="option">
          {{ option }}
        </option>
      </select>
    </div>
  `
})
export class SelectComponent {
  @Input() label!: string;
  @Input() controlName!: string;
  @Input() options!: string[];
  @Input() form!: FormGroup;
}
