import { Injectable } from '@angular/core';
<<<<<<< HEAD
import { BehaviorSubject, catchError, map, Observable, of, switchMap, tap } from 'rxjs';
=======
import { BehaviorSubject, catchError, first, firstValueFrom, map, Observable, of, switchMap, tap, throwError } from 'rxjs';
>>>>>>> develop
import { AuthService } from '../../../core/services/auth.service';
import { BaseapiService } from '../../../shared/services/baseapi.service';
import { User } from '../models/user';
import { Role } from '../models/role';
import { RoleService } from './roles.service';

@Injectable({
  providedIn: 'root',
})
export class UserService extends BaseapiService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();
  constructor(
    private readonly roleService: RoleService,
  ) {
    super();
  }
  private userUrl = this.baseUrl + '/user';
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  setCurrentUser(user: User | null) {
    this.currentUserSubject.next(user);
  }
  getUserBySession(): Observable<User> {
    return this.http.get<User>(`${this.userUrl}/session`, {
      headers: this.headers,
    });
  }

  removeUserInSession(casUrl: string): void {
    this.http
      .delete(`${this.userUrl}/session_remove`, {
        headers: this.headers,
      })
      .subscribe((res) => {
        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.delete('ticket');
        window.location.href = `${casUrl}/logout?service=${encodeURIComponent(
          `${currentUrl}`
        )}`;
      });
  }

  getConnectedUser(user: {casId: string}): Observable<User> {
    return this.http.post<User>(`${this.userUrl}/get-connected-user`, user, {
      headers: this.headers
    });
  }

  updateUserProfileDescription(
    id: string,
    description: string
  ): Observable<User> {
    return this.http.put<User>(`${this.userUrl}/${id}`, {
      profileDescription: description,
    });
  }

  getUsersByRole(roleName: string): Observable<User[]> {
    return this.roleService.getRoleByName(roleName).pipe(
      switchMap(res => this.http.get<User[]>(`${this.userUrl}/role/${res.id}`)),
      catchError(err => {
        // Gère l'erreur et retourne un observable vide
        console.error(err);
        return of([]);
      })
    );
  }

}

