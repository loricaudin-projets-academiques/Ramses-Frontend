import { Component } from '@angular/core';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import { IcalService } from '../../../ical.service'; 
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-edit-edt',
  standalone: true,
  imports: [CommonModule, FormsModule, FullCalendarModule, HttpClientModule],
  templateUrl: './edit-edt.component.html',
  styleUrl: './edit-edt.component.css'
})
export class EditEdtComponent {
  currentUser = 'zissure'; 
  modificationTypes = {
    MOVE: { label: 'Déplacer le cours' },
    CHANGE: { label: 'Modifier le cours' },
  };

  rooms = [
    'Salle informatique',
    'Pas de préférence',
    'Salle sans ordinateur',
    '040',
    ...Array.from({ length: 27 }, (_, i) => `S${(i + 1).toString().padStart(2, '0')}`)
  ];

  hours = [
    '8h à 10h',
    '10h à 12h',
    '14h à 16h',
    '16h à 18h'
  ];

  
  events: EventInput[] = [];
  calendarOptions: CalendarOptions = {
    initialView: 'timeGridWeek',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'timeGridWeek,timeGridDay',
    },
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    events: this.events,
    selectable: true,
    editable: true,
    eventClick: this.handleEventClick.bind(this),
    slotMinTime: '08:00:00',
    slotMaxTime: '18:00:00',
    scrollTime: '08:00:00',
    hiddenDays: [0],
    allDaySlot: false,
    eventContent: (eventInfo) => {
      return {
        html: `
          <div class="event-schedule">${eventInfo.event.extendedProps['schedule']}</div>
          <div class="event-title">${eventInfo.event.title}</div>
          <div class="event-location">${eventInfo.event.extendedProps['location']}</div>
          <div class="event-description">${eventInfo.event.extendedProps['description']}</div>
        `
      };
    },
  };

  isPopupVisible = false;
  popupData = {
    title: '',
    type: '' as keyof typeof this.modificationTypes,
    hour: '',
    room: ''
  };

  constructor(private icalService: IcalService) {}

  ngOnInit() {
    this.loadICSFile('jsp/custom/modules/plannings/anonymous_cal.jsp?resources=6168&projectId=0&calType=ical&firstDate=2024-08-19&lastDate=2025-08-01');
  }

  loadICSFile(url: string) {
    this.icalService.loadICSFile(url).subscribe({
      next: (icsData) => {
        const events = this.icalService.parseICS(icsData);
        this.events = events;
        this.calendarOptions.events = [...this.events];
      },
      error: (err) => {
        console.error('Erreur lors du chargement du fichier ICS:', err);
      }
    });
  }

  handleEventClick(arg: any) {
    console.log('Event clicked:', arg);
    this.isPopupVisible = true;
    this.popupData.title = arg.event.title;
    this.popupData.type = "MOVE";
  }

  closePopup() {
    this.isPopupVisible = false;
    this.popupData = {
      title: '',
      type: '' as keyof typeof this.modificationTypes,
      hour: '',
      room: '',
    };
  }
  
}


