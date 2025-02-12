import { Injectable } from '@angular/core';
import {User} from "../../../features/users/models/user";
import {EMPTY, Observable} from "rxjs";
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {Role} from "../../../features/users/models/role";
import {Form, FormGroup} from "@angular/forms";
import {Field} from "../../../shared/components/common-form/models/field";
import {Option} from "../../../shared/components/common-form/models/option";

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

  onInputChange(form: FormGroup, input: HTMLInputElement, fields: Field[], optionsSecondRole: Option[]) {
    switch (input.id) {
      case "user-role":
        if (input.value.toLowerCase() == Role.STUDENT.toLowerCase()) {
          fields[6].hide = false;
        } else {
          fields[6].hide = true;
          const inputGroup = document.getElementById('user-groupId') as HTMLInputElement;
          inputGroup.value = '';
          inputGroup.defaultValue = '';
          form.value['user-groupId'] = '';
        }
        fields[5].options = optionsSecondRole.filter(value => value.name.toLowerCase().includes(input.value.toLowerCase()));
        const inputSecondRole = document.getElementById('user-secondRoleId') as HTMLInputElement;
        inputSecondRole.value = ''
        inputSecondRole.defaultValue = '';
        form.value['user-secondRoleId'] = '';
        break;
      default:
        break;
    }
  }


}
