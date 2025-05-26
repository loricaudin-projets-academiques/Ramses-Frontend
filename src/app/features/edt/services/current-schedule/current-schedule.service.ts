import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CurrentScheduleService {

  private scheduleSubject = new BehaviorSubject<string>("");
  
  public currentSchedule$ = this.scheduleSubject.asObservable();

  getSchedule() {
    return this.currentSchedule$;
  }

  updateSchedule(schedule: string): void {
    this.scheduleSubject.next(schedule);
  }

}
