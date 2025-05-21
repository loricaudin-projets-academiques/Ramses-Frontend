import { Component, OnInit } from '@angular/core';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import { RoomService } from '../../services/room/room.service';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular';
import { startOfWeek, addWeeks, format, addDays } from 'date-fns';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-room-statistics',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FullCalendarModule,
  ],
  templateUrl: './room-statistics.component.html',
  styleUrl: './room-statistics.component.css'
})
export class RoomStatisticsComponent implements OnInit {
  selectedRoom: any;
  selectedMonth = '';
  selectedWeek = '';
  currentUser: any;

  events: EventInput[] = [];

  hoursByWeek: { [key: string]: { occupied: number, free: number } } = {};
  hoursByMonth: { [key: string]: { occupied: number, free: number } } = {};
  hoursByYear: { occupied: number, free: number } = { occupied: 0, free: 0 };

  allRooms: any[] = [];

  monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];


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
    hiddenDays: [0, 6],
    allDaySlot: false,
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

  constructor(private roomService: RoomService, private userService: UserService) {}

  ngOnInit(): void {
    this.getRooms();
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.currentUser = user;
    });

    const date: Date = new Date();
    this.selectedMonth = this.monthNames[date.getMonth()]
  }

  onRoomSelect() {
    console.log('Selected Room:', this.selectedRoom);

    if (this.selectedRoom) {
      console.log('Fetching stats for room with resourceId:', this.selectedRoom);

      this.roomService.makeStats(this.selectedRoom).subscribe(statsArray => {
        const statsArrayFine = JSON.parse(JSON.stringify(statsArray))

        this.hoursByWeek = statsArrayFine.week;
        this.hoursByMonth = statsArrayFine.month;
        this.hoursByYear = statsArrayFine.year;
        this.events = statsArrayFine.events
          .filter((event: { teacher: any; }) => event.teacher) // Filter out events without a teacher
          .map((event: { courseName: any; startTime: any; endTime: any; room: { name: any; }; teacher: { firstName: string; lastName: string; }; }) => (
            {
              title: event.courseName,
              start: event.startTime,
              end: event.endTime,
              extendedProps: {
                location: event.room.name,
                description: event.teacher.firstName + ' ' + event.teacher.lastName,
              },
            }
        ));


        this.events = JSON.parse(JSON.stringify(this.events));
        this.calendarOptions.events = [...this.events];
    }, error => {
        console.error('Error fetching room stats:', error);
      });

    } else {
      console.error('No room selected or invalid resourceId');
    }
  }

  getRooms(): any[] {
    this.roomService.getRooms().subscribe((rooms) => {
      this.allRooms.push(rooms);
    });

    return this.allRooms;
  }

  getMonthKeys(): string[] {
    return Object.keys(this.hoursByMonth)
      .sort((a, b) => {
        const [yearA, monthA] = a.split('-').map(Number);
        const [yearB, monthB] = b.split('-').map(Number);

        if (yearA === yearB) {
          return monthA - monthB;
        }
        return yearA - yearB;
      });
  }


  getWeekKeys(): string[] {
    return Object.keys(this.hoursByWeek)
      .sort((a, b) => {
        const [yearA, weekA] = a.split('-W');
        const [yearB, weekB] = b.split('-W');

        if (yearA === yearB) {
          return parseInt(weekA, 10) - parseInt(weekB, 10);
        }
        return parseInt(yearA, 10) - parseInt(yearB, 10);
      });
  }


  getFormattedMonth(monthKey: string): string {
    const [year, month] = monthKey.split('-').map(Number);
    return `${this.monthNames[month - 1]} ${year}`;
  }

  getFormattedWeek(weekKey: string): string {
    const [year, week] = weekKey.split('-W');
    const yearNumber = parseInt(year, 10);
    const firstDayOfYear = new Date(yearNumber, 0, 1);

    const startOfFirstWeek = startOfWeek(firstDayOfYear, { weekStartsOn: 1 });
    const startOfCurrentWeek = addWeeks(startOfFirstWeek, parseInt(week, 10) - 1);

    const endOfCurrentWeek = addDays(startOfCurrentWeek, 4);

    const startDateFormatted = format(startOfCurrentWeek, 'd MMMM');
    const endDateFormatted = format(endOfCurrentWeek, 'd MMMM');

    return `Semaine ${week}, ${startDateFormatted} - ${endDateFormatted}`;
  }

}
