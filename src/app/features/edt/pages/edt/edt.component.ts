import { Component, Input, OnInit, OnChanges, ViewChild } from '@angular/core';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import { CalendarService } from '../../services/calendar/calendar.service';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarComponent, FullCalendarModule } from '@fullcalendar/angular';
import { RoomService } from '../../services/room/room.service';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { CurrentScheduleService } from '../../services/current-schedule/current-schedule.service';

@Component({
  selector: 'app-edt',
  standalone: true,
  imports: [CommonModule, FormsModule, FullCalendarModule],
  templateUrl: './edt.component.html',
  styleUrl: './edt.component.css',
})
export class EdtComponent implements OnInit, OnChanges {

  constructor(
    private readonly calendarService: CalendarService,
    private readonly roomService: RoomService,
    private readonly userService: UserService,
    private readonly currentScheduleService: CurrentScheduleService)
  {
    this.currentScheduleService.getSchedule().subscribe({
      next: (schedules) => {
        const schedule = calendarService.parseICS(schedules)
        this.updateCalendarOptions(schedule)
      },
      error: (err) => {
        console.error("Error while getting schedule with subject : ", err)
      }
    });
  }

  @ViewChild('calendar') calendarComponent!: FullCalendarComponent;

  @Input()
  editable!: boolean

  rooms: any[] = [];
  currentUser: any;
  minDate: Date = new Date();
  maxDate: Date = new Date();

  roomsChange: any[] = [];
  hourChange: any[] = [];

  calendarOptions: CalendarOptions = {};

