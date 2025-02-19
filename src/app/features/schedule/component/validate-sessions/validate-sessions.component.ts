// src/app/features/schedule/validate-sessions/validate-sessions.component.ts
import { Component, OnInit } from '@angular/core';
import { ScheduleService } from '../../service/schedule.service';

@Component({
  selector: 'app-validate-sessions',
  standalone: true,
  template: './validated-sessions.component.html',
})

export class ValidateSessionsComponent implements OnInit {
  pendingSessions: any[] = [];
  selectedSessionIds: number[] = [];
  teacherId: number = 5; // Exemple : vous pouvez le récupérer dynamiquement

  constructor(private scheduleService: ScheduleService) {}

  ngOnInit(): void {
    this.scheduleService.getPendingSessions(this.teacherId)
      .subscribe({
        next: sessions => this.pendingSessions = sessions,
        error: err => console.error("Erreur lors du chargement des sessions en attente", err)
      });
  }

  onToggle(sessionId: number, checked: boolean): void {
    if (checked) {
      this.selectedSessionIds.push(sessionId);
    } else {
      this.selectedSessionIds = this.selectedSessionIds.filter(id => id !== sessionId);
    }
  }

  validateSelected(): void {
    if (this.selectedSessionIds.length > 0) {
      this.scheduleService.validateSessions(this.selectedSessionIds)
        .subscribe({
          next: result => {
            console.log('Nombre de sessions validées:', result.validatedCount);
            // Vous pouvez recharger la liste ici
          },
          error: err => console.error("Erreur lors de la validation", err)
        });
    }
  }
}
