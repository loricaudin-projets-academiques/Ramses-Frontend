// src/app/features/schedule/validated-hours-all/validated-hours-all.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ScheduleService, ResourceValidatedHours } from '../../service/schedule.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-validated-hours-all',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './validated-hours-all.component.html',
})
export class ValidatedHoursAllComponent implements OnInit {
  teacherId!: number;
  validatedData: ResourceValidatedHours[] = [];
  
  constructor(
    private scheduleService: ScheduleService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Récupérer teacherId depuis les paramètres de la route
    const teacherIdParam = this.route.snapshot.paramMap.get('teacherId');
    if (teacherIdParam) {
      this.teacherId = +teacherIdParam;
      this.scheduleService.getAllValidatedHoursByProfessor(this.teacherId)
        .subscribe({
          next: (data) => {
            this.validatedData = data;
          },
          error: (err) => console.error("Erreur lors de la récupération des heures validées:", err)
        });
    } else {
      console.error("teacherId non trouvé dans les paramètres de la route.");
    }
  }
}