  modificationTypes = {
    MOVE: { label: 'Déplacer le cours' },
    CHANGE: { label: 'Modifier la salle' },
    DELETE: { label: 'Supprimer le cours (en cours)' },
  };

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
    title: '',
    type: '' as keyof typeof this.modificationTypes,
    hour: '',
    room: '',
    day: new Date(),
  };

  ngOnChanges() {
    this.calendarOptions = {
      locale: "fr",
      initialView: 'timeGridWeek',
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'timeGridDay,timeGridWeek,dayGridMonth',
      },
      plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
      events: this.events,
      editable: this.editable,
      selectable: this.editable,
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
  }


  reloadCalendar(events: any[]) {
    console.log(this.calendarOptions)

    const calendarApi = this.calendarComponent.getApi();

    // Retirer tous les événements existants
    calendarApi.removeAllEvents();
  
    // Ajouter la nouvelle source d'événements
    calendarApi.addEventSource(events);
  
    // Re-rendre les événements pour s'assurer qu'ils sont bien affichés
    calendarApi.render();

    const newOptions = this.calendarOptions;
    newOptions.events = events;
    this.calendarOptions = newOptions;    
  }


  getRooms(): any[] {
    this.roomService.getRooms().subscribe((rooms) => {
      this.rooms = rooms;
    });

    return this.rooms;
  }


  onDayChange(){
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

    this.calendarService.getBestRoomAndHour(this.popupData.day.toString()).subscribe({
      next: (data) => {
        this.best = data;
        data.forEach((element: { room: any; freeTimeSlots: any; }) => {
          this.roomsChange.push(element.room);
        });
      }
    });
  }


  onRoomChange() {
    this.best = [];
  
    this.calendarService.getBestRoomAndHour(this.popupData.day.toString().replace('T', ' ').replace('Z', ''))
      .subscribe({
        next: (data) => {
          this.best = data;
  
          this.roomsChange = [];
          data.forEach((element: { room: any; freeTimeSlots: any; }) => {
            this.roomsChange.push(element.room);
          });
  
          const room = this.popupData.room;
  
          this.hourChange = this.best
            .filter(element => element.room === room)
            .flatMap(element => element.freeTimeSlots)
            .map(slot => {
              if (slot.start.substring(11, 16) === "08:00" && slot.end.substring(11, 16) === "18:00") {
                return { start: 0, end: 0 };
              } else {
                return {
                  start: slot.start.substring(11, 16),
                  end: slot.end.substring(11, 16),
                };
              }
            });
  
          if (this.hourChange.length > 0 && this.hourChange[0].start === 0 && this.hourChange[0].end === 0) {
            this.hourChange = this.hours;
          }
        },
        error: (err) => {
          console.error("❌ Erreur lors de la récupération des données :", err);
        }
      });
  }
  

  ngOnInit() {
    this.getRooms();

    this.minDate = new Date(Date.now());
    this.maxDate = new Date(this.minDate);
    this.maxDate.setMonth(this.maxDate.getMonth() + 1);

    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.currentUser = user;
    });

    this.calendarService.getCalendarEvents({id: this.currentUser.id, role: this.currentUser.role}).subscribe({
      next: (events) => {
        this.updateCalendarOptions(events);
      },
      error: (err) => console.error('Erreur lors de la récupération des événements:', err),
    });
  }

  updateCalendarOptions(events: any[]) {
    if(events.length === 0) return;

    console.log("need to update to this", events)

    // events = this.assignEventColors(events);

    for(const event of events) {
      // console.log(event.description.split('\n'))
      if(event.description !== null && event.description !== undefined) {
        const fullName = (event.description.split('\n')[3]);
        event.teacher = fullName;
      } else {
        event.teacher = "."
      }
      
    }

    console.log(")))))))))))))))")
    for(const event of events) {
      console.log(event)
      console.log(event['courseName'])
    }
    console.log("^^^^^^^^^^^^^^^^^^^^")
    
    this.events = events
    // .filter((event) => event['teacher'] !== null) // Filter out events without a teacher
    .map((event) => (
      {
        title: event['courseName'] === undefined ? event['title'] : event['courseName'],
        start: event['startTime'] === undefined ? event['start'] : event['startTime'],
        end: event['endTime'] === undefined ? event['end'] : event['endTime'],
        extendedProps: {
          location: event['room'] === undefined ? event['location'] : 
                    event['room']['name'] === undefined ? event['location'] : event['room']['name'],
          description: event['teacher']
        }
      }
    ));

    console.log(this.events, events)
    this.reloadCalendar(this.events);
  }

  handleEventClick(info: any) {
    this.isPopupVisible = true;

    this.popupData = {
      title: info.event.title,
      type: 'MOVE',
      hour: info.event.start ? info.event.start.toTimeString().slice(0, 5) : '',
      room: info.event.extendedProps?.location || '',
      day: info.event.start ? info.event.start.toISOString().split(' ')[0] : new Date().toISOString().split(' ')[0],
    };
  }

  closePopup() {
    this.isPopupVisible = false;
    this.popupData = {
      title: '',
      type: '' as keyof typeof this.modificationTypes,
      hour: '',
      room: '',
      day: new Date(),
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

  addModifInDatabase() {
    let info = {};
    if(this.popupData.type === 'CHANGE') {
      const eventStartTime = new Date(this.popupData.day);
      const eventEndTime = new Date(eventStartTime);
      eventStartTime.setHours(eventEndTime.getHours() - 1);
      eventEndTime.setHours(eventEndTime.getHours() + 1);

      const event = this.events.find(e => {
        const eventTime = new Date(e.start as string);
        return e.title === this.popupData.title && eventTime >= eventStartTime && eventTime <= eventEndTime;
      });

      if (event) {
        info = { userId: this.currentUser.id, scheduleName: event.title, start: event.start, end: event.end, roomName: this.popupData.room, type: 'CHANGE' };
      } else {
        console.error('Événement non trouvé pour la mise à jour.');
      }
    } else if(this.popupData.type === 'MOVE') {
      let eventStartTime = new Date(this.popupData.day);
      let eventEndTime = new Date(eventStartTime);

      eventStartTime.setHours(eventEndTime.getHours() - 1);
      eventEndTime.setHours(eventEndTime.getHours() + 1);

      eventStartTime = new Date(eventStartTime.toISOString());
      eventEndTime = new Date(eventEndTime.toISOString());

      const event = this.events.find(e => {
        return e.title === this.popupData.title;
      });
      if (event) {
        info = { userId: this.currentUser.id, scheduleName: event.title, start: event.start, end: event.end, roomName: this.popupData.room, type: 'MOVE' };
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
        console.error('Erreur lors de l\'envoi de la requête de modification:', err);
      },
    });
  }

  onChange(event: any) {
    if(event === "CHANGE"){
      const roomElement = document.getElementById('room');
      if (roomElement) {
        roomElement.style.display = 'block';
      }
    } else {
      const roomElement = document.getElementById('room');
      if (roomElement) {
        roomElement.style.display = 'none';
      }
    }
  }
}
