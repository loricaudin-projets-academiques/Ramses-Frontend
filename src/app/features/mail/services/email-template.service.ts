import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  EmailTemplate,
  CreateEmailTemplateDto,
  UpdateEmailTemplateDto,
  SendEmailTemplateDto,
  ScheduleEmailTemplateDto,
  ScheduleMinutesEmailTemplateDto
} from '../models/email-template.model';
import { OptionsService } from '@shared/services/options.service';
import { BaseapiService } from '@shared/services/baseapi.service';

@Injectable({
  providedIn: 'root'
})
export class EmailTemplateService extends BaseapiService {
  private apiUrl = this.baseUrl + '/email-templates';

  constructor(
    private optionsService: OptionsService,
  ) {
    super();
  }

  // Get all email templates
  getAllTemplates(): Observable<EmailTemplate[]> {
    return this.http.get<EmailTemplate[]>(this.apiUrl);
  }

  // Get template by ID
  getTemplateById(id: number): Observable<EmailTemplate> {
    return this.http.get<EmailTemplate>(`${this.apiUrl}/${id}`);
  }

  // Get template by name
  getTemplateByName(name: string): Observable<EmailTemplate> {
    return this.http.get<EmailTemplate>(`${this.apiUrl}/name/${name}`);
  }

  // Create a new template
  createTemplate(template: CreateEmailTemplateDto): Observable<EmailTemplate> {
    return this.http.post<EmailTemplate>(this.apiUrl, template);
  }

  // Update a template
  updateTemplate(id: number, template: UpdateEmailTemplateDto): Observable<EmailTemplate> {
    return this.http.put<EmailTemplate>(`${this.apiUrl}/${id}`, template);
  }

  // Delete a template
  deleteTemplate(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Send email using template
  sendEmailWithTemplate(name: string, data: SendEmailTemplateDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/send/${name}`, data);
  }

  // Schedule email using template
  scheduleEmailWithTemplate(name: string, data: ScheduleEmailTemplateDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/schedule/${name}`, data);
  }

  // Schedule email in minutes using template
  scheduleEmailInMinutes(name: string, data: ScheduleMinutesEmailTemplateDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/schedule-minutes/${name}`, data);
  }

  // Test email template
  testEmailTemplate(name: string, data: SendEmailTemplateDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/send-not-id/${name}`, data);
  }
}
