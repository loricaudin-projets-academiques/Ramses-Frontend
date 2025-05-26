import { Injectable, OnInit } from '@angular/core';
import {EMPTY, Observable} from "rxjs";
import {Note} from "../../../features/notes/models/note";
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {FormGroup} from "@angular/forms";
import {Field} from "../../../shared/components/common-form/models/field";
import {Option} from "../../../shared/components/common-form/models/option";
import {OptionsService} from "../../../shared/services/options.service";
import {Role} from "../../../features/users/models/role";
import {GroupService} from "../../../features/groups/services/group.service";
import { RoleService } from 'app/features/users/services/roles.service';

@Injectable({
  providedIn: 'root'
})
//
//
// TODO - FIX LES ROUTES ET LE BACKEND POUR TOUT AVOIR DANS UN CONTROLLER ADMIN
//
//
export class NoteAdminService extends BaseapiService implements OnInit {
  teacherRole: Role | undefined;

  constructor(
    private optionsService: OptionsService,
    private groupService: GroupService,
    private roleService: RoleService
  ) {
    super();
  }
  async ngOnInit() {
    this.teacherRole = await this.roleService.getRoleByName("Professeur").toPromise()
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

  getAllNotes(count = false):Observable<any> {
    return this.http.get<Note[]>(`${this.adminUrl}/notes`, {
      headers: this.headers,
      params: { count }
    })
  }

  getNotesByGroupId(id:number):Observable<any> {
    return this.http.get<Note[]>(`${this.adminUrl}/notes/group/${id}`, {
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

  /**
   * Sends a reminder email for a specific note
   * @param noteId The ID of the note to send a reminder for
   */
  sendNoteReminder(noteId: number): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/notes-reminder/note/${noteId}`, {}, {
      headers: this.headers
    });
  }

  async resetInputs(form: FormGroup, fields: Field[]): Promise<{
    optionsTeachers: Option[],
    groupOptions: Option[],
    optionsSubject: Option[],
  }> {
    const optionsGroup = await this.optionsService.getGroupOptions();
    const optionsTeachers = await this.optionsService.getUserOptions(this.teacherRole)
    const optionsSubject = await this.optionsService.getResourceApogeeOptions();

    fields[6].options = optionsTeachers;
    fields[0].options = optionsGroup;
    fields[1].options = []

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
      optionsSubject: optionsSubject
    }
  }
}
