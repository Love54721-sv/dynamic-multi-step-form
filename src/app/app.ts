import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import Swal from 'sweetalert2';
import { formSchema } from './form-schema';

// ✅ Atom Components
import { InputComponent } from './atoms/input/input.component';
import { SelectComponent } from './atoms/select/select.component';
import { PreviewRowComponent } from './atoms/preview-row/preview-row.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    SelectComponent,
    PreviewRowComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  currentTheme: 'light' | 'dark' = 'light';

  toggleTheme() {
    this.currentTheme =
      this.currentTheme === 'light' ? 'dark' : 'light';
  }
  form!: FormGroup;
  currentStep = 0;
  schema = formSchema;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.generateForm();
  }

  // 🔹 Generate Form Dynamically from JSON
  generateForm(): FormGroup {
    const group: any = {};

    this.schema.forEach(step => {
      step.fields.forEach((field: any) => {

        const validators: any[] = [];

        if (field.validators) {
          if (field.validators.required) {
            validators.push(Validators.required);
          }
          if (field.validators.email) {
            validators.push(Validators.email);
          }
          if (field.validators.minLength) {
            validators.push(
              Validators.minLength(field.validators.minLength)
            );
          }
          if (field.validators.pattern) {
            validators.push(
              Validators.pattern(field.validators.pattern)
            );
          }
        }

        group[field.name] = ['', validators];
      });
    });

    // ✅ Terms checkbox added as form control
    group['terms'] = [false];

    return this.fb.group(group);
  }

  // 🔹 Next Step (Validate Current Step Only)
  nextStep() {
    const currentFields = this.schema[this.currentStep].fields;
    let stepValid = true;

    currentFields.forEach((field: any) => {
      const control = this.form.get(field.name);
      control?.markAsTouched();

      if (control?.invalid) {
        stepValid = false;
      }
    });

    if (stepValid && this.currentStep < this.schema.length - 1) {
      this.currentStep++;
    }
  }

  // 🔹 Previous Step
  previousStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  // 🔹 Jump to specific step (Edit from Preview)
  goToStep(stepIndex: number) {
    this.currentStep = stepIndex;
  }

  // 🔹 Final Submit
  submitForm() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.currentStep = 0;
      return;
    }

    if (!this.form.value.terms) {
      Swal.fire({
        title: 'Terms Required',
        text: 'Please accept Terms & Conditions',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      return;
    }

    Swal.fire({
      title: 'Success!',
      text: 'Form Submitted Successfully 🎉',
      icon: 'success',
      confirmButtonText: 'OK'
    });

    console.log("Final Form Data:", this.form.value);

    this.form.reset();
    this.currentStep = 0;
  }

}
