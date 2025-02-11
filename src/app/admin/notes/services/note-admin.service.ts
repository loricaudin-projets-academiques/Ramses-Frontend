import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {Note} from "../../../features/notes/models/note";
import {BaseapiService} from "../../../shared/services/baseapi.service";
import { CreateNote } from '../../../features/notes/models/createNote';

@Injectable({
  providedIn: 'root'
})
export class NoteAdminService extends BaseapiService {

  constructor() {
    super();
  }
  private adminUrl = this.baseUrl + "/notes"; // TODO - Ajouter des méthodes admin pour notes sur le backend

  getAllNotes():Observable<Note[]> {
    return this.http.get<Note[]>(`${this.adminUrl}/notes`, {
      headers: this.headers
    })
  }

  createNote(note: CreateNote, semestre: string): Observable<Note>  {
      return this.http.post<Note>(`${this.adminUrl}/${semestre}`, note, {
        headers: this.headers
      });
  
    }
}
