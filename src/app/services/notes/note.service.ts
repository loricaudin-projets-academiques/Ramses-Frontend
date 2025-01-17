import { Injectable } from '@angular/core';
import {ApiService} from "../api.service";
import {EMPTY, Observable} from "rxjs";
import {Note} from "../../models/note";
import {User} from "../../models/user";

@Injectable({
  providedIn: 'root'
})
export class NoteService extends ApiService{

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
    switch (error.status) {
      case 401:
        return 'Vous n\'êtes pas accés à cette endroit...';
      default:
        return 'Une erreur est survenue lors du chargement des notes.';
    }
  }

}
