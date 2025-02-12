import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {Note} from "../../../features/notes/models/note";
import {BaseapiService} from "../../../shared/services/baseapi.service";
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

  constructor() {
    super();
  }
  private adminUrl = this.baseUrl + "/notes"; // TODO - Ajouter des méthodes admin pour notes sur le backend

  getAllNotes():Observable<Note[]> {
    return this.http.get<Note[]>(`/api/admin/notes`, {
      headers: this.headers
    })
  }

  getNoteById(id: number): Observable<Note> {
    return this.http.get<Note>(`/api/notes/${id}/details`, {
      headers: this.headers
    })
  }

  createNote(note: CreateNote, semestre: string): Observable<Note>  {
      return this.http.post<Note>(`api/notes/${semestre}`, note, {
        headers: this.headers
      });

  }

  updateNoteById(id: number, note: any): Observable<Note> {
    
    return this.http.put<Note>(`api/notes/${id}`, note, {
      headers: this.headers
    })
  }


  deleteNoteById(id: number): Observable<Note> {
    return this.http.delete<Note>(`api/notes/${id}`, {
      headers: this.headers
    })
  }
}
