import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AvailabilityService } from '../../services/availability.service';
import { Availability, AvailabilityLevel } from '../../model/availabilitie.type';
import { UserService } from 'app/features/users/services/user.service';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-available-teacher',
  standalone: true,
  templateUrl: './available-teacher.component.html',
  styleUrls: ['./available-teacher.component.css'],
  imports: [CommonModule, FormsModule, ToastModule],
  providers: [MessageService]
})
export class AvailableTeacherComponent {

  public hours = ['08:00 - 10:00', '10:00 - 12:00', '14:00 - 16:00', '16:00 - 18:00'];
  public days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  public edtAvailabilityStatus = AvailabilityLevel;
  public availability: Availability[] = []
  public comment: string = "";
  public nbMaxUnavailable: number = 4;

  constructor(
    private availabilityService: AvailabilityService,
    private userService: UserService,
    private messageService: MessageService
  ) {

    this.loadData();

  }

  public toggleAvailability(day: string, slot: Availability) {
    slot.availabilityLevel = this.switchStatus(slot.availabilityLevel)

  }
  public verif() {
    const nb = this.availability.filter(av => av.availabilityLevel == AvailabilityLevel.HIGH).length
    return nb <= this.nbMaxUnavailable;
  }
  public saveSelection() {
    if (!this.verif()) {
      this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Veuillez sélectionner des indisponibilités fortes' })
    }
    else if (!this.userService.getCurrentUser()) {
      this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Aucun utilisateur connecté' })

    }
    else {
      this.availability[0].subject = this.comment;
      this.availabilityService.saveAvailability(this.userService.getCurrentUser()!.id, this.availability)
        .then(() => {
          this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Disponibilité enregistrée' })
          this.loadData();
        })
        .catch(() => {
          this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Échec de la sauvegarde des disponibilités' })
        })
    }
  }

  private switchStatus(status: AvailabilityLevel): AvailabilityLevel {
    let res: AvailabilityLevel = AvailabilityLevel.LOW
    if (status == AvailabilityLevel.LOW) {
      res = AvailabilityLevel.MEDIUM
    }
    else if (status == AvailabilityLevel.MEDIUM) {
      res = AvailabilityLevel.HIGH
    }
    return res
  }



  private getTimeRangeAsDates(timeRange: string): { start: Date, end: Date } {
    const [startStr, endStr] = timeRange.split(' - ');
    const today = new Date();

    const [startHour, startMinute] = startStr.split(':').map(Number);
    const [endHour, endMinute] = endStr.split(':').map(Number);

    const start = new Date(today);
    start.setHours(startHour, startMinute, 0, 0);

    const end = new Date(today);
    end.setHours(endHour, endMinute, 0, 0);

    return { start, end };
  }

  private loadData() {
    if (this.userService.getCurrentUser()) {
      this.availabilityService.getAvailabilityByTeacher(this.userService.getCurrentUser()!.id).then((res) => {
        this.availability = []
        this.completeData(res);

      })
    }
  }

  private completeData(loadData: Availability[]) {
    this.days.forEach(day => {
      this.hours.forEach(hour => {
        const { start, end } = this.getTimeRangeAsDates(hour);
        const i = loadData.findIndex(item => {
          return item.day == day && new Date(item.startTime).getUTCHours() == start.getUTCHours()
        })
        if (i < 0) {
          this.availability.push({
            day: day,
            startTime: start,
            endTime: end,
            availabilityLevel: AvailabilityLevel.LOW,
            room: "",
            roomType: "CLASSROOM",
            subject: "",
            id: undefined,
            user: undefined
          });
        }
        else {
          this.availability.push(loadData[i])
        }

      });
    });
    this.comment = this.availability[0].subject;
  }

}
