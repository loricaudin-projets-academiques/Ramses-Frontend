import { Injectable } from '@angular/core';
import {User} from "../../../features/users/models/user";
import {Observable} from "rxjs";
import {BaseapiService} from "../../../shared/services/baseapi.service";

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
}
