import {Injectable} from '@angular/core';
import {ApiService} from "./api.service";
import {catchError, EMPTY, map, Observable, switchMap, throwError} from "rxjs";
import { parseString } from 'xml2js';
import {UserService} from "./user.service";
import {User} from "../models/user";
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

  login(): Observable<User> {
    const currentUrl = new URL(window.location.href);
    const ticket = currentUrl.searchParams.get('ticket');

    if (ticket) {
      currentUrl.searchParams.delete('ticket');
      return this.validateTicket(`${this.casUrl}/serviceValidate`, ticket, currentUrl.toString()).pipe(
        switchMap(data => {
          const { user, attributes } = data;
          return this.userService.getOrCreateUser({
            casId: user,
            name: `${attributes.firstname} ${attributes.name}`,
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

}
