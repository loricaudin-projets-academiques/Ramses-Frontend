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
    const inputName = document.getElementById('group-name') as HTMLInputElement;
    const inputSemester = document.getElementById('group-semester') as HTMLInputElement;
    const inputResourceCode = document.getElementById('group-resourceCode') as HTMLInputElement;

    inputName.value = fields[0].default
    inputName.defaultValue = fields[0].default;
    form.value['group-name'] = fields[0].default;
    inputSemester.value = fields[1].default;
    inputSemester.defaultValue = fields[1].default;
    form.value['group-semester'] = fields[1].default;
    inputResourceCode.value = fields[2].default;
    inputResourceCode.defaultValue = fields[2].default;
    form.value['group-resourceCode'] = fields[2].default;

    return {
      optionsSemester: optionsSemester,
    }
  }
}
