import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {catchError, map, Observable, of, tap} from "rxjs";
import {User} from "../models/user";
import {AuthService} from "../../../core/services/auth.service";

@Injectable({
  providedIn: 'root'
})
export class UserService extends BaseapiService{
  private currentUser:User | undefined

  constructor() {
    super();
  }
  private userUrl = this.baseUrl + "/user"
  getCurrentUser() {
    return this.currentUser;
  }
  setCurrentUser(user:User | undefined) {
    this.currentUser = user;
  }
  removeCurrentUser(): void {
    this.currentUser = undefined;
  }
  getUserBySession(): Observable<User> {
    return this.http.get<User>(`${this.userUrl}/session`, {
      headers: this.headers
    })
  }

  removeUserInSession(casUrl:string): void {
    this.http.delete(`${this.userUrl}/session_remove`, {
      headers: this.headers
    }).subscribe(res => {
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.delete('ticket');
      window.location.href = `${casUrl}/logout?service=${encodeURIComponent(`${currentUrl}`)}`;
    });
  }

  getOrCreateUser(user: any): Observable<User> {
    return this.http.post<User>(`${this.userUrl}/getorcreate`, user, {
      headers: this.headers
    });
  }
}
