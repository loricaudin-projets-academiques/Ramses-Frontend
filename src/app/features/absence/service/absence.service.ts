import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Absence } from '../models/absence.model';
import { FormGroup } from '@angular/forms';
import { Field } from '../../../shared/components/common-form/models/field';
import { Role } from '../../users/models/role';
import { OptionsService } from '../../../shared/services/options.service';


@Injectable({
  providedIn: 'root'
})
export class AbsenceService {
  delete(id: number) {
    throw new Error('Method not implemented.');
  }
  private baseUrl = '/api/absences';

  constructor(
    private http: HttpClient,
    private optionsService: OptionsService,
  ) { }

  // Créer une nouvelle absence
  createAbsence(absence: Absence): Observable<Absence> {
    return this.http.post<Absence>(this.baseUrl, absence);
  }

  // Récupérer une absence par son ID
  getAbsenceById(id: number): Observable<Absence> {
    return this.http.get<Absence>(`${this.baseUrl}/${id}`);
  }

  // Mettre à jour une absence
  updateAbsence(absence: Absence): Observable<Absence> {
    return this.http.put<Absence>(`${this.baseUrl}/${absence.id}`, absence);
  }

  // Supprimer une absence
  deleteAbsence(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Récupérer toutes les absences
  getAllAbsences(): Observable<Absence[]> {
    return this.http.get<Absence[]>(this.baseUrl);
  }

  // Récupérer les absences avec des filtres
  getAbsencesWithFilters(filters: {
    employeeId?: number, 
    startDate?: Date, 
    endDate?: Date, 
    status?: string
  }): Observable<Absence[]> {
    let params = new HttpParams();

    if (filters.employeeId) {
      params = params.set('employeeId', filters.employeeId.toString());
    }
    if (filters.startDate) {
      params = params.set('startDate', filters.startDate.toISOString());
    }
    if (filters.endDate) {
      params = params.set('endDate', filters.endDate.toISOString());
    }
    if (filters.status) {
      params = params.set('status', filters.status);
    }

    return this.http.get<Absence[]>(`${this.baseUrl}/search`, { params });
  }

  // Approuver une absence
  approveAbsence(id: number): Observable<Absence> {
    return this.http.patch<Absence>(`${this.baseUrl}/${id}/approve`, {});
  }

  // Refuser une absence
  rejectAbsence(id: number, reason?: string): Observable<Absence> {
    return this.http.patch<Absence>(`${this.baseUrl}/${id}/reject`, { reason });
  }

  // Annuler une absence
  cancelAbsence(id: number): Observable<Absence> {
    return this.http.patch<Absence>(`${this.baseUrl}/${id}/cancel`, {});
  }

  onInputChange(form: FormGroup, input: HTMLInputElement, fields: Field[]) {
    switch (input.id) {
      case "abs-role":
        if (input.value.toLowerCase() === Role.STUDENT.toLowerCase()) {
          // Charger les options pour STUDENT
          this.optionsService.getUserOptions(Role.STUDENT).then((options) => {
            fields[0].options = options;
          });
        } 
        if (input.value.toLowerCase() === Role.TEACHER.toLowerCase()){
          this.optionsService.getUserOptions(Role.TEACHER).then((options) => {
            fields[0].options = options; 
          });
        }
        if (input.value.toLowerCase() === Role.ADMIN.toLowerCase()){
          this.optionsService.getUserOptions(Role.ADMIN).then((options) => {
            fields[0].options = options; 
          });
        }
        if (input.value.toLowerCase() === Role.STAFF.toLowerCase()){
          this.optionsService.getUserOptions(Role.STAFF).then((options) => {
            fields[0].options = options; 
          });
        }
        break;
  
      default:
        break;
    }
  }  
}