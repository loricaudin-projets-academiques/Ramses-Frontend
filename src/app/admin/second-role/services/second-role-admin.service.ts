import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {SecondRole} from "../../../features/second-role/models/second-role";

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

  deleteSecondRoleById(id: number) {
    return this.http.delete<SecondRole>(`${this.adminUrl}/second-role/${id}`, {
      headers: this.headers
    });
  }

}
