import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {EMPTY, Observable} from "rxjs";
import {Note} from "../models/note";

@Injectable({
  providedIn: 'root'
})
export class NoteService extends BaseapiService{

  constructor() {
    super();
  }
  private noteUrl = this.baseUrl + "/notes";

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

}
