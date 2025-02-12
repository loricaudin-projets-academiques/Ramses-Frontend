import { Injectable } from '@angular/core';
import {User} from "../../../features/users/models/user";
import {EMPTY, Observable} from "rxjs";
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {Role} from "../../../features/users/models/role";
import {Form, FormGroup} from "@angular/forms";
import {Field} from "../../../shared/components/common-form/models/field";
import {Option} from "../../../shared/components/common-form/models/option";
import {AdminService} from "../../admin.service";
import {OptionsService} from "../../../shared/services/options.service";

@Injectable({
  providedIn: 'root'
})
export class UserAdminService extends BaseapiService {

  constructor(
    private optionsService: OptionsService,
  ) {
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

  createUsersCsv(data:any): Observable<User[]> {
    return this.http.post<User[]>(`${this.adminUrl}/users/csv`, data, {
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

  async resetInputs(form: FormGroup, fields: Field[]):Promise<{
    roleOptions: Option[];
    secondRoleOptions: Option[];
    groupOptions: Option[];
  }> {
    const secondRoleOptions = await this.optionsService.getSecondRoleOptions();
    const groupOptions = await this.optionsService.getGroupOptions();
    const roleOptions = this.optionsService.getRoleOptions();
    fields[4].options = roleOptions;
    fields[5].options = secondRoleOptions.filter(value => value.name.toLowerCase().includes(fields[4].default.toLowerCase()))
    fields[6].hide = fields[4].default != Role.STUDENT;
    fields[6].options = groupOptions;

    const inputCasId = document.getElementById('user-casId') as HTMLInputElement;
    const inputLastName = document.getElementById('user-lastName') as HTMLInputElement;
    const inputFirstName = document.getElementById('user-firstName') as HTMLInputElement;
    const inputEmail = document.getElementById('user-email') as HTMLInputElement;
    const inputRole = document.getElementById('user-role') as HTMLInputElement;
    const inputSecondRole = document.getElementById('user-secondRoleId') as HTMLInputElement;
    const inputGroupId = document.getElementById('user-groupId') as HTMLInputElement;

    const inputDateBorn = document.getElementById('user-dateBorn') as HTMLInputElement;
    const inputRecourceCode = document.getElementById('user-recourceCode') as HTMLInputElement;

    inputCasId.value = fields[0].default
    inputCasId.defaultValue = fields[0].default;
    form.value['user-casId'] = fields[0].default;
    inputLastName.value = fields[1].default;
    inputLastName.defaultValue = fields[1].default;
    form.value['user-lastName'] = fields[1].default;
    inputFirstName.value = fields[2].default;
    inputFirstName.defaultValue = fields[2].default;
    form.value['user-firstName'] = fields[2].default;
    inputEmail.value = fields[3].default;
    inputEmail.defaultValue = fields[3].default;
    form.value['user-email'] = fields[3].default;
    inputRole.value = fields[4].default;
    inputRole.defaultValue = fields[4].default;
    form.value['user-role'] = fields[4].default;
    inputSecondRole.value = fields[5].default;
    inputSecondRole.defaultValue = fields[5].default;
    form.value['user-secondRoleId'] = fields[5].default;
    inputGroupId.value = fields[6].default
    inputGroupId.defaultValue = fields[6].default;
    form.value['user-groupId'] = fields[6].default;
    inputDateBorn.value = fields[7].default;
    inputDateBorn.defaultValue = fields[7].default;
    form.value['user-dateBorn'] = fields[7].default;
    inputRecourceCode.value = fields[8].default
    inputRecourceCode.defaultValue = fields[8].default;
    form.value['user-recourceCode'] = fields[8].default;
    return {
      roleOptions: roleOptions,
      secondRoleOptions: secondRoleOptions,
      groupOptions: groupOptions,
    }
  }


}
