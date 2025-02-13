import { Injectable } from '@angular/core';
import {EMPTY, Observable} from "rxjs";
import {Note} from "../../../features/notes/models/note";
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {User} from "../../../features/users/models/user";
import {FormGroup} from "@angular/forms";
import {Field} from "../../../shared/components/common-form/models/field";
import {Option} from "../../../shared/components/common-form/models/option";
import {OptionsService} from "../../../shared/services/options.service";
import {Role} from "../../../features/users/models/role";
import {Group} from "../../../features/groups/models/group";
import { CreateNote } from '../../../features/notes/models/createNote';

@Injectable({
  providedIn: 'root'
})
//
//
// TODO - FIX LES ROUTES ET LE BACKEND POUR TOUT AVOIR DANS UN CONTROLLER ADMIN
//
//
export class NoteAdminService extends BaseapiService {

  constructor(
    private optionsService: OptionsService,
  ) {
    super();
  }
  private adminUrl = this.baseUrl + "/admin";

  createNote(note:any) {
    return this.http.post<Note>(`${this.adminUrl}/note`, note, {
      headers: this.headers
    })
  }

  updateNoteById(id:number, note: any) {
    return this.http.put<Note>(`${this.adminUrl}/note/${id}`, note, {
      headers: this.headers
    });
  }

  getAllNotes():Observable<Note[]> {
    return this.http.get<Note[]>(`${this.adminUrl}/notes`, {
      headers: this.headers
    })
  }

  getNoteById(id: number | null){
    if (id) {
      return this.http.get<Note>(`${this.adminUrl}/note/${id}`, {
        headers: this.headers
      });
    } else {
      return EMPTY;
    }
  }

  deleteNoteById(id: number | undefined): Observable<Note> {
    return this.http.delete<Note>(`${this.adminUrl}/note/${id}`, {
      headers: this.headers
    });
  }
  async resetInputs(form: FormGroup, fields: Field[]): Promise<{
    optionsTeachers: Option[],
    groupOptions: Option[],
  }> {
    const optionsGroup = await this.optionsService.getGroupOptions();
    const optionsTeachers = await this.optionsService.getUserOptions(Role.TEACHER)

    fields[5].options = optionsTeachers;
    fields[6].options = optionsGroup;

    for (const field of fields) {
      const input = document.getElementById(field.name) as HTMLInputElement;
      if (input) {
        input.value = field.default
        input.defaultValue = field.default;
        form.value[field.name] = field.default;
      }
    }

    return {
      optionsTeachers: optionsTeachers,
      groupOptions: optionsGroup,
    }
  }
}
