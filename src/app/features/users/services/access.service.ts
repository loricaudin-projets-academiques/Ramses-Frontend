import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserService } from './user.service';
import { User } from '../models/user';
import { firstValueFrom } from 'rxjs';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Access } from '../models/access';

@Injectable({
  providedIn: 'root'
})
export class AccessService extends BaseapiService {

  private apiUrl = 'http://localhost:3000/access';

  constructor(private userService: UserService) {
    super();
  }

  async isAccessed(accessName: string): Promise<boolean> {
    const user: User | null = this.userService.getCurrentUser();
    if (user != null) {
      const accessList = await firstValueFrom(this.http.get<Access[]>(`${this.apiUrl}/id/${user.id}`))
      for(let a of accessList) {
        if (a.name === accessName) {
          return true;
        }
      }
    } 
    return false;
  }
}
