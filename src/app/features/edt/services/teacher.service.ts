import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {BaseapiService} from "../../../shared/services/baseapi.service";
import { User } from 'app/features/users/models/user';
import { Role } from 'app/features/users/models/role';

@Injectable({
  providedIn: 'root',
})
export class TeacherService extends BaseapiService {

  constructor() {
    super();
    this.baseUrl = this.baseUrl + '/user';
  }

  getAllTeachers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/TEACHER`);
  }

  getAllTeacherSchedules() {
    return this.http.get<User[]>(`${this.baseUrl}/TEACHER`);
  }
}
