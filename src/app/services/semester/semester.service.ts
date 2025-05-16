import { Injectable } from '@angular/core';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Semester } from 'app/features/semester/semester';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SemesterService extends BaseapiService{

  private apiUrl = this.baseUrl + "/semesters";

  constructor() { 
    super();
  }

  getAll(): Observable<Semester[]> {
    return this.http.get<Semester[]>(this.apiUrl);
  }

  getOne(id: number): Observable<Semester> {
    return this.http.get<Semester>(`${this.apiUrl}/get/${id}`);
  }

  create(year: Omit<Semester, 'id'>): Observable<Semester> {
    return this.http.post<Semester>(this.apiUrl, year);
  }

  update(id: number, year: Partial<Semester>): Observable<Semester> {
    return this.http.put<Semester>(`${this.apiUrl}/update/${id}`, year);
  }
  
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  getBySemesterNumber(semesterNumber: number): Observable<Semester[]> {
    return this.http.get<Semester[]>(`${this.apiUrl}/semesterNumber`, {
      params: { semesterNumber: semesterNumber}
    })
  }
}