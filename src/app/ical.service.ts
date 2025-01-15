import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import ICAL from 'ical.js'; 
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class IcalService {
  constructor(private http: HttpClient) {}

  loadICSFile(url: string): Observable<string> {
    return this.http.get("/api" + url, { responseType: 'text' }); // Récupère le fichier ICS en tant que texte
  }

  parseICS(icsData: string) {
    const jcalData = ICAL.parse(icsData); // Convertir le texte ICS en une structure de données
    const comp = new ICAL.Component(jcalData);
    const events: any[] = [];

    const vevents = comp.getAllSubcomponents('vevent');
    
    // Cache pour mémoriser les couleurs générées pour chaque titre
    const titleColorCache: { [title: string]: string } = {};

    vevents.forEach((vevent: any) => {
      const startProp = vevent.getFirstProperty('dtstart');
      const endProp = vevent.getFirstProperty('dtend');
      const summaryProp = vevent.getFirstProperty('summary');
      const locationProp = vevent.getFirstProperty('location');
      const descriptionProp = vevent.getFirstProperty('description');
    
      const start = startProp ? startProp.getFirstValue() : 'Date de début non définie';
      const end = endProp ? endProp.getFirstValue() : 'Date de fin non définie';
      const summary = summaryProp ? summaryProp.getFirstValue() : 'Résumé non défini';
      const location = locationProp ? locationProp.getFirstValue() : 'Aucune localisation';
      const description = descriptionProp ? descriptionProp.getFirstValue() : 'Aucune description';
      const cleanDescription = this.extractDescription(description);

      const startDate = start instanceof ICAL.Time ? start.toJSDate() : start;
      const endDate = end instanceof ICAL.Time ? end.toJSDate() : end;
    
      const startISO = startDate instanceof Date ? startDate.toISOString() : startDate;
      const endISO = endDate instanceof Date ? endDate.toISOString() : endDate;
      const schedule = this.getSchedule(startDate, endDate);

      // Si le titre n'a pas encore de couleur associée, génère-en une nouvelle
      let backgroundColor = titleColorCache[summary];
      if (!backgroundColor) {
        backgroundColor = this.generateRandomColor(); // Générer une nouvelle couleur
        titleColorCache[summary] = backgroundColor; // Mémoriser la couleur pour ce titre
      }
  
      // Ajouter l'événement à la liste si les dates sont valides
      if (startISO !== 'Date de début non définie' && endISO !== 'Date de fin non définie') {
        events.push({
          title: summary,
          start: startISO,
          end: endISO,
          location: location,
          description: cleanDescription,
          schedule: schedule,
          backgroundColor: backgroundColor,
        });
      }
    });
  
    return events;
  }

  extractDescription(description: string): string {
    const index = description.indexOf('(');
    if (index !== -1) {
      return description.substring(0, index).trim();  // Couper la chaîne jusqu'à la première parenthèse
    }
    return description; // Si aucune parenthèse n'est trouvée, retourner la description entière
  }

  generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  getSchedule(startDate: Date, endDate: Date): string {
    // Exemple simple de créneaux horaires basés sur l'heure
    const startHour = startDate.getHours();
    const endHour = endDate.getHours();
  
    if (startHour == 8 && endHour == 10) return '8h - 10h';
    if (startHour == 10 && endHour == 12) return '10h - 12h';
    if (startHour == 13 && endHour == 15) return '13h30 - 15h30';
    if (startHour == 14 && endHour == 16) return '14h - 16h';
    if (startHour == 15 && endHour == 17) return '15h30 - 17h30';
    if (startHour == 16 && endHour == 18) return '16h - 18h';
    return ''; 
  }
}
