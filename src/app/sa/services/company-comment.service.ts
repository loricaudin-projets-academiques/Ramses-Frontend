import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Company, CompanyComment, ContactEmployee, StatusCompany } from '../models/company-model';
import { BaseapiService } from '../../shared/services/baseapi.service';

export interface CreateCompanyCommentDto {
  content: string
  company_id: string
}

@Injectable({
  providedIn: 'root'
})
export class CompanyCommentService extends BaseapiService {
  private readonly apiUrl = `${this.baseUrl}/company-comments`;

  
  addComment(company_id:string , content: string): Observable<CompanyComment>{
    const comment: CreateCompanyCommentDto = {content, company_id};
    return this.http.post<CompanyComment>(this.apiUrl, comment, { headers: this.headers });
  }

  updateComment(comment_id: string, content: string): Observable<CompanyComment>{
    return this.http.put<CompanyComment>(this.apiUrl + `/${comment_id}`, content, { headers: this.headers });
  }

  deleteComment(comment_id: string): Observable<CompanyComment>{
    return this.http.delete<CompanyComment>(this.apiUrl + `/${comment_id}`, { headers: this.headers });
  }

  // Helper method to handle errors
  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    throw error;
  }
}