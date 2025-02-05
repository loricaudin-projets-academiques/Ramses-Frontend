// course-modal.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-modal',
  templateUrl: './course-modal.component.html',
  styleUrls: ['./course-modal.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule],
})
export class CourseModalComponent {
  @Input() formData: any;
  @Output() onSave = new EventEmitter<any>();

  // Émet l'événement "onSave" pour prévenir le parent
  save() {
    this.onSave.emit(this.formData);
  }
}
