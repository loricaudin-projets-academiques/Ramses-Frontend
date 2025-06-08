import { Injectable } from '@angular/core';
import { User } from '../../../features/users/models/user';
import { EMPTY, firstValueFrom, Observable } from 'rxjs';
import { BaseapiService } from '../../../shared/services/baseapi.service';
import { FormGroup } from '@angular/forms';
import { Field } from '../../../shared/components/common-form/models/field';
import { Option } from '../../../shared/components/common-form/models/option';
import { OptionsService } from '../../../shared/services/options.service';
import { RoleService } from 'app/features/users/services/roles.service';

@Injectable({
  providedIn: 'root',
})
export class UserAdminService extends BaseapiService {
  constructor(
    private optionsService: OptionsService,
    private roleService: RoleService
  ) {
    super();
  }
  private adminUrl = this.baseUrl + '/admin';

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.adminUrl}/users`, {
      headers: this.headers,
    });
  }
  getUserById(id: string | null): Observable<User> {
    if (id) {
      return this.http.get<User>(`${this.adminUrl}/user/${id}`, {
        headers: this.headers,
      });
    } else {
      return EMPTY;
    }
  }

  createUser(user: any): Observable<User> {
    return this.http.post<User>(`${this.adminUrl}/user`, user, {
      headers: this.headers,
    });
  }
  deleteUserById(id: string): Observable<User> {
    return this.http.delete<User>(`${this.adminUrl}/user/${id}`, {});
  }

  updateUserById(id: string, user: any): Observable<User> {
    return this.http.put<User>(`${this.adminUrl}/user/${id}`, user, {
      headers: this.headers,
    });
  }

  createUsersCsv(data: any): Observable<User[]> {
    return this.http.post<User[]>(`${this.adminUrl}/users/csv`, data, {
      headers: this.headers,
    });
  }

  onInputChange(form: FormGroup, input: HTMLInputElement, fields: Field[]) {
    switch (input.id) {
      case 'user-role':
        if (input.value.toLowerCase() == 'Elève') {
          fields[6].hide = false;
        } else {
          fields[6].hide = true;
          const inputGroup = document.getElementById(
            'user-groupId'
          ) as HTMLInputElement;
          inputGroup.value = '';
          inputGroup.defaultValue = '';
          form.value['user-groupId'] = '';
        }
        break;
      default:
        break;
    }
  }

  async resetInputs(
    form: FormGroup,
    fields: Field[]
  ): Promise<{
    roleOptions: Option[];
    groupOptions: Option[];
  }> {
    const groupOptions = await this.optionsService.getGroupOptions();
    const roleOptions = await this.optionsService.getRoleOptions();
    fields[4].options = roleOptions;
    firstValueFrom(this.roleService.getRoleByName('Elève')).then((res) => {
      fields[6].hide = res != fields[4].default;
    });
    fields[6].options = groupOptions;

    for (const field of fields) {
      const input = document.getElementById(field.name) as HTMLInputElement;
      if (input) {
        input.value = field.default;
        input.defaultValue = field.default;
        form.value[field.name] = field.default;
      }
    }
    return {
      roleOptions: roleOptions,
      groupOptions: groupOptions,
    };
  }
}
