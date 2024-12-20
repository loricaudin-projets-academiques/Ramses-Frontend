import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class NotesService extends ApiService {

  constructor() {
    super();
  }

  private noteUrl = this.baseUrl + '/notes';

  getNotes(): Observable<any> {
    return this.http.get(this.noteUrl, {
      headers: this.headers
    });
  }
  getNoteById(id: number): Observable<any> {
    return this.http.get(`${this.noteUrl}/${id}/details`,{
        headers: this.headers
    });
  }

  getNotesOfTeacher(teacherId: number): Observable<any> {
    return this.http.get(`${this.noteUrl}/teacher/${teacherId}`,{
      headers: this.headers
    });
  }

  getMyNotes(): Observable<any> {
    return this.http.get(`${this.noteUrl}/teacher`,{
      headers: this.headers
    });
  }

  createNote(note: any): Observable<any> {
    return this.http.post(this.noteUrl, note, {
      headers: this.headers
    });
  }

  deleteNoteById(id: number): Observable<any> {
    return this.http.delete(`${this.noteUrl}/${id}`,{
      headers: this.headers
    });
  }
}
