import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserService } from '../../../features/users/services/user.service';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserIdRgpdService {

  constructor(private userService: UserService) { }

  private userIdSubject: BehaviorSubject<number> = new BehaviorSubject<number>(-1);
  private userId$: Observable<number> = this.userIdSubject.asObservable();

  getUserId(): Observable<number> {
    return this.userId$;
  }

  setUserId(): void {
    if (this.userIdSubject.getValue() <= 0) {
      this.userService.currentUser$.pipe(
        filter(user => user !== null)
      ).subscribe(user => {
        if (this.userIdSubject.getValue() != user.id) {
          this.userIdSubject.next(user.id);
        }
      });
    }
  }

  setUserIdWithOtherId(id: number): void {
    this.userIdSubject.next(id);
  }

}
