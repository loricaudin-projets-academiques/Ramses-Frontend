import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {Note} from "../../../features/notes/models/note";
import {BaseapiService} from "../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class NoteAdminService extends BaseapiService {

  constructor() {
    super();
  }
  private adminUrl = this.baseUrl + "/admin";

  getAllNotes():Observable<Note[]> {
    return this.http.get<Note[]>(`${this.adminUrl}/notes`, {
      headers: this.headers
    })
  }
}
