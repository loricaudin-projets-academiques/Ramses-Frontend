import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {SecondRole} from "../../../features/second-role/models/second-role";
import {EMPTY} from "rxjs";
import {Role} from "../../../features/users/models/role";
import {Option} from "../../../shared/components/common-form/models/option";

@Injectable({
  providedIn: 'root'
})
export class SecondRoleAdminService extends BaseapiService {

  constructor() {
    super();
  }
  private adminUrl = this.baseUrl + "/admin";

  getAllSecondRoles() {
    return this.http.get<SecondRole[]>(`${this.adminUrl}/second-roles`, {
      headers: this.headers
    })
  }

  createSecondRole(secondRole: any) {
    return this.http.post<SecondRole>(`${this.adminUrl}/second-role`, secondRole, {
      headers: this.headers
    });
  }
  getSecondRoleById(id: number | null) {
    if (id) {
      return this.http.get<SecondRole>(`${this.adminUrl}/second-role/${id}`, {
        headers: this.headers
      })
    }
    else {
      return EMPTY;
    }
  }

  updateSecondRoleById(id: number, secondRole: any) {
    return this.http.put<SecondRole>(`${this.adminUrl}/second-role/${id}`, secondRole, {
      headers: this.headers
    })
  }

  deleteSecondRoleById(id: number | undefined) {
    return this.http.delete<SecondRole>(`${this.adminUrl}/second-role/${id}`, {
      headers: this.headers
    });
  }

}
