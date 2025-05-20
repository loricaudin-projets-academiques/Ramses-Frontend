import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { User } from '../models/user';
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

  getAllRoles(): Observable<string>{
    return this.http.get<string>(`${this.apiUrl}`);
  }

  getAllRolesByUserId(userId: string){
    // TODO retourne une liste de tout les role d'un user
    return null;
  }

  getAllAccesByRoleId(roleId: number){
    // TODO retourne une liste de tout les Access associé à un role
    return null;
  }

  getAllAccessByUserId(userId: string){
    // TODO retourne une liste de tout les Access associé à un utilisateur
    return null;
  }

  getRoleByName(name: string) {
    
  }

  async hasRole(roleName: string): Promise<boolean> {
      /* const user: User | null = this.userService.getCurrentUser();
      if (user != null) {
        const roleList = await firstValueFrom(this.http.get<Role[]>(`${this.apiUrl}/`))
        for(let r of roleList) {
          if (r === roleList) {
            return true;
          }
        }
      } 
      return false; */
      return true;
    }
}
