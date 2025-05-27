import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ticket, TicketType } from '../../models/ticket';
import { CalendarOptions, EventInput } from '@fullcalendar/core/';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { FullCalendarModule } from '@fullcalendar/angular';
import { RoomService } from '../../services/room/room.service';
import { CalendarService } from '../../services/calendar.service';
import { UserService } from 'app/features/users/services/user.service';
import { disponibility } from '../../models/disponibility';
import { Room, RoomType } from '../../models/room';
import { Group } from 'app/features/groups/models/group';
import { Lesson } from '../../models/lesson';
import { LessonService } from '../../services/lesson.service';
import { TicketsService } from '../../services/tickets.service';
import { MinusHoursPipe } from './min-hours.pipe';
import { stringify } from 'querystring';

@Component({
  selector: 'app-edit-edt-popup',
  standalone: true,
  imports: [FormsModule, CommonModule, FullCalendarModule, MinusHoursPipe],
  templateUrl: './edit-edt-popup.component.html',
  styleUrl: './edit-edt-popup.component.css',
  providers: [DatePipe,],
})
export class EditEdtPopupComponent implements OnInit {
  public ticketType = TicketType;
  events: EventInput[] = [];
  currentUser: any;
  rooms: any[] = [];
  best: any[] = [];
  roomsChange: any[] = [];
  hourChange: any[] = [];
  startWeek: Date = new Date();
  endWeek: Date = new Date();
  isRoomInfoVisible = false;
  newTicket: Ticket | undefined;
  description = '';
  room: Room | undefined;
  new_lesson: Lesson | undefined;
  error = '';
  infoSelectedEvent = '';

  hours = [
    { start: '08:00', end: '10:00' },
    { start: '10:00', end: '12:00' },
    { start: '14:00', end: '16:00' },
    { start: '16:00', end: '18:00' },
  ];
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

  classeTypes = [
    {
      type: RoomType.CLASSROOM,
      label: 'Salle classique',
    },
    {
      type: RoomType.COMPUTER_LAB,
      label: 'Salle informatique',
    },
    {
      type: RoomType.EXAM_ROOM,
      label: 'Salle de DS',
    },
    {
      type: RoomType.AUDITORIUM,
      label: 'Amphithéâtre',
    },
  ];

