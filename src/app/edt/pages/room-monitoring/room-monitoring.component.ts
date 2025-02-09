import { Component } from '@angular/core';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import { CalendarService } from '../../../services/calendar.service';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular';
import { startOfWeek, addWeeks, format, addDays } from 'date-fns';

@Component({
  selector: 'app-room-monitoring',
  standalone: true,
  imports: [CommonModule, FormsModule, FullCalendarModule],
  templateUrl: './room-monitoring.component.html',
  styleUrl: './room-monitoring.component.css',
})
export class RoomMonitoringComponent {
  rooms: { [key: string]: string } = {
    "040": "344",
    "S01": "118",
    "S03": "119",
    "S04": "9113",
    "S10": "127",
    "S11": "128",
    "S12": "129",
    "S13": "120",
    "S14": "121",
    "S15": "130",
    "S16": "122",
    "S17": "123",
    "S18": "126",
    "S21": "134",
    "S22": "135",
    "S23": "132",
    "S24": "136",
    "S25": "131",
    "S26": "133",
    "S27": "9188"
  };
  selectedRoom: string = '';
  selectedMonth: string = '';  
  selectedWeek: string = '';   

  events: EventInput[] = [];

  hoursByDay: { [key: string]: { occupied: number, free: number } } = {};
  hoursByWeek: { [key: string]: { occupied: number, free: number } } = {};
  hoursByMonth: { [key: string]: { occupied: number, free: number } } = {};
  hoursByYear: { occupied: number, free: number } = { occupied: 0, free: 0 };

  monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];


  hoursPerDay: number = 8;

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

  constructor(private calendarService: CalendarService) {}

  onRoomSelect() {
    this.hoursByDay = {};
    this.hoursByWeek = {};
    this.hoursByMonth = {};
    this.hoursByYear = { occupied: 0, free: 0 };

    if (this.selectedRoom) {
      const roomId = this.rooms[this.selectedRoom];
      const icsUrl = `https://adelb.univ-lyon1.fr/jsp/custom/modules/plannings/anonymous_cal.jsp?resources=${roomId}&projectId=0&calType=ical&firstDate=2024-08-19&lastDate=2025-08-01`;

      this.calendarService.getCalendarEvents(icsUrl).subscribe({
        next: (events) => {
          this.events = events;
          this.calendarOptions.events = [...this.events];  
          this.calculateRoomUsage();  
        },
        error: (err) => console.error('Erreur lors de la récupération des événements:', err),
      });
    }
  }

  
  calculateRoomUsage() {
    this.events.forEach((event: any) => {
      const start = new Date(event.start);
      const end = new Date(event.end);
      const duration = (end.getTime() - start.getTime()) / (1000 * 60 * 60); 

      
      const dayKey = start.toISOString().split('T')[0];  
      if (!this.hoursByDay[dayKey]) {
        this.hoursByDay[dayKey] = { occupied: 0, free: this.hoursPerDay };
      }
      this.hoursByDay[dayKey].occupied += duration;
      this.hoursByDay[dayKey].free -= duration;

    });

    
    this.calculateFreeTime();
  }

  
  calculateFreeTime() {
    
    Object.keys(this.hoursByDay).forEach(dayKey => {
      const day = this.hoursByDay[dayKey];
      const startDate = new Date(dayKey); 
      const monthKey = `${startDate.getFullYear()}-${startDate.getMonth() + 1}`;  
      const weekKey = `${startDate.getFullYear()}-W${this.getWeekNumber(startDate)}`; 
      
      if (!this.hoursByMonth[monthKey]) {
        this.hoursByMonth[monthKey] = { occupied: 0, free: 0 };
      }
      this.hoursByMonth[monthKey].occupied += day.occupied;
      this.hoursByMonth[monthKey].free += day.free;
  
      if (!this.hoursByWeek[weekKey]) {
        this.hoursByWeek[weekKey] = { occupied: 0, free: 0 };
      }
      this.hoursByWeek[weekKey].occupied += day.occupied;
      this.hoursByWeek[weekKey].free += day.free;

      this.hoursByYear.occupied += day.occupied;
      this.hoursByYear.free += day.free;
    });
    
    Object.keys(this.hoursByWeek).forEach(weekKey => {
      const totalOccupied = this.hoursByWeek[weekKey].occupied;
      const totalFree = this.hoursByWeek[weekKey].free;
    
      const missingHours = 40 - (totalOccupied + totalFree);
    
      if (missingHours > 0) {
        this.hoursByWeek[weekKey].free += missingHours;
        this.hoursByYear.free += missingHours;
      }
      
    });

    Object.keys(this.hoursByMonth).forEach(monthKey => {
      const days = this.getWeekdayCountInMonth(monthKey);
      const missingHours = days * 8 - (this.hoursByMonth[monthKey].occupied + this.hoursByMonth[monthKey].free)

      if (missingHours > 0) {
        this.hoursByMonth[monthKey].free += missingHours;
      }
    });

  }

  getWeekdayCountInMonth(monthKey: string): number {
    const [year, month] = monthKey.split('-').map(Number);  
    const startOfMonth = new Date(year, month - 1, 1); 
    const endOfMonth = new Date(year, month, 0); 
    const daysInMonth = endOfMonth.getDate();
  
    let weekdayCount = 0; 
  
    // Parcours de tous les jours du mois
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month - 1, day);
      const dayOfWeek = currentDate.getDay(); 

      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        weekdayCount++; 
      }
    }
  
    return weekdayCount;
  }


  
  getWeekNumber(date: Date): number {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const days = Math.floor((date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24));
    return Math.ceil((days + startOfYear.getDay() + 1) / 7);
  }

  getRoomKeys(): string[] {
    return Object.keys(this.rooms);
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
