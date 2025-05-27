import { Component, EventEmitter, OnInit, Output, output } from '@angular/core';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import { CalendarService } from '../../../services/calendar.service';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular';


@Component({
  selector: 'app-edit-edt',
  standalone: true,
  imports: [CommonModule, FormsModule, FullCalendarModule],
  templateUrl: './edit-edt.component.html',
  styleUrl: './edit-edt.component.css',
})
export class EditEdtComponent implements OnInit {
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
    ...Array.from({ length: 27 }, (_, i) => `S${(i + 1).toString().padStart(2, '0')}`),
  ];

  hours = ['8h à 10h', '10h à 12h', '14h à 16h', '16h à 18h'];

  events: EventInput[] = [];
  isPopupVisible = false;
  popupData = {
    title: '',
    type: '' as keyof typeof this.modificationTypes,
    hour: '',
    room: '',
  };

  calendarOptions: CalendarOptions = {
    initialView: 'timeGridWeek',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'timeGridWeek,timeGridDay',
    },
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    events: this.events,
    editable: true,
    selectable: true,
    slotMinTime: '08:00:00',
    slotMaxTime: '19:00:00',
    hiddenDays: [0],
    allDaySlot: false,
    eventClick: this.handleEventClick.bind(this),
    eventContent: (eventInfo) => {
      return {
        html: `
          <div class="event-title">${eventInfo.event.title}</div>
          <div class="event-location">${eventInfo.event.extendedProps['location']}</div>
          <div class="event-description">${eventInfo.event.extendedProps['description']}</div>
        `,
      };
    },
  };

  constructor(private calendarService: CalendarService) {}
  ngOnInit() {
    const icsUrl =
      'https://adelb.univ-lyon1.fr/jsp/custom/modules/plannings/anonymous_cal.jsp?resources=6168&projectId=0&calType=ical&firstDate=2024-08-19&lastDate=2025-08-01';

    this.calendarService.getCalendarEvents(icsUrl).subscribe({
      next: (events) => {
        this.events = this.assignEventColors(events);
        this.calendarOptions.events = [...this.events];
      },
      error: (err) => console.error('Erreur lors de la récupération des événements:', err),
    });
  }

  handleEventClick(info: any) {
    this.isPopupVisible = true;
    this.popupData = {
      title: info.event.title,
      type: 'MOVE',
      hour: info.event.start ? info.event.start.toTimeString().slice(0, 5) : '',
      room: info.event.extendedProps?.location || '',
    };
  }

  @Output()
  closepopupEmitter = new EventEmitter<boolean>()

  closePopup() {
    this.closepopupEmitter.emit(false);
    this.popupData = {
      title: '',
      type: '' as keyof typeof this.modificationTypes,
      hour: '',
      room: '',
    };
  }

  generateRandomColor(): string {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  assignEventColors(events: EventInput[]): EventInput[] {
    const colorCache: { [title: string]: string } = {};

    return events.map((event) => {
      if (!colorCache[event.title as string]) {
        colorCache[event.title as string] = this.generateRandomColor();
      }

      return {
        ...event,
        backgroundColor: colorCache[event.title as string],
        borderColor: colorCache[event.title as string],
      };
    });
  }
}
