import { Injectable } from '@angular/core';
import {Group} from "../../../features/groups/models/group";
import {EMPTY, Observable} from "rxjs";
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {FormGroup} from "@angular/forms";
import {Field} from "../../../shared/components/common-form/models/field";
import {Option} from "../../../shared/components/common-form/models/option";
import {Role} from "../../../features/users/models/role";
import {AdminService} from "../../admin.service";
import {OptionsService} from "../../../shared/services/options.service";

@Injectable({
  providedIn: 'root'
})
export class GroupAdminService extends BaseapiService {

  constructor(
    private optionsService: OptionsService,
  ) {
    super();
  }
  private adminUrl = this.baseUrl + "/admin";

  getGroupById(id: number | null): Observable<Group> {
    if (id) {
      return this.http.get<Group>(`${this.adminUrl}/group/${id}`, {
        headers: this.headers
      });
    } else {
      return EMPTY;
    }
  }

  getAllGroups(): Observable<Group[]> {
    return this.http.get<Group[]>(`${this.adminUrl}/groups`, {
      headers: this.headers
    })
  }

  createGroupe(groupe: any): Observable<Group> {
      return this.http.post<Group>(`${this.adminUrl}/group`, groupe, {
        headers: this.headers
      });
  }

  updateGroupeById(id:number, groupe: any): Observable<Group> {
      return this.http.put<Group>(`${this.adminUrl}/group/${id}`, groupe, {
        headers: this.headers
      });
  }

  deleteGroupeById(id: number | undefined): Observable<Group> {
    return this.http.delete<any>(`${this.adminUrl}/group/${id}`, {
      headers: this.headers
    });
  }
  async resetInputs(form: FormGroup, fields: Field[]): Promise<{
    optionsSemester: Option[]
  }> {
    const optionsSemester = this.optionsService.getSemesterOptions();
    fields[1].options = optionsSemester

    for (const field of fields) {
      const input = document.getElementById(field.name) as HTMLInputElement;
      if (input) {
        input.value = field.default
        input.defaultValue = field.default;
        form.value[field.name] = field.default;
      }
    }

    return {
      optionsSemester: optionsSemester,
    }
  }
}
