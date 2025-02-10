import { Component } from '@angular/core';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import { CalendarService } from '../../../services/calendar.service';
import { RoomService } from '../../../services/room.service';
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
  
  selectedRoom: string = '';
  selectedMonth: string = '';  
  selectedWeek: string = '';   

  events: EventInput[] = [];

  hoursByWeek: { [key: string]: { occupied: number, free: number } } = {};
  hoursByMonth: { [key: string]: { occupied: number, free: number } } = {};
  hoursByYear: { occupied: number, free: number } = { occupied: 0, free: 0 };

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

  constructor(private roomService: RoomService) {}

  onRoomSelect() {
    if (this.selectedRoom) {

      const result = this.roomService.makeStats(this.selectedRoom.resourceid)
      this.hoursByWeek = result.week;
      this.hoursByMonth = result.month;
      this.hoursByYear = result.year;
      this.events = result.events;
      this.calendarOptions.events = [...this.events];
    }
  }

  

  getRooms() {
    this.roomService.getRooms()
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
