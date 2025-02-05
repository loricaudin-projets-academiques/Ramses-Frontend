// planning.component.ts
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
  standalone: true,
  templateUrl: './planning.component.html',
  styleUrls: ['./planning.component.css'],
  imports: [
    CommonModule,
    FullCalendarModule,
    CourseModalComponent
  ]
})
export class PlanningComponent {
  // Configuration du calendrier
  calendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin],
    initialView: 'timeGridWeek',

    // 1) Bouton "Today" renommé
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek'
    },
    buttonText: {
      today: 'Revenir à jour'
    },

    // 2) Limiter le calendrier à 7h-19h, lundi-vendredi
    slotMinTime: '07:00:00',
    slotMaxTime: '19:00:00',
    weekends: false,  // cache samedi-dimanche
    firstDay: 1,      // lundi = 1 (dimanche = 0)

    // Option pour le style (si tu utilises Bootstrap)
    themeSystem: 'bootstrap5',

    editable: true,
    selectable: true,
    events: [] as CalendarEvent[],

    // Callbacks
    eventClick: this.handleEventClick.bind(this),
    dateClick: this.handleDateClick.bind(this),
  };

  // Données du formulaire passées au composant enfant
  formData = {
    nom: '',
    type: '',
    salleId: null,
    salles: [
      { id: 1, nom: 'Salle A' },
      { id: 2, nom: 'Salle B' },
    ]
  };

  // Ouvre la modale Bootstrap
  openModal() {
    const modalElement = document.getElementById('courseModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  // Ferme la modale Bootstrap
  closeModal() {
    const modalElement = document.getElementById('courseModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
    }
  }

  // Clic sur une date libre
  handleDateClick(arg: any) {
    console.log('Date cliquée :', arg.dateStr);
  }

  // Clic sur un événement
  handleEventClick(arg: any) {
    console.log('Événement cliqué :', arg.event.id);
  }

  // 3) Un seul bouton “Enregistrer” => se trouve dans le composant enfant
  // Quand l'enfant émet "onSave", on reçoit les données ici
  handleSave(event: any) {
    console.log('Données sauvegardées :', event);
    // On ajoute l'événement au calendrier
    this.calendarOptions.events.push({
      title: event.nom,
      start: new Date(),
      end: new Date(),
    });
    // On ferme la modale après l’ajout
    this.closeModal();
  }
}