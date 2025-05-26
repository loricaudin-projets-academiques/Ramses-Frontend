import { Injectable } from '@angular/core';
import {Option} from "../components/common-form/models/option";
import {Role} from "../../features/users/models/role";
import {Semester} from "../../features/groups/models/semester";
import {BaseapiService} from "./baseapi.service";
import {Group} from "../../features/groups/models/group";
import {SecondRole} from "../../features/second-role/models/second-role";
import {User} from "../../features/users/models/user";
import {ResourceApogee} from "../../features/groups/models/resourceApogee";

@Injectable({
  providedIn: 'root'
})
export class OptionsService extends BaseapiService {

  constructor(
  ) {
    super();
  }

  getRoleOptions(): Promise<Option[]> {
    return this.http.get<Group[]>(`${this.baseUrl}/role`, {
      headers: this.headers
    }).toPromise().then(roles => {
      // @ts-ignore
      return roles.map(role => ({
        id: role.id,
        name: role.name,
      }));
    });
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
        name: `${group.name} (${group.semester.toLowerCase()})`,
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
      params: { role: (role ? role.name : "") }
    }).toPromise().then(users => {
      // @ts-ignore
      return users.map(user => ({
        id: user.id,
        name: `${user.firstName} ${user.lastName} (${user.casId}).`,
      }));
    });
  }

  async getResourceApogeeOptions(): Promise<Option[]> {
      return this.http.get<ResourceApogee[]>(`${this.baseUrl}/admin/resource-apogees`, {
        headers: this.headers
      }).toPromise().then(data => {
        // @ts-ignore
        return data.map(src => ({
          id: src.id,
          name: `${src.label} (${src.codeApogee}).`,
        }));
      });
  }
}
