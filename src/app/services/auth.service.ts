import {Injectable} from '@angular/core';
import {ApiService} from "./api.service";
import {catchError, map, Observable, throwError} from "rxjs";
import { parseString } from 'xml2js';
import {UserService} from "./user.service";
import {User} from "../models/user";
import {LocalStorageService} from "./local-storage.service";
@Injectable({
  providedIn: 'root'
})
export class AuthService extends ApiService {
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
    private localStorageService: LocalStorageService,
  ) {
    super();
  }
  validateTicket(casUrl: string, ticket: string, service: string): Observable<User> {
    const params = { ticket, service };
    // @ts-ignore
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
        this.userService.getOrCreateUser({
          casId: user,
          name: `${attributes.firstname} ${attributes.name}`,
          email: attributes.email,
          role: attributes.affiliation,
        }).subscribe(user => {
          return user
        })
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

  // @ts-ignore
  login(): Observable<User> | undefined {
    const casId = this.localStorageService.getItem('casId');
    if (casId) {
      this.userService.getUserByCasId(casId);
    } else {
      const currentUrl = new URL(window.location.href);
      const ticket = currentUrl.searchParams.get('ticket');
      if (ticket) {
        currentUrl.searchParams.delete('ticket');
        return this.validateTicket(`${this.casUrl}/serviceValidate`, ticket, currentUrl.toString());
      } else {
        window.location.href = `${this.casUrl}/login?service=${encodeURIComponent(`${window.location}`)}`;
      }
    }

  }
  logout() {
    this.userService.removeUserInSession(this.casUrl);
  }

}
