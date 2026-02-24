import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="mb-4">
      <label class="block mb-1 font-medium">
        {{ label }}
      </label>

      <input
        [type]="type"
        [formControlName]="controlName"
        [formGroup]="form"
        class="w-full border p-2 rounded-lg"
        [class.border-red-500]="
          form.get(controlName)?.invalid &&
          form.get(controlName)?.touched
        "
      />

      <div
        *ngIf="
          form.get(controlName)?.invalid &&
          form.get(controlName)?.touched
        "
        class="text-red-500 text-sm mt-1"
      >
        Invalid {{ label }}
      </div>
    </div>
  `
})
export class InputComponent {
  @Input() label!: string;
  @Input() type!: string;
  @Input() controlName!: string;
  @Input() form!: FormGroup;
}
