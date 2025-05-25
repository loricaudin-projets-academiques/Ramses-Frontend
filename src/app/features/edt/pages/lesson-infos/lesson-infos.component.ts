import { Component, Input } from '@angular/core';
import { Lesson } from '../../models/lesson';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-lesson-infos',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './lesson-infos.component.html',
  styleUrl: './lesson-infos.component.css',
})
export class LessonInfosComponent {
  @Input({ required: true }) lesson: Lesson | undefined;

  getRealTime(date?: Date): Date | null {
    if (date) {
      date.setHours(date.getHours() - 2);
      return date;
    } else {
      return null;
    }
  }
}
