import { Injectable } from '@angular/core';
import {User} from "../../../features/users/models/user";
import {EMPTY, Observable} from "rxjs";
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {Group} from "../../../features/groups/models/group";

@Injectable({
  providedIn: 'root'
})
export class UserAdminService extends BaseapiService {

  constructor() {
    super();
  }
  private adminUrl = this.baseUrl + "/admin";

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.adminUrl}/users`, {
      headers: this.headers
    })
  }
  getUserById(id: number | null): Observable<User> {
    if (id) {
      return this.http.get<User>(`${this.adminUrl}/user/${id}`, {
        headers: this.headers
      });
    } else {
      return EMPTY;
    }
  }
}
