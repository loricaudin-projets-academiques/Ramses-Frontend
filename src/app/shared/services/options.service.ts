import { Injectable } from '@angular/core';
import {Option} from "../components/common-form/models/option";
import {Role} from "../../features/users/models/role";
import {Semester} from "../../features/groups/models/semester";
import {BaseapiService} from "./baseapi.service";
import {Group} from "../../features/groups/models/group";
import {SecondRole} from "../../features/second-role/models/second-role";
import {User} from "../../features/users/models/user";

@Injectable({
  providedIn: 'root'
})
export class OptionsService extends BaseapiService {

  constructor(
  ) {
    super();
  }

  getRoleOptions() {
    const optionsRole: Option[] = []
    for (const role of Object.values(Role)) {
      optionsRole.push({
        id: role,
        name: role,
      })
    }
    return optionsRole
  }

  getSemesterOptions() {
    const optionsSemester: Option[] = []
    for (const semester of Object.values(Semester)) {
      optionsSemester.push({
        id: semester,
        name: semester,
      })
    }
    return optionsSemester
  }

  async getGroupOptions(): Promise<Option[]> {
    return this.http.get<Group[]>(`${this.baseUrl}/admin/groups`, {
      headers: this.headers
    }).toPromise().then(groups => {
      // @ts-ignore
      return groups.map(group => ({
        id: group.id,
        name: group.name,
      }));
    });
  }
  async getSecondRoleOptions(): Promise<Option[]> {
    return this.http.get<SecondRole[]>(`${this.baseUrl}/admin/second-roles`, {
      headers: this.headers
    }).toPromise().then(secondRoles => {
      // @ts-ignore
      return secondRoles.map(secondRole => ({
        id: secondRole.id,
        name: secondRole.name + " (" + secondRole.mainRole + ")",
      }));
    });
  }

  async getUserOptions(role?: Role): Promise<Option[]> {
    return this.http.get<User[]>(`${this.baseUrl}/admin/users`, {
      headers: this.headers,
      params: { role: (role ? role : '') }
    }).toPromise().then(users => {
      // @ts-ignore
      return users.map(user => ({
        id: user.id,
        name: `${user.firstName} ${user.lastName} (${user.casId}).`,
      }));
    });
  }
}
