import { Component, OnInit, Input } from '@angular/core';
import { ScheduleService, ValidatedHours } from '../../service/schedule.service';

@Component({
  selector: 'app-validated-hours',
  standalone: true,
  templateUrl: './validated-hours.component.html',
})
export class ValidatedHoursComponent implements OnInit {
  @Input() teacherId!: number;
  @Input() resourceId!: number;
  @Input() totalCM!: number;
  @Input() totalTD!: number;
  @Input() totalTP!: number;
  
  validatedHours: ValidatedHours | null = null;

  constructor(private scheduleService: ScheduleService) {}

  ngOnInit(): void {
    this.scheduleService.getValidatedHours(this.teacherId, this.resourceId)
      .subscribe({
        next: hours => this.validatedHours = hours,
        error: err => console.error("Erreur lors de la récupération des heures validées", err)
      });
  }
}
