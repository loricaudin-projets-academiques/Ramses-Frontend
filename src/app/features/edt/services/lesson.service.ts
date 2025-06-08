import { Injectable } from '@angular/core';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Lesson } from '../models/lesson';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LessonService extends BaseapiService {
  constructor() {
    super();
    this.baseUrl = this.baseUrl + '/schedules';
  }

  postLesson(lesson: Lesson): Observable<Lesson> {
    return this.http.post<Lesson>(`${this.baseUrl}`, lesson, {
      headers: this.headers,
    });
  }
}
