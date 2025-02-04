import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {EMPTY, Observable} from "rxjs";
import {Note} from "../models/note";
import { CreateNote } from '../models/createNote';

@Injectable({
  providedIn: 'root'
})
export class NoteService extends BaseapiService{

  constructor() {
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

  getErrorMessage(error: any): string {
    if (error.error && error.error.message) {
      return error.error.message;
    }
    switch (error.status) {
      case 401:
        return 'Vous n\'êtes pas accés à cette endroit...';
      default:
        return 'Une erreur est survenue lors du chargement des notes.';
    }
  }


  getAllNotesAdmin():Observable<Note[]> {
    return this.http.get<Note[]>(`${this.noteUrl}/admin`, {
      headers: this.headers
    })
  }

  createNote(note: CreateNote, semestre: string): Observable<Note>  {
    console.log(note);

    return this.http.post<Note>(this.noteUrl + '/' +semestre, note, {
      headers: this.headers
    });

  }

}
