import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Company,
  ContactEmployee,
  StatusCompany,
} from '../models/company-model';
import { BaseapiService } from '../../shared/services/baseapi.service';

export interface CreateCompanyDto {
  name: string;
  naf_code: string;
  address: string;
  validated: boolean;
  blacklisted: boolean;
}

export interface CreateContactsDto {
  contacts: Partial<ContactEmployee>[];
}

export interface DeleteContactsDto {
  contact_ids: string[];
}

@Injectable({
  providedIn: 'root',
})
export class CompanyService extends BaseapiService {
  private readonly apiUrl = `${this.baseUrl}/companies`;

  createCompany(companyData: CreateCompanyDto): Observable<Company> {
    return this.http.post<Company>(this.apiUrl, companyData, {
      headers: this.headers,
    });
  }

  getAllCompanies(): Observable<Company[]> {
    return this.http.get<Company[]>(this.apiUrl, { headers: this.headers });
  }

  getCompanyById(id: string): Observable<Company> {
    return this.http.get<Company>(`${this.apiUrl}/${id}`, {
      headers: this.headers,
    });
  }

  createCompanyContact(
    companyId: string,
    contactsData: CreateContactsDto
  ): Observable<ContactEmployee[]> {
    return this.http.post<ContactEmployee[]>(
      `${this.apiUrl}/${companyId}/contact`,
      contactsData,
      { headers: this.headers }
    );
  }

  updateCompanyContacts(
    companyId: string,
    contactId: string,
    contactsData: CreateContactsDto
  ): Observable<ContactEmployee[]> {
    return this.http.put<ContactEmployee[]>(
      `${this.apiUrl}/${companyId}/contact/${contactId}`,
      contactsData,
      { headers: this.headers }
    );
  }

  deleteCompanyContacts(
    companyId: string,
    contactId: string,
  ): Observable<{ count: number }> {
    return this.http.delete<{ count: number }>(
      `${this.apiUrl}/${companyId}/contact/${contactId}`,
      {
        headers: this.headers,
      }
    );
  }

  getTutors(companyId: string): Observable<ContactEmployee[]> {
    return this.http.get<ContactEmployee[]>(
      `${this.apiUrl}/${companyId}/tutors`,
      { headers: this.headers }
    );
  }

  setContactEmployeeStatus(
    contactId: string,
    status: StatusCompany
  ): Observable<boolean> {
    return this.http.post<boolean>(
      `${this.apiUrl}/contact-employes/status`,
      { id: contactId, status },
      { headers: this.headers }
    );
  }

  setCompanyValidated(
    companyId: string,
    validated: boolean
  ): Observable<boolean> {
    return this.http.post<boolean>(
      `${this.apiUrl}/validate`,
      { id: companyId, validated },
      { headers: this.headers }
    );
  }

  setCompanyBlacklisted(
    companyId: string,
    blacklisted: boolean
  ): Observable<boolean> {
    return this.http.post<boolean>(
      `${this.apiUrl}/blacklist`,
      { id: companyId, blacklisted },
      { headers: this.headers }
    );
  }

  // Helper method to handle errors
  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    throw error;
  }

  exportCompanyContacts(companyId: string): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${companyId}/contacts/export`, {
      headers: this.headers,
      responseType: 'blob',
    });
  }

  exportAllCompanyContacts(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/contacts/export`, {
      headers: this.headers,
      responseType: 'blob',
    });
  }

   getCompanySkibidi(): Observable<string> {
    const emailData = {
      to: ['th.biabiany@protonmail.com'],
      subject: "Message important",
      text: `
      Bonjour Mehdi,

 
Skibid toi
 

Bien cordialement,

Adrien Peytavie

Université Claude Bernard Lyon 1

IUT Lyon1 – Site de la Doua

Co-Responsable du BUT3 Parcours RA (Réalisation d’Applications)

Co-Responsable de la Licence Pro DEVOPS
      `
    };


    return this.http.post<string>(
      `${this.apiUrl}/send`,
      emailData,
      { headers: this.headers }
    );
}
}
