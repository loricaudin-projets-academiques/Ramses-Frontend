import { Injectable } from '@angular/core';
import {User} from "../../../features/users/models/user";
import {EMPTY, Observable} from "rxjs";
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {Group} from "../../../features/groups/models/group";
import {Option} from "../../../shared/components/common-form/models/option";
import {Role} from "../../../features/users/models/role";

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

  createUser(user: any): Observable<User> {
    return this.http.post<User>(`${this.adminUrl}/user`, user, {
      headers: this.headers
    })
  }
  deleteUserById(id: number): Observable<User> {
    return this.http.delete<User>(`${this.adminUrl}/user/${id}`, {})
  }

  updateUserById(id:number, user: any): Observable<User> {
    return this.http.put<User>(`${this.adminUrl}/user/${id}`, user, {
      headers: this.headers
    });
  }

  createUsersCsv(data:any): Observable<any> {
    return this.http.post(`${this.adminUrl}/users/csv`, data, {
      headers:this.headers
    })
  }


}
