import { Injectable } from '@angular/core';
import { BaseapiService } from '@shared/services/baseapi.service';
import { Year } from 'app/features/year/year';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class YearService extends BaseapiService{

  private apiUrl = this.baseUrl + "/years";

  constructor() { 
    super();
  }

  getAll(): Observable<Year[]> {
    return this.http.get<Year[]>(this.apiUrl);
  }

  getOne(id: number): Observable<Year> {
    return this.http.get<Year>(`${this.apiUrl}/get/${id}`);
  }

  create(year: Omit<Year, 'id'>): Observable<Year> {
    return this.http.post<Year>(this.apiUrl, year);
  }

  update(id: number, year: Partial<Year>): Observable<Year> {
    return this.http.put<Year>(`${this.apiUrl}/update/${id}`, year);
  }
  
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  getByStartYear(startYear: Date): Observable<Year[]> {
    return this.http.get<Year[]>(`${this.apiUrl}/startYear`, {
      params: { startYear: startYear.toISOString() }
    });
  }
}
