import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {SecondRole} from "../../../features/second-role/models/second-role";
import {EMPTY} from "rxjs";
import {Role} from "../../../features/users/models/role";
import {Option} from "../../../shared/components/common-form/models/option";
import {FormGroup} from "@angular/forms";
import {Field} from "../../../shared/components/common-form/models/field";
import {OptionsService} from "../../../shared/services/options.service";

@Injectable({
  providedIn: 'root'
})
export class SecondRoleAdminService extends BaseapiService {

  constructor(
    private optionsService: OptionsService,

  ) {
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

  async resetInputs(form: FormGroup, fields: Field[]): Promise<{
    optionsRole: Option[]
  }> {
    const optionsRole = this.optionsService.getRoleOptions();
    fields[1].options = optionsRole

    for (const field of fields) {
      const input = document.getElementById(field.name) as HTMLInputElement;
      if (input) {
        input.value = field.default
        input.defaultValue = field.default;
        form.value[field.name] = field.default;
      }
    }
    return {
      optionsRole: optionsRole,
    }
  }

}
