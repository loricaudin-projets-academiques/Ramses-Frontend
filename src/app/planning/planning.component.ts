import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import { CourseModalComponent } from '../course-modal/course-modal.component';

declare var bootstrap: any;

interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
}

@Component({
  selector: 'app-planning',
  templateUrl: './planning.component.html',
  styleUrls: ['./planning.component.css'],
  standalone: true,
  imports: [CommonModule, FullCalendarModule, CourseModalComponent],
})
export class PlanningComponent {
  calendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin],
    initialView: 'timeGridWeek',
    editable: true,
    selectable: true,
    events: [] as CalendarEvent[],
    eventClick: this.handleEventClick.bind(this),
    dateClick: this.handleDateClick.bind(this),
  };

  formData = { nom: '', type: '', salleId: null };

  openModal() {
    console.log('Modale ouverte pour ajouter un cours');
    const modalElement = document.getElementById('courseModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  handleDateClick(arg: any) {
    console.log('Date cliquée : ', arg.dateStr);
  }

  handleEventClick(arg: any) {
    console.log('Événement cliqué : ', arg.event.id);
  }

  handleSave(event: any) {
    console.log('Données sauvegardées : ', event);
    this.calendarOptions.events.push({
      title: event.nom,
      start: new Date(), // Vous pouvez ajuster la date de début selon vos besoins
      end: new Date(), // Vous pouvez ajuster la date de fin selon vos besoins
    });
  }

  saveCourse() {
    console.log('Cours sauvegardé');
    // Logique pour sauvegarder le cours
  }
}