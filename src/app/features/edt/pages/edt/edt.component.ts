import {
  AfterViewInit,
  Component,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CalendarOptions, EventClickArg, EventInput } from '@fullcalendar/core';
import { CalendarService } from '../../services/calendar.service';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  FullCalendarComponent,
  FullCalendarModule,
} from '@fullcalendar/angular';
import { RoomService } from '../../services/room/room.service';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { TicketType } from '../../models/ticket';
import { EditEdtPopupComponent } from '../edit-edt-popup/edit-edt-popup.component';
import { Room, RoomType } from '../../models/room';
import { Group } from 'app/features/groups/models/group';
import { CurrentScheduleService } from '../../services/current-schedule/current-schedule.service';

@Component({
  selector: 'app-edt',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FullCalendarModule,
    EditEdtPopupComponent,
  ],
  templateUrl: './edt.component.html',
  styleUrl: './edt.component.css',
})
export class EdtComponent implements OnInit, AfterViewInit {
  constructor(
    private readonly calendarService: CalendarService,
    private readonly roomService: RoomService,
    private readonly userService: UserService,
    private readonly currentScheduleService: CurrentScheduleService
  ) {}

  @ViewChild('calendar') calendarComponent!: FullCalendarComponent;

  @Input()
  editable!: boolean;

  @Input()
  isDay!: boolean;

  @Input()
  height!: number;

  rooms: any[] = [];
  currentUser: any;
  minDate: Date = new Date();
  maxDate: Date = new Date();
  startWeek: Date = new Date();
  endWeek: Date = new Date();

  roomsChange: any[] = [];
  hourChange: any[] = [];

  public ticketType = TicketType;

  modificationTypes = [
    {
      type: TicketType.MOVE,
      label: 'Déplacer le cours',
    },
    {
      type: TicketType.CHANGE,
      label: 'Modifier la salle',
    },
    {
      type: TicketType.DELETE,
      label: 'Supprimer le cours',
    },
  ];

  hours = [
    { start: '08:00', end: '10:00' },
    { start: '10:00', end: '12:00' },
    { start: '14:00', end: '16:00' },
    { start: '16:00', end: '18:00' },
  ];

  best: any[] = [];

  events: EventInput[] = [];
  isPopupVisible = false;
  popupData = {
    id: '',
    title: '',
    type: TicketType.CHANGE as TicketType,
    hour: '',
    room_type: RoomType.CLASSROOM as RoomType,
    room: undefined as Room | undefined,
    group: undefined as Group | undefined,
    teacher: '',
    day: new Date(),
    startTime: new Date(),
    endTime: new Date()
  };

  calendarOptions: CalendarOptions = {
    initialView: 'timeGridWeek',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'timeGridWeek,timeGridDay, timeGridMonth',
    },
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    events: this.events,
    editable: true,
    selectable: true,
    slotMinTime: '07:00:00',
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

  onDateSet(event: any) {
    this.startWeek = event.start;
    this.endWeek = event.end;
  }

  onDayChange() {
    this.roomsChange = [];
    this.hourChange = [];
    this.best = [];
    const roomElement = document.getElementById('room');
    if (roomElement) {
      roomElement.style.display = 'block';
    }

    const hourElement = document.getElementById('hour');
    if (hourElement) {
      hourElement.style.display = 'block';
    }

    this.calendarService
      .getBestRoomAndHour(this.popupData.day.toString())
      .subscribe({
        next: (data) => {
          this.best = data;
          data.forEach((element: { room: any; freeTimeSlots: any }) => {
            this.roomsChange.push(element.room);
          });
        },
      });
  }

  getRooms() {
    this.roomService.getRooms().subscribe((rooms) => {
      this.rooms = rooms;
    });

    return this.rooms;
  }

  ngOnInit() {
    this.getRooms();
    
    this.minDate = new Date(Date.now());
    this.maxDate = new Date(this.minDate);
    this.maxDate.setMonth(this.maxDate.getMonth() + 1);

    this.userService.currentUser$
      .pipe(filter((user) => user !== null))
      .subscribe((user) => {
        this.currentUser = user;
        // Charger les événements une fois l'utilisateur connu
        this.loadEvents();
      });
  }

  ngAfterViewInit() {
    // S'assurer que le composant calendrier est initialisé
    setTimeout(() => {
      if (this.events.length > 0 && this.calendarComponent) {
        this.reloadCalendar(this.events);
      }
    }, 0);
  }

  loadEvents() {
    if (!this.currentUser || !this.currentUser.id) {
      console.error('Utilisateur non disponible');
      return;
    }

    this.calendarService
      .getCalendarEvents({
        id: this.currentUser.id,
        roleName: this.currentUser.role,
      })
      .subscribe({
        next: (events) => {
          if (events && events.length > 0) {
            this.updateCalendarOptions(events);
          }
        },
        error: (err) =>
          console.error('Erreur lors de la récupération des événements:', err),
      });
  }

  updateCalendarOptions(events: EventInput[]) {
    if (!events || events.length === 0) return;

    // Traitement des événements
    const processedEvents = events.map((event) => {
      let teacher = '.';
      if (event['description'] !== null && event['description'] !== undefined) {
        const fullName = event['description'].split('\n')[3];
        teacher = fullName || '.';
      }

      return {
        id: event.id || `event-${Math.random().toString(36).substr(2, 9)}`,
        title: event['courseName'] || event['title'] || 'Sans titre',
        start: event['startTime'] || event['start'],
        end: event['endTime'] || event['end'],
        extendedProps: {
          location:
            event['room']?.['name'] || event['location'] || 'Non défini',
          description: teacher,
          roomId: event['room']?.['id'],
          group: event['group'],
          teacherId: event['teacherId'],
        },
      };
    });

    this.events = processedEvents;

    // Mettre à jour les options du calendrier
    this.calendarOptions = {
      ...this.calendarOptions,
      events: this.events,
    };

    // Si le calendrier est déjà initialisé, le mettre à jour
    if (this.calendarComponent && this.calendarComponent.getApi()) {
      this.reloadCalendar(this.events);
    }
  }

  reloadCalendar(events: EventInput[]) {
    // Vérifier si le calendrier est initialisé
    if (this.calendarComponent && this.calendarComponent.getApi) {
      try {
        const calendarApi = this.calendarComponent.getApi();
        calendarApi.removeAllEvents();
        calendarApi.addEventSource(events);
      } catch (error) {
        console.error('Erreur lors du rechargement du calendrier:', error);
      }
    }
  }

  handleEventClick(info: any) {
    if (!info.event || !info.event.id) {
      console.error('Événement sans identifiant');
      return;
    }

    console.log('Événement sélectionné:', info.event);

    // Récupérer les informations de disponibilité
    this.calendarService.getCalendarDisponibility(
      info.event.id,
      this.startWeek.toISOString(),
      this.endWeek.toISOString()
    );

    // Afficher la popup
    this.isPopupVisible = true;

    // Renseigner les données pour la popup
    this.popupData = {
      id: info.event.id,
      title: info.event.title || '',
      type: TicketType.MOVE,
      hour: info.event.start ? info.event.start.toTimeString().slice(0, 5) : '',
      room_type: RoomType.CLASSROOM,
      room: {
        id: info.event.extendedProps?.roomId,
        name: info.event.extendedProps?.location || '',
      } as Room,
      group: info.event.extendedProps?.group,
      teacher: info.event.extendedProps?.teacher,
      day: info.event.start ? new Date(info.event.start) : new Date(),
      startTime:info.event._instance.range.start,
      endTime: info.event._instance.range.end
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
    const colorCache: Record<string, string> = {};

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
