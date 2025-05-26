import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseapiService } from '@shared/services/baseapi.service';
import { UserService } from './user.service';
import { Role } from '../models/role';

@Injectable({
  providedIn: 'root'
})
export class RolesService extends BaseapiService{
  private apiUrl = 'http://localhost:3000/role';

  constructor(private userService: UserService) {
    super();
  }

  getAllRoles(): Observable<Role[]>{
    return this.http.get<Role[]>(`${this.apiUrl}/`, {
      headers: this.headers,
    });
  }

  getAllRolesByUserId(userId: string): Observable<Role[]>{
    return this.http.get<Role[]>(`${this.apiUrl}/user/${userId}`, {
      headers:this.headers
    });
  }

  getRoleById(id: number): Observable<Role> {
    return this.http.get<Role>(`${this.apiUrl}/id/${id}`, {
      headers: this.headers,
    });
  }

  getRoleByName(name: string):Observable<Role> {
    return this.http.get<Role>(`${this.apiUrl}/name/${name}`, {
      headers: this.headers,
    });
  }

  createRole(name: string) {
    this.http.post(`${this.apiUrl}/add/${name}`, {
      headers: this.headers,
    });
  }

  updateRole(id: number, name: string) {
    this.http.put(`${this.apiUrl}/${id}/update/${name}`, {
      headers: this.headers,
    });
  }

  deleteRole(id: number) {
    this.http.delete(`${this.apiUrl}/${id}/delete`, {
      headers: this.headers,
    });
  }

  addAccessAtRole(accessId: number, roleId: number ) {
    this.http.put(`${this.apiUrl}/${roleId}/add/relation/access/${accessId}`, {
      headers: this.headers,
    })
  }

  deleteAccessAtRole(accessId: number, roleId: number) {
    this.http.put(`${this.apiUrl}/${roleId}/delete/relation/access/${accessId}`, {
      headers: this.headers,
    })
  }

  addUserAtRole(userId: string, roleId: number ) {
    this.http.put(`${this.apiUrl}/${roleId}/add/relation/user/${userId}`, {
      headers: this.headers,
    })
  }

  deleteUserAtRole(userId: string, roleId: number ) {
    this.http.put(`${this.apiUrl}/${roleId}/delete/relation/user/${userId}`, {
      headers: this.headers,
    })
  }
}
