import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map } from 'rxjs/internal/operators/map';

@Injectable({
  providedIn: 'root'
})
export class DataloaderService {
  constructor(private http: HttpClient) {}

  // Fonction pour charger un fichier TSV
  loadTsv(url: string): Observable<any[][]> {
    return this.http.get(url, { responseType: 'text' }).pipe(
      map((data: string) => this.parseTsv(data))
    );
  }

  // Parse le TSV en tableau 2D
  private parseTsv(tsvText: string): any[][] {
    const lines = tsvText.split('\n');
    return lines
      .filter(line => line.trim() !== '' && !line.startsWith('#')) // Ignorer lignes vides et commentaires
      .map(line => line.split('\t')); // SÃ©parer par tabulations
  }
}
