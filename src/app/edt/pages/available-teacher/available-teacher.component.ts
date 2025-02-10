import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AvailabilitySlot {
  time: string;
  status: 'AVAILABLE' | 'UNAVAILABLE' | 'MAYBE' | '';
  selected?: boolean; // Permet de savoir si le créneau est en cours de sélection
}

@Component({
  selector: 'app-available-teacher',
  standalone: true,
  templateUrl: './available-teacher.component.html',
  styleUrls: ['./available-teacher.component.css'],
  imports: [CommonModule, FormsModule],
})
export class AvailableTeacherComponent {
  currentUser = 'zissure';
  days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
  hours = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];
  availability: { [key: string]: AvailabilitySlot[] } = {};
  
  selectedSlots: { day: string, slot: AvailabilitySlot }[] = [];
  showPopup = false;

  constructor() {
    this.days.forEach(day => {
      this.availability[day] = this.hours.map(hour => ({ time: hour, status: '' }));
    });
  }

  toggleAvailability(day: string, slot: AvailabilitySlot) {
    if (!slot.selected) {
      this.selectedSlots.push({ day, slot });
      slot.selected = true;
    } else {
      this.selectedSlots = this.selectedSlots.filter(s => s.slot !== slot);
      slot.selected = false;
    }
  }

  openPopup() {
    if (this.selectedSlots.length > 0) {
      this.showPopup = true;
    }
  }

  saveSelection(status: 'AVAILABLE' | 'UNAVAILABLE' | 'MAYBE') {
    this.selectedSlots.forEach(({ slot }) => {
      slot.status = status;
      slot.selected = false;
    });
    this.selectedSlots = [];
    this.showPopup = false;
  }

  closePopup() {
    this.selectedSlots.forEach(({ slot }) => (slot.selected = false));
    this.selectedSlots = [];
    this.showPopup = false;
  }
}
