import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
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
export class EdtComponent implements OnInit {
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
      });

    this.calendarService
      .getCalendarEvents({
        id: this.currentUser.id,
        role: this.currentUser.role,
      })
      .subscribe({
        next: (events) => {
          this.events = this.assignEventColors(events);
          console.log(this.events);
          this.events = this.events.map((event) => {
            console.log('salut', event['room']);
            return {
              id: event.id,
              title: event['courseName'],
              start: event['startTime'],
              end: event['endTime'],
              extendedProps: {
                location: event['room'].name,
                description: event['teacher']
                  ? event['teacher'].firstName + ' ' + event['teacher'].lastName
                  : '',
                group: event['group'],
                teacher: event['teacher'],
                roomId: event['room'].id,
              },
            };
          });
          this.calendarOptions.events = [...this.events];
          console.log(this.events);
        },
        error: (err) =>
          console.error('Erreur lors de la récupération des événements:', err),
      });
  }

  reloadCalendar(events: EventInput[]) {
    const calendarApi = this.calendarComponent.getApi();

    calendarApi.removeAllEvents();
    calendarApi.addEventSource(events);
    calendarApi.render();

    const newOptions = this.calendarOptions;
    newOptions.events = events;
    this.calendarOptions = newOptions;
  }

  updateCalendarOptions(events: EventInput[]) {
    if (events.length === 0) return;

    // events = this.assignEventColors(events);

    for (const event of events) {
      if (event['description'] !== null && event['description'] !== undefined) {
        const fullName = event['description'].split('\n')[3];
        event['teacher'] = fullName;
      } else {
        event['teacher'] = '.';
      }
    }

    this.events = events
      // .filter((event) => event['teacher'] !== null) // Filter out events without a teacher
      .map((event) => ({
        title:
          event['courseName'] === undefined
            ? event['title']
            : event['courseName'],
        start:
          event['startTime'] === undefined
            ? event['start']
            : event['startTime'],
        end: event['endTime'] === undefined ? event['end'] : event['endTime'],
        extendedProps: {
          location:
            event['room'] === undefined
              ? event['location']
              : event['room']['name'] === undefined
              ? event['location']
              : event['room']['name'],
          description: event['teacher'],
        },
      }));

    this.reloadCalendar(this.events);
  }

  handleEventClick(info: any) {
    this.calendarService.getCalendarDisponibility(
      info.event.id,
      this.startWeek.toISOString(),
      this.endWeek.toISOString()
    );
    this.isPopupVisible = true;
    this.popupData = {
      id: info.event.id,
      title: info.event.title,
      type: TicketType.MOVE,
      hour: info.event.start ? info.event.start.toTimeString().slice(0, 5) : '',
      room_type: RoomType.CLASSROOM,
      room: {
        name: info.event.extendedProps?.location || '',
        id: info.event.extendedProps?.roomId,
      } as Room,
      group: info.event.extendedProps?.group,
      teacher: info.event.extendedProps?.teacher,
      day: info.event.start
        ? info.event.start.toISOString().split(' ')[0]
        : new Date().toISOString().split(' ')[0],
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
