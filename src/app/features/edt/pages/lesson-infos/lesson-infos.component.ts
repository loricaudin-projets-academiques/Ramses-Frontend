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

  getRealTime(date?: Date | string): Date | null {
    if (!date) {
      return null;
    }

    const dateObj = date instanceof Date ? date : new Date(date);

    if (isNaN(dateObj.getTime())) {
      console.error('Date invalide:', date);
      return null;
    }

    const newDate = new Date(dateObj);
    newDate.setHours(newDate.getHours() + 2);
    return newDate;
  }
}
