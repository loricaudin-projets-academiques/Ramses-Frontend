import {
  Component,
  computed,
  effect,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from 'app/features/users/models/user';
import { UserService } from 'app/features/users/services/user.service';
import { AvailabilityService } from '../../services/availability.service';
import { Availability } from '../../model/availabilitie.type';
import { TreeTableModule } from 'primeng/treetable';
import { TreeNode } from 'primeng/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-availability',
  standalone: true,
  imports: [FormsModule, TreeTableModule, CommonModule],
  templateUrl: './admin-availability.component.html',
  styleUrl: './admin-availability.component.css',
})
export class AdminAvailabilityComponent implements OnInit {
  public teachers: WritableSignal<User[]> = signal([]);
  public timeSlots = ['08h-10h', '10h-12h', '14h-16h', '16h-18h'];
  public days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  public columns: any[] = [];
  public selectedDay = '';
  public selectedTeacherId = '';
  public availability: WritableSignal<Availability[]> = signal([]);
  public data = computed((): TreeNode[] => {
    const data = this.availability();
    const filtered = this.selectedDay
      ? data.filter((d) => d.day === this.selectedDay)
      : data;

    const groupedByUser: Map<number, TreeNode> = new Map();

    filtered.forEach((entry) => {
      const userId = entry.user!.id;
      const userLabel = entry.user!.firstName + ' ' + entry.user!.lastName;
      const day = entry.day;
      const slot = this.timeSlots.find((slot) =>
        this.matchesTimeSlot(slot, entry.startTime, entry.endTime)
      );

      const key = `${day}_${slot}`;

      if (!groupedByUser.has(userId)) {
        groupedByUser.set(userId, {
          key: userId.toString(),
          data: {
            user: userLabel,
          },
          children: [],
        });
      }

      const userNode = groupedByUser.get(userId)!;
      userNode.data[key] = entry.availabilityLevel;
    });

    return Array.from(groupedByUser.values());
  });

  constructor(
    private userService: UserService,
    private availabilityService: AvailabilityService
  ) {
    this.reload();
    effect(() => {
      console.log(this.data());
    });
  }

  public ngOnInit(): void {
    this.columns = [
      { field: 'user', header: 'Enseignant' },
      ...this.days.flatMap((day) =>
        this.timeSlots.map((slot) => ({
          field: `${day}_${slot}`,
          header: `${this.dayTranslations[day]} ${slot}`,
        }))
      ),
    ];

    this.userService.getUsersByRole('Professeur').subscribe({
      next: (data) => {
        this.teachers.set(data);
      },
      error: (err) =>
        console.error('Erreur lors de la récupération des enseignants', err),
    });
  }

  public reload() {
    this.availabilityService
      .getAvailabilityByTeacher(this.selectedTeacherId)
      .then((res) => {
        this.availability.set(res);
      });
  }
  public export() {
    throw new Error('Method not implemented.');
  }
  private matchesTimeSlot(slot: string, start: Date, end: Date): boolean {
    const slotRanges: Record<string, [number, number]> = {
      '08h-10h': [8, 10],
      '10h-12h': [10, 12],
      '14h-16h': [14, 16],
      '16h-18h': [16, 18],
    };

    const [slotStart, slotEnd] = slotRanges[slot];
    const startHour = new Date(start).getHours();
    const endHour = new Date(end).getHours();

    return slotStart === startHour && slotEnd === endHour;
  }

  public dayTranslations: Record<string, string> = {
    Monday: 'Lun',
    Tuesday: 'Mar',
    Wednesday: 'Mer',
    Thursday: 'Jeu',
    Friday: 'Ven',
  };
}
