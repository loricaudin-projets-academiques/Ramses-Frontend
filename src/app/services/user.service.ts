import { Injectable } from '@angular/core';
import {ApiService} from "./api.service";
import {Observable} from "rxjs";
import {User} from "../models/user";

@Injectable({
  providedIn: 'root'
})
export class UserService extends ApiService{

  constructor() {
    super();
  }
  private userUrl = this.baseUrl + "/user"

  getUserBySession(): Observable<User> {
    return this.http.get<User>(`${this.userUrl}/session`, {
      headers: this.headers
    })
  }

  getUserByCasId(casId: unknown): Observable<User> {
    return this.http.get<User>(`${this.userUrl}/casId/${casId}`, {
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
