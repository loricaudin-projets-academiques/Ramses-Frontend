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

  getUserByCasId(casId:string): Observable<User> {
    return this.http.get<User>(`${this.userUrl}/casId/${casId}`, {
      headers: this.headers
    })
  }
  createUser(user: any): Observable<User> {
    return this.http.post<User>(this.userUrl, user, {
      headers: this.headers
    });
  }
}
