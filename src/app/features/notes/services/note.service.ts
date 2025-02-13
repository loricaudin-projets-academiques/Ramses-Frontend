import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {EMPTY, Observable} from "rxjs";
import {Note} from "../models/note";
import { CreateNote } from '../models/createNote';
import {FormGroup} from "@angular/forms";
import {Field} from "../../../shared/components/common-form/models/field";
import {Option} from "../../../shared/components/common-form/models/option";
import {Role} from "../../users/models/role";
import {OptionsService} from "../../../shared/services/options.service";

@Injectable({
  providedIn: 'root'
})
export class NoteService extends BaseapiService{

  constructor(
    private optionsService: OptionsService
  ) {
    super();
  }
  private noteUrl = this.baseUrl + "/notes";
  editNoteDetails(id: number, updatedNote: Partial<Note>): Observable<Note>  {
    if (!id) {
      throw new Error('Invalid Note ID');
    }

    const url = `${this.noteUrl}/${id}`;
    return this.http.put<Note>(url, updatedNote, {
      headers: this.headers,
    });
  }


  getNotesOfTeacher(id: number | null): Observable<Note[]> {
    if (id) {
      return this.http.get<Note[]>(`${this.noteUrl}/teacher/${id}`, {
        headers: this.headers
      })
    } else {
      return this.http.get<Note[]>(`${this.noteUrl}/teacher`, {
        headers: this.headers
      })
    }
  }
  getNoteDetails(id: number | null): Observable<Note> {
    if (id) {
      return this.http.get<Note>(`${this.noteUrl}/${id}/details`, {
        headers: this.headers
      })
    } else {
      return EMPTY;
    }
  }

  createNote(note: CreateNote): Observable<Note>  {

    return this.http.post<Note>(this.noteUrl, note, {
      headers: this.headers
    });

  }

  async resetInputs(form: FormGroup, fields: Field[]): Promise<{
    groupOptions: Option[],
  }> {
    const optionsGroup = await this.optionsService.getGroupOptions();

    fields[5].options = optionsGroup;

    for (const field of fields) {
      const input = document.getElementById(field.name) as HTMLInputElement;
      if (input) {
        input.value = field.default
        input.defaultValue = field.default;
        form.value[field.name] = field.default;
      }
    }

    return {
      groupOptions: optionsGroup,
    }
  }

}
