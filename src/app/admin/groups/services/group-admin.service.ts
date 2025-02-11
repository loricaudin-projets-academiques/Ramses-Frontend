import { Injectable } from '@angular/core';
import {Group} from "../../../features/groups/models/group";
import {EMPTY, Observable} from "rxjs";
import {BaseapiService} from "../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class GroupAdminService extends BaseapiService {

  constructor() {
    super();
  }
  private adminUrl = this.baseUrl + "/admin";

  getGroupById(id: number | null): Observable<Group> {
    if (id) {
      return this.http.get<Group>(`${this.adminUrl}/group/${id}`, {
        headers: this.headers
      });
    } else {
      return EMPTY;
    }
  }

  getAllGroups(): Observable<Group[]> {
    return this.http.get<Group[]>(`${this.adminUrl}/groups`, {
      headers: this.headers
    })
  }

  createGroupe(groupe: any): Observable<Group> {
      return this.http.post<Group>(`${this.adminUrl}/group`, groupe, {
        headers: this.headers
      });
  }

  updateGroupeById(id:number, groupe: any): Observable<Group> {
      return this.http.put<Group>(`${this.adminUrl}/group/${id}`, groupe, {
        headers: this.headers
      });
  }

    deleteGroupeById(id: number | undefined): Observable<Group> {
    return this.http.delete<any>(`${this.adminUrl}/group/${id}`, {
      headers: this.headers
    });
  }
}
