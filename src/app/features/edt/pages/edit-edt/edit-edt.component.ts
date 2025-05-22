import { Component, OnInit } from '@angular/core';
import {
  CalendarOptions,
  DateInput,
  DatesSetArg,
  EventInput,
} from '@fullcalendar/core';
import { CalendarService } from '../../services/calendar.service';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular';
import { RoomService } from '../../services/room.service';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { TicketEdtComponent } from '../ticket-edt/ticket-edt.component';
import { Ticket, TicketType } from '../../models/ticket';
import { Semester } from 'app/features/groups/models/semester';
import { start } from 'repl';
import { EditEdtPopupComponent } from '../edit-edt-popup/edit-edt-popup.component';
import { RoomType } from '../../models/room';
import { Group } from "app/features/groups/models/group";

@Component({
  selector: 'app-edit-edt',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FullCalendarModule,
    TicketEdtComponent,
    EditEdtPopupComponent,
  ],
  templateUrl: './edit-edt.component.html',
  styleUrl: './edit-edt.component.css',
})
export class EditEdtComponent implements OnInit {
  rooms: any[] = [];
  currentUser: any;
  minDate: Date = new Date();
  maxDate: Date = new Date();
  startWeek: Date = new Date();
  endWeek: Date = new Date();

  roomsChange: any[] = [];
  hourChange: any[] = [];

  public ticketType = TicketType;

  list_tickets: Ticket[] = [
    {
      type: TicketType.DELETE,
      lesson_before: {
        hour_start: new Date('September 22, 2018 13:00:00'),
        hour_end: new Date('September 22, 2018 15:00:00'),
        group: {
          name: 'RA1',
          semester: Semester.PRINTEMPS,
        },
        name: 'Management',
      },
      author: 'Astrid',
      description: 'Je souhaite annuler le cours de management (chiantos)',
    },
    {
      type: TicketType.CHANGE,
      lesson_before: {
        hour_start: new Date('September 22, 2018 13:00:00'),
        hour_end: new Date('September 22, 2018 15:00:00'),
        group: {
          name: 'RA1',
          semester: Semester.PRINTEMPS,
        },
        name: 'Management',
        classroom: 'S10',
      },
      lesson_after: {
        hour_start: new Date('September 22, 2018 13:00:00'),
        hour_end: new Date('September 22, 2018 15:00:00'),
        group: {
          name: 'RA1',
          semester: Semester.PRINTEMPS,
        },
        name: 'Management',
        classroom: 'S11',
      },
      author: 'Astrid',
      description: 'Je souhaite annuler le cours de management (chiantos)',
    },
  ];

  constructor(
    private readonly calendarService: CalendarService,
    private readonly roomService: RoomService,
    private readonly userService: UserService
  ) {}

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

  getRooms(): any[] {
    this.roomService.getRooms().subscribe((rooms) => {
      this.rooms = rooms;
    });

    return this.rooms;
  }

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
    room: '',
    group: undefined as Group|undefined,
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
          const colorCache: { [title: string]: string } = {};
          this.events = this.assignEventColors(events);
          this.events = this.events.map((event) => ({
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
              teacher: event['teacher']
            },
          }));
          this.calendarOptions.events = [...this.events];
        },
        error: (err) =>
          console.error('Erreur lors de la récupération des événements:', err),
      });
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
      room: info.event.extendedProps?.location || '',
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
