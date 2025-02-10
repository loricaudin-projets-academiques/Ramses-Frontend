import { Component } from '@angular/core';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular';

@Component({
  selector: 'app-available-teacher',
  standalone: true,
  templateUrl: './available-teacher.component.html',
  styleUrls: ['./available-teacher.component.css'],
  imports: [CommonModule, FormsModule, FullCalendarModule],
})
export class AvailableTeacherComponent {
  currentUser = 'zissure'; // Nom d'utilisateur par défaut recuperer le user actuel
  startDate = '2025-02-03'
  endDate = '2025-02-08'
  availabilityTypes = {
    FULLY_AVAILABLE: { label: '100% Disponible', color: '#28a745' },
    PARTIALLY_AVAILABLE: { label: 'Disponible mais non idéal', color: '#ffc107' },
    NOT_AVAILABLE: { label: 'Indisponible', color: '#dc3545' },
  };

  events: EventInput[] = [];
  calendarOptions: CalendarOptions = {
    initialView: 'timeGridWeek',
    headerToolbar: {
      left: 'prev,next today',
      right: 'timeGridWeek,timeGridDay',
    },
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    events: this.events,
    selectable: true,
    editable: true,
    select: this.handleSelect.bind(this),


    slotMinTime: '08:00:00',
    slotMaxTime: '19:00:00',
    hiddenDays: [0,6],

    validRange: {
      start: this.startDate,
      end: this.endDate,
    },
  };

  isPopupVisible = false; // Contrôle de la visibilité de la popup
  popupData = {
    title: '',
    type: '' as keyof typeof this.availabilityTypes, // Typage explicite
    start: '',
    end: '',
  };

  handleSelect(arg: any) {
    this.isPopupVisible = true; // Affiche la popup
    this.popupData.start = arg.startStr;
    this.popupData.end = arg.endStr;
  }

  saveEvent() {
    const type = this.availabilityTypes[this.popupData.type];
    if (this.popupData.title && type) {
      const newEvent: EventInput = {
        title: `${this.popupData.title} (${type.label}) - ${this.currentUser}`,
        start: this.popupData.start,
        end: this.popupData.end,
        backgroundColor: type.color,
      };
      this.events.push(newEvent);
      this.calendarOptions.events = [...this.events];
    }
    this.closePopup();
  }

  closePopup() {
    this.isPopupVisible = false; // Masque la popup
    this.popupData = {
      title: '',
      type: '' as keyof typeof this.availabilityTypes,
      start: '',
      end: '',
    };
  }
}
