import { Injectable, OnInit } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Absence } from '../models/absence.model';
import { FormGroup } from '@angular/forms';
import { Field } from '../../../shared/components/common-form/models/field';
import { Role } from '../../users/models/role';
import { OptionsService } from '../../../shared/services/options.service';
import { BaseapiService } from '../../../shared/services/baseapi.service';
import { RolesService } from 'app/features/users/services/roles.service';


@Injectable({
  providedIn: 'root'
})
export class AbsenceService extends BaseapiService implements OnInit {
  
  private apiUrl = this.baseUrl + "/absences";
  teacherRole: Role | undefined;
  adminRole: Role | undefined;
  staffRole: Role | undefined;

  constructor(
    private roleService: RolesService,
    private optionsService: OptionsService,
  ) {super(); }

  async ngOnInit() {
    this.adminRole = await this.roleService.getRoleByName("Admin").toPromise()
    this.staffRole = await this.roleService.getRoleByName("Staff").toPromise()
    this.teacherRole = await this.roleService.getRoleByName("Professeur").toPromise()
  }

  // Créer une nouvelle absence
  createAbsence(absence: Absence): Observable<Absence> {
    return this.http.post<Absence>(this.apiUrl, absence);
  }

  // Récupérer une absence par son ID
  getAbsenceById(id: number): Observable<Absence> {
    return this.http.get<Absence>(`${this.apiUrl}/${id}`);
  }

  // Mettre à jour une absence
  updateAbsence(absence: Absence): Observable<Absence> {
    return this.http.put<Absence>(`${this.apiUrl}/${absence.id}`, absence);
  }

  // Supprimer une absence
  deleteAbsence(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/remove/${id}`);
  }

  // Récupérer toutes les absences
  getAllAbsences(): Observable<Absence[]> {
    return this.http.get<Absence[]>(this.apiUrl);
  }

  getAbsencesByUserId(userId: string): Observable<Absence[]> {
    return this.http.get<Absence[]>(`${this.apiUrl}/user/${userId}`);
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
    return this.http.patch<Absence>(`${this.apiUrl}/${id}/approve`, {});
  }

  // Refuser une absence
  rejectAbsence(id: number, reason?: string): Observable<Absence> {
    return this.http.patch<Absence>(`${this.apiUrl}/${id}/reject`, { reason });
  }

  // Annuler une absence
  cancelAbsence(id: number): Observable<Absence> {
    return this.http.patch<Absence>(`${this.apiUrl}/${id}/cancel`, {});
  }

  onInputChange(form: FormGroup, input: HTMLInputElement, fields: Field[]) {
    switch (input.id) {
      case "abs-role":
        if (input.value.toLowerCase() === this.teacherRole?.name.toLowerCase()) {
        
          this.optionsService.getUserOptions(this.teacherRole).then((options) => {
            fields[0].options = options;
          });
        } 
        if (input.value.toLowerCase() === this.teacherRole?.name.toLowerCase()){
          this.optionsService.getUserOptions(this.teacherRole).then((options) => {
            fields[0].options = options; 
          });
        }
        if (input.value.toLowerCase() === this.adminRole?.name.toLowerCase()){
          this.optionsService.getUserOptions(this.adminRole).then((options) => {
            fields[0].options = options; 
          });
        }
        if (input.value.toLowerCase() === this.staffRole?.name.toLowerCase()){
          this.optionsService.getUserOptions(this.staffRole).then((options) => {
            fields[0].options = options; 
          });
        }
        break;
  
      default:
        break;
    }
  }  
}