import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserIdRgpdService {

  constructor(private userService: UserService) { }

  private userIdSubject: BehaviorSubject<string> = new BehaviorSubject<string>("");
  private userId$: Observable<string> = this.userIdSubject.asObservable();

  getUserId(): Observable<string> {
    return this.userId$;
  }

  setUserId(): void {
    if (this.userIdSubject.getValue() === "") {
      this.userService.currentUser$.pipe(
        filter(user => user !== null)
      ).subscribe(user => {
        if (this.userIdSubject.getValue() != user.id) {
          this.userIdSubject.next(user.id);
        }
      });
    }
  }

  setUserIdWithOtherId(id: string): void {
    this.userIdSubject.next(id);
  }

}
