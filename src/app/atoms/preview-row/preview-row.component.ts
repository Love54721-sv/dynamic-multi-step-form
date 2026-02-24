import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-preview-row',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p>
      <strong>{{ label }}:</strong>
      {{ value }}
    </p>
  `
})
export class PreviewRowComponent {
  @Input() label!: string;
  @Input() value!: any;
}
