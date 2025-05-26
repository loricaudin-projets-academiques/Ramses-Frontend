import { Injectable } from '@angular/core';
import { UserService } from './user.service';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Access } from '../models/access.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccessService extends BaseapiService {

  private apiUrl = 'http://localhost:3000/access';

  constructor(private userService: UserService) {
    super();
  }

  getAllAccess(): Observable<Access[]> {
    return this.http.get<Access[]>(`${this.apiUrl}/`, {
      headers: this.headers,
    });
  }

  getAllAccessByRoleId(roleId: number): Observable<Access[]> {
    return this.http.get<Access[]>(`${this.apiUrl}/role/${roleId}`, {
      headers: this.headers,
    });
  }

  getAllAccessByUserId(userId: string): Observable<Access[]> {
    return this.http.get<Access[]>(`${this.apiUrl}/user/${userId}`, {
      headers: this.headers,
    });
  }

  getAccessByName(name: string): Observable<Access> {
    return this.http.get<Access>(`${this.apiUrl}/name/${name}`, {
      headers: this.headers,
    });;
  }

  getAccessById(id: number): Observable<Access> {
    return this.http.get<Access>(`${this.apiUrl}/id/${id}`, {
      headers: this.headers,
    });;
  }

  addRoleAtAccess(roleId: number, accessId: number) {
    this.http.put(`${this.apiUrl}/${accessId}/add/relation/role/${roleId}`, {
      headers: this.headers
    });
  }

  deleteRoleAtAccess(roleId: number, accessId: number) {
    this.http.put(`${this.apiUrl}/${accessId}/delete/relation/role/${roleId}`, {
      headers: this.headers
    });
  }

  checkPermission(userId: string, accessName: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/checkPermission/${userId}/${accessName}`, {
      headers: this.headers,
    });
  }
}
