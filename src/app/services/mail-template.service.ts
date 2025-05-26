import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseapiService } from '@shared/services/baseapi.service';
import { OptionsService } from '@shared/services/options.service';

export interface MailTemplate {
  id?: number;
  name: string;
  subject: string;
  text: string;
  html: string;
  variables: string[];
  delimiter?: string;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class MailTemplateService extends BaseapiService {
  private mailUrl = this.baseUrl + '/email-templates';

  constructor(
    private optionsService: OptionsService,
  ) {
    super();
  }

  getAll(): Observable<MailTemplate[]> {
    return this.http.get<MailTemplate[]>(this.mailUrl);
  }

  getById(id: number): Observable<MailTemplate> {
    return this.http.get<MailTemplate>(`${this.mailUrl}/${id}`);
  }

  getByName(name: string): Observable<MailTemplate> {
    return this.http.get<MailTemplate>(`${this.mailUrl}/name/${name}`);
  }

  create(template: MailTemplate): Observable<MailTemplate> {
    return this.http.post<MailTemplate>(this.mailUrl, template);
  }

  update(id: number, template: Partial<MailTemplate>): Observable<MailTemplate> {
    return this.http.put<MailTemplate>(`${this.mailUrl}/${id}`, template);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.mailUrl}/${id}`);
  }
}
