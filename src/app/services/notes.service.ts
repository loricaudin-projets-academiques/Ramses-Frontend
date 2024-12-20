import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class NotesService extends ApiService {

  constructor(private httpClient: HttpClient) {
    super(httpClient);
  }

  private noteUrl = this.baseUrl + '/notes';

  getNotes(): Observable<any> {
    return this.httpClient.get(this.noteUrl);
  }

  getNoteById(id: number): Observable<any> {
    return this.httpClient.get(`${this.noteUrl}/${id}/details`);
  }

  getNotesOfTeacher(teacherId: number): Observable<any> {
    return this.httpClient.get(`${this.noteUrl}/teacher/${teacherId}`);
  }

  getMyNotes(): Observable<any> {
    return this.httpClient.get(`${this.noteUrl}/teacher`);
  }

  createNote(note: any): Observable<any> {
    return this.httpClient.post(this.noteUrl, note);
  }

  deleteNoteById(id: number): Observable<any> {
    return this.httpClient.delete(`${this.noteUrl}/${id}`);
  }
}
