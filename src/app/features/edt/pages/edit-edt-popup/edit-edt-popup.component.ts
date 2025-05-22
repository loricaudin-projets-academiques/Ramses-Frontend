import { Component, EventEmitter, Input, Output} from '@angular/core';
import { Ticket, TicketType } from '../../models/ticket';
import { CalendarOptions, EventInput } from '@fullcalendar/core/';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FullCalendarModule } from '@fullcalendar/angular';
import { RoomService } from '../../services/room.service';
import { CalendarService } from '../../services/calendar.service';
import { UserService } from 'app/features/users/services/user.service';
import { disponibility } from '../../models/disponibility';
import { error, group, groupEnd } from 'console';
import { RoomType } from '../../models/room';
import { Semester } from 'app/features/groups/models/semester';
import { Group } from "app/features/groups/models/group";

@Component({
  selector: 'app-edit-edt-popup',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    FullCalendarModule
  ],
  templateUrl: './edit-edt-popup.component.html',
  styleUrl: './edit-edt-popup.component.css'
})
export class EditEdtPopupComponent {

  public ticketType = TicketType;
  events: EventInput[] = [];
  currentUser: any;
  rooms: any[] = [];
  best: any[] = [];
  roomsChange: any[] = [];
  hourChange: any[] = [];
  startWeek: Date = new Date()
  endWeek: Date = new Date()
  isRoomInfoVisible: boolean = false;
  newTicket:Ticket|undefined
  description: string = ""
  room: string = ''

  hours = [
    { start: '08:00', end: '10:00' },
    { start: '10:00', end: '12:00' },
    { start: '14:00', end: '16:00' },
    { start: '16:00', end: '18:00' },
  ];
  modificationTypes = [
    {
      type: TicketType.MOVE,
      label: "Déplacer le cours"
    },
    {
      type: TicketType.CHANGE,
      label: "Modifier la salle"
    },
    {
      type: TicketType.DELETE,
      label: "Supprimer le cours"
    }
  ];

  classeTypes = [
    {
      type: RoomType.CLASSROOM,
      label: "Salle classique"
    },
    {
      type: RoomType.COMPUTER_LAB,
      label: "Salle informatique"
    },
    {
      type: RoomType.EXAM_ROOM,
      label: "Salle de DS"
    },
    {
      type: RoomType.AUDITORIUM,
      label: "Amphithéâtre"
    }
  ]

  @Input({required:true}) popupData: { 
    id: string,
    title: string,
    type: TicketType,
    hour: string,
    room_type: RoomType,
    room: string,
    group?: Group,
    teacher: string,
    day: Date,
  } = { 
    id: '',
    title: '',
    type: TicketType.CHANGE as TicketType,
    hour: '',
    room_type: RoomType.CLASSROOM as RoomType,
    room: '',
    teacher: '',
    day: new Date(),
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

  constructor(
    private readonly calendarService: CalendarService,
    private readonly roomService: RoomService,
    private readonly userService: UserService
  ) {console.log(this.popupData)}
  
  getDisponibility() {
      this.getRooms();
      this.room = this.popupData.room
      this.startWeek.setDate(this.startWeek.getDate());
      this.endWeek.setDate(this.endWeek.getDate())
      this.calendarService
        .getCalendarDisponibility(this.popupData.id, this.startWeek.toString(), this.endWeek.toString())
        .then((res:disponibility[]) =>{
          console.log(this.events)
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
        .catch((e)=>{
          return e
        })     
    }

  getRooms(): any[] {
    this.roomService.getRooms().subscribe((rooms) => {
      this.rooms = rooms;
    });
    return this.rooms;
  }

  onDateSet(event: any){
    this.startWeek = event.start
    this.endWeek = event.end
    this.getDisponibility()
  }

  onRoomTypeChange(){
    if(this.newTicket && this.newTicket.lesson_after){
      this.roomService.getAvailableRooms(this.newTicket.lesson_after.hour_start, this.newTicket.lesson_after.hour_end, this.popupData.room_type).subscribe((rooms)=>{
        this.rooms = rooms
      })
    }
    return this.rooms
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
    closepopupEmitter = new EventEmitter<void>()
  
    closePopup() {
      console.log(this.popupData)
      this.closepopupEmitter.emit();
      this.isRoomInfoVisible = true;
      this.popupData = {
        id: '',
        title: '',
        type: TicketType.MOVE as TicketType ,
        hour: '',
        room_type: RoomType.CLASSROOM as RoomType,
        room: '',
        teacher: '',
        day: new Date(),
      };
    }

    addModifInDatabase() {
      let info = {};
      if (this.popupData.type === TicketType.CHANGE) {
        const eventStartTime = new Date(this.popupData.day);
        const eventEndTime = new Date(eventStartTime);
        eventStartTime.setHours(eventEndTime.getHours() - 1);
        eventEndTime.setHours(eventEndTime.getHours() + 1);
  
        const event = this.events.find((e) => {
          const eventTime = new Date(e.start as string);
          return (
            e.title === this.popupData.title &&
            eventTime >= eventStartTime &&
            eventTime <= eventEndTime
          );
        });
  
        if (event) {
          info = {
            userId: this.currentUser.id,
            scheduleName: event.title,
            start: event.start,
            end: event.end,
            roomName: this.popupData.room,
            type: 'CHANGE',
          };
        } else {
          console.error('Événement non trouvé pour la mise à jour.');
        }
      } else if (this.popupData.type === TicketType.MOVE) {
        let eventStartTime = new Date(this.popupData.day);
        let eventEndTime = new Date(eventStartTime);
  
        eventStartTime.setHours(eventEndTime.getHours() - 1);
        eventEndTime.setHours(eventEndTime.getHours() + 1);
  
        eventStartTime = new Date(eventStartTime.toISOString());
        eventEndTime = new Date(eventEndTime.toISOString());
  
        const event = this.events.find((e) => {
          return e.title === this.popupData.title;
        });
        if (event) {
          info = {
            userId: this.currentUser.id,
            scheduleName: event.title,
            start: event.start,
            end: event.end,
            roomName: this.popupData.room,
            type: 'MOVE',
          };
        } else {
          console.error('Événement non trouvé pour la mise à jour.');
        }
      }
  
      this.calendarService.createRequest(info).subscribe({
        next: () => {
          this.closePopup();
          console.log('Requête de modification envoyée avec succès.');
        },
        error: (err) => {
          console.error(
            "Erreur lors de l'envoi de la requête de modification:",
            err
          );
        },
      });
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

    generateRandomColor(): string {
      const letters = '0123456789ABCDEF';
      let color = '#';
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    }
  
    handleEventClick(info: any) {
      console.log("zzzzzzzzzzzz ", info.event._instance.range.start)
      let group = {
          id: this.popupData.group?.id,
          name: this.popupData.group?.name,
          semester: this.popupData.group?.semester,
      }
      let lesson_before = {
          name: this.popupData.title,
          teacher: this.popupData.teacher,
          group: group as Group,
          classroom: this.popupData.room,
          hour_start: info.event._instance.range.start,
          hour_end: info.event._instance.range.end
      }
      let lesson_after = {
        name: this.popupData.title,
        teacher: this.popupData.teacher,
        group: group as Group,
        classroom: '',
        hour_start: info.event._instance.range.start,
        hour_end: info.event._instance.range.end
    }
      this.newTicket ={
        description: '',
        author: '',
        type: this.popupData.type,
        lesson_before: lesson_before,
        lesson_after: lesson_after
      }
      this.isRoomInfoVisible = true;
      console.log(this.newTicket)
    }

}
