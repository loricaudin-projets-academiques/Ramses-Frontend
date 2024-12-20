import {Injectable} from '@angular/core';
import {ApiService} from "./api.service";
import {catchError, map, Observable, throwError} from "rxjs";
import { parseString } from 'xml2js';
import {UserService} from "./user.service";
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
  constructor(private userService: UserService) {
    super();
  }
  validateTicket(casUrl: string, ticket: string, service: string): Observable<any> {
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
        const test = this.userService.getUserByCasId(user);
        test.subscribe(value => {
          if (!value) {
              this.userService.createUser({
                casId: user,
                name: `${attributes.firstname} ${attributes.name}`,
                email: attributes.email,
                role: attributes.affiliation,
              })
          }
          console.log(value)
        })
        return { user, attributes };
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

  login() {
    const currentUrl = new URL(window.location.href)
    const ticket = currentUrl.searchParams.get('ticket');
    if (ticket) {
      currentUrl.searchParams.delete('ticket');
      this.validateTicket(`${this.casUrl}/serviceValidate`, ticket, currentUrl.toString()).subscribe(value => {
        console.log(value);
      })
    } else {
      window.location.href = `${this.casUrl}/login?service=${encodeURIComponent(`${window.location}`)}`
    }
  }
  logout() {
    window.location.href = `${this.casUrl}/logout?service=${encodeURIComponent(`${window.location}`)}`
  }

}
