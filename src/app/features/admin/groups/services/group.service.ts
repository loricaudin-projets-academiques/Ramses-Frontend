import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../../shared/services/baseapi.service";
import {Group} from "../models/group";
import {EMPTY, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class GroupService extends BaseapiService {

  constructor() {
    super();
  }
  private groupeUrl = this.baseUrl + "/groupe";

  getGroupById(id: number | null): Observable<Group> {
    if (id) {
      return this.http.get<Group>(`${this.groupeUrl}/${id}/details`, {
        headers: this.headers
      });
    } else {
      return EMPTY;
    }
  }

  getAllGroups(): Observable<Group[]> {
    return this.http.get<Group[]>(`${this.groupeUrl}/all`, {
      headers: this.headers
    })
  }

  createGroupe(groupe: Group): Observable<Group> {
      return this.http.post<Group>(`${this.groupeUrl}`, groupe, {
        headers: this.headers
      });
  }

  updateGroupeById(id:number, groupe: Group): Observable<Group> {
      return this.http.put<Group>(`${this.groupeUrl}/${id}`, groupe, {
        headers: this.headers
      });
  }

  deleteGroupeById(id: number): Observable<Group> {
    return this.http.delete<any>(`${this.groupeUrl}/${id}`, {
      headers: this.headers
    });
  }
}