  @Input({ required: true }) popupData!: {
    id: string;
    title: string;
    type: TicketType;
    hour: string;
    room_type: RoomType;
    room?: Room;
    group?: Group;
    teacherId?: number;
    day: Date;
    startTime: Date
    endTime: Date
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
    slotMinTime: '07:00:00',
    slotMaxTime: '19:00:00',
    datesSet: this.onDateSet.bind(this),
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
  start_new_lesson: any;
  end_new_lesson: any;

  constructor(
    private readonly calendarService: CalendarService,
    private readonly roomService: RoomService,
    private readonly userService: UserService,
    private readonly lessonService: LessonService,
    private readonly ticketService: TicketsService
  ) {
    this.currentUser = this.userService.getCurrentUser();
  }

  ngOnInit() {
    this.room = this.popupData.room;

  }

  generateRandomString(length = 15): string {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const charactersLength = chars.length;

    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * charactersLength));
    }

    return result;
  }

  getDisponibility() {
    this.getRooms();
    // this.room = this.popupData.room
    this.startWeek.setDate(this.startWeek.getDate());
    this.endWeek.setDate(this.endWeek.getDate());
    this.calendarService
      .getCalendarDisponibility(
        this.popupData.id,
        this.startWeek.toString(),
        this.endWeek.toString()
      )
      .then((res: disponibility[]) => {
        this.events = res.map((event) => ({
          title: 'Créneau libre',
          start: event.startTime,
          end: event.endTime,
          // extendedProps: {
          //   location: event.room,
          //   description:'',
          // },
        }));
        this.calendarOptions.events = [...this.events];
      })
      .catch((e) => {
        return e;
      });
  }

  getRooms() {
    this.roomService.getRooms().subscribe((rooms) => {
      this.rooms = rooms;
    });
    return this.rooms;
  }

  onDateSet(event: any) {
    this.startWeek = event.start;
    this.endWeek = event.end;
    this.getDisponibility();
  }

  onRoomTypeChange() {
    // console.log(this.new_lesson)
    if (this.popupData.type === this.ticketType.MOVE && this.new_lesson) {
      this.roomService
        .getAvailableRooms(
          this.new_lesson.startTime,
          this.new_lesson.endTime,
          this.popupData.room_type
        )
        .subscribe((rooms) => {
          // console.log(rooms)
          this.rooms = rooms;
        });
    }
    else if (this.popupData.type === this.ticketType.CHANGE) {
      // console.log("moove")
      this.roomService
        .getAvailableRooms(
          this.popupData.startTime,
          this.popupData.endTime,
          this.popupData.room_type
        )
        .subscribe((rooms) => {
          // console.log(rooms)
          this.rooms = rooms;
        });
    }
    return this.rooms;
  }

  onRoomChange() {
    this.best = [];
    this.calendarService
      .getBestRoomAndHour(
        this.popupData.day.toString().replace('T', ' ').replace('Z', '')
      )
      .subscribe({
        next: (data) => {
          this.best = data;

          this.roomsChange = [];
          data.forEach((element: { room: any; freeTimeSlots: any }) => {
            this.roomsChange.push(element.room);
          });

          const room = this.popupData.room;

          this.hourChange = this.best
            .filter((element) => element.room === room)
            .flatMap((element) => element.freeTimeSlots)
            .map((slot) => {
              if (
                slot.start.substring(11, 16) === '08:00' &&
                slot.end.substring(11, 16) === '18:00'
              ) {
                return { start: 0, end: 0 };
              } else {
                return {
                  start: slot.start.substring(11, 16),
                  end: slot.end.substring(11, 16),
                };
              }
            });

          if (
            this.hourChange.length > 0 &&
            this.hourChange[0].start === 0 &&
            this.hourChange[0].end === 0
          ) {
            this.hourChange = this.hours;
          }
        },
        error: (err) => {
          console.error('❌ Erreur lors de la récupération des données :', err);
        },
      });
  }

  @Output()
  closepopupEmitter = new EventEmitter<void>();

  closePopup() {
    console.log(this.popupData);
    this.closepopupEmitter.emit();
    this.isRoomInfoVisible = true;
    this.popupData = {
      id: '',
      title: '',
      type: TicketType.MOVE as TicketType,
      hour: '',
      room_type: RoomType.CLASSROOM as RoomType,
      room: this.popupData.room,
      group: this.popupData.group,
      day: new Date(),
      startTime: new Date(),
      endTime: new Date()
    };
  }

  addModifInDatabase() {
    const old_id = +this.popupData.id;
    if (this.new_lesson && this.new_lesson.roomId) {
      this.new_lesson.startTime.setHours(this.new_lesson.startTime.getHours()-2)
      this.new_lesson.endTime.setHours(this.new_lesson.endTime.getHours()-2)
      this.lessonService.postLesson(this.new_lesson).subscribe((lesson) => {
        const newTicket = {
          description: this.description,
          user_id: this.currentUser.id,
          created_by_user_id: this.currentUser.id,
          type: this.popupData.type,
          old_lesson_id: old_id,
          new_lesson_id: lesson.id,
        };
        this.ticketService.postTicket(newTicket).subscribe();
      });
      this.closePopup();
    }
    if (!this.new_lesson?.roomId && this.popupData.type != 'DELETE') {
      this.error = 'Veuiller séléctionner une salle';
    } else {
      const newTicket = {
        description: this.description,
        user_id: this.currentUser.id,
        created_by_user_id: this.currentUser.id,
        type: this.popupData.type,
        old_lesson_id: +this.popupData.id,
      };
      this.ticketService.postTicket(newTicket).subscribe();

      this.closePopup();
    }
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

  generateRandomColor(): string {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  handleEventClick(info: any) {
    this.new_lesson = {
      courseName: this.popupData.title,
      teacherId: this.popupData.teacherId,
      groupId: this.popupData.group?.id,
      roomId: this.room?.id ?? this.popupData.room?.id,
      codeSchedule: this.popupData.title + this.generateRandomString(),
      startTime: info.event._instance.range.start,
      endTime: info.event._instance.range.end,
      isActual: false,
    };
    this.isRoomInfoVisible = true;
    this.infoSelectedEvent = 'Déplacer le cours de ';
    this.start_new_lesson = info.event._instance.range.start;
    this.end_new_lesson = info.event._instance.range.end;
  }
}
