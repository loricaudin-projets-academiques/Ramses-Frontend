import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {User} from "../../../users/models/user";

interface AvailabilitySlot {
  time: string;
  title?: string;
  status: 'AVAILABLE' | 'UNAVAILABLE' | 'MAYBE' | 'NEUTRAL';
  selected?: boolean;
}

@Component({
  selector: 'app-available-teacher',
  standalone: true,
  templateUrl: './available-teacher.component.html',
  styleUrls: ['./available-teacher.component.css'],
  imports: [CommonModule, FormsModule],
})
export class AvailableTeacherComponent implements OnInit{

  currentUser?:User;
  days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
  hours = ['08:00 - 10:00', '10:00 - 12:00', '12:00 - 14:00', '14:00 - 16:00', '16:00 - 18:00'];
  availability: { [key: string]: AvailabilitySlot[] } = {};

  selectedSlots: { day: string, slot: AvailabilitySlot }[] = [];
  showPopup = false;
  selectedTitle = '';

  constructor() {
    this.days.forEach(day => {
      this.availability[day] = this.hours.map(hour => ({ time: hour, title: '', status: 'NEUTRAL' }));
    });
  }

  toggleAvailability(day: string, slot: AvailabilitySlot) {

    const selectedSlot = this.selectedSlots.find(s => s.day === day && s.slot === slot);
    if (selectedSlot) {
      this.selectedSlots = this.selectedSlots.filter(s => s !== selectedSlot);
      slot.selected = false;
    } else {
      this.selectedSlots.push({ day, slot });
      slot.selected = true;
    }
  }

  openPopup() {
    if (this.selectedSlots.length > 0) {
      this.showPopup = true;
      this.selectedTitle = ''; // Reset du champ titre
    }
  }

  saveSelection(status: 'AVAILABLE' | 'UNAVAILABLE' | 'MAYBE' | 'NEUTRAL') {
    this.selectedSlots.forEach(({ slot }) => {
      slot.status = status;
      slot.title = this.selectedTitle.trim() || ''; // Ajoute le titre si renseigné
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
  ngOnInit() {

  }
}
