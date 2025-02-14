import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import {EMPTY, Observable} from "rxjs";
import {Group} from "../models/group";

@Injectable({
  providedIn: 'root'
})
export class GroupService extends BaseapiService {

  constructor() {
    super();
  }

  getGroupById(id: number | null): Observable<Group> {
    if (id) {
      return this.http.get<Group>(`${this.baseUrl}/groupe/${id}/details`, {
        headers: this.headers
      });
    } else {
      return EMPTY;
    }
  }
}
