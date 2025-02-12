import {Injectable} from '@angular/core';
import {BaseapiService} from "../../shared/services/baseapi.service";
import {catchError, EMPTY, map, Observable, of, switchMap, tap, throwError} from "rxjs";
import { parseString } from 'xml2js';
import {UserService} from "../../features/users/services/user.service";
import {User} from "../../features/users/models/user";
import {Router} from "@angular/router";
@Injectable({
  providedIn: 'root'
})
export class AuthService extends BaseapiService {
  private casUrl = "/cas"
  private xmlOptions = {
    trim: true,
    normalize: true,
    explicitArray: false,
    tagNameProcessors: [(name: string) => name.toLowerCase().replace('cas:','')],
    stripPrefix: true,
  };
  constructor(
    private userService: UserService,
    private router: Router
  ) {
    super();
  }
  validateTicket(casUrl: string, ticket: any, service: string): Observable<any> {
    const params = { ticket, service };
    return this.http.get(casUrl, { params, responseType: 'text' }).pipe(
      map((data) => this.parseXml(data)),
      map((parsedData) => {
        const success = parsedData.serviceresponse.authenticationsuccess;
        if (!success) {
          if (parsedData.serviceresponse.authenticationfailure.$.code === 'INVALID_TICKET') {
            window.location.href = `${this.casUrl}/login?service=${service}`
          }
          throw new Error(`CAS Authentication Failed | ${parsedData.serviceresponse.authenticationfailure['_']}`);
        }
        const { user, attributes } = success;
        return {user, attributes};
      }),
      catchError((error) => {
        console.error('Error validating CAS ticket:', error);
        return throwError(() => new Error('Error validating CAS ticket'));
      })
    );
  }
  private parseXml(data: string): any {
    let parsedResult: any;
    parseString(data, this.xmlOptions, (err, result) => {
      if (err) {
        throw new Error('Error parsing XML');
      }
      parsedResult = result;
    });
    return parsedResult;
  }

  login(): Observable<User | null> {
    return this.userService.getUserBySession().pipe(
      switchMap(user => {
        if (!user) {
          const login = this.checkTicket();
          if (login) {
            return login.pipe(
              tap(loggedInUser => this.userService.setCurrentUser(loggedInUser)),
              map(loggedInUser => loggedInUser),
              catchError(() => {
                this.userService.setCurrentUser(null);
                return of(null);
              })
            );
          } else {
            this.userService.setCurrentUser(null);
            return of(null);
          }
        } else {
          this.userService.setCurrentUser(user);
          return of(user);
        }
      }),
      catchError(() => {
        this.userService.setCurrentUser(null);
        return of(null);
      })
    );
  }


  checkTicket(): Observable<User> {
    const currentUrl = new URL(window.location.href);
    const ticket = currentUrl.searchParams.get('ticket');
    if (ticket) {
      currentUrl.searchParams.delete('ticket');
      return this.validateTicket(`${this.casUrl}/serviceValidate`, ticket, currentUrl.toString()).pipe(
        switchMap(data => {
          const { user, attributes } = data;
          return this.userService.getOrCreateUser({
            casId: user,
            lastName: attributes.name,
            firstName: attributes.firstname,
            email: attributes.email,
            role: attributes.affiliation,
          });
        })
      );
    } else {
      window.location.href = `${this.casUrl}/login?service=${encodeURIComponent(currentUrl.toString())}`;
      return EMPTY;
    }
  }

  logout() {
    this.userService.removeUserInSession(this.casUrl);
  }

  getNotConnectedUser(error:any) {
    if (error && error.error && error.error.code && error.error.code === "USER_NOT_LOGGED_IN") {
      return this.login()
    }
    return EMPTY;
  }

  getErrorMessage(error: any): string {
    if (error.error && error.error.message) {
      return error.error.message;
    }
    switch (error.status) {
      case 401:
        return 'Vous n\'êtes pas accés à cette endroit...';
      default:
        return 'Une erreur est survenue lors du chargement des notes.';
    }
  }

}
