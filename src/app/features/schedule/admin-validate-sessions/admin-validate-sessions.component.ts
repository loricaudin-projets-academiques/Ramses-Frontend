import { Component, OnInit } from '@angular/core';
import { ScheduleService, Session } from '../service/schedule.service';
// Supposez que vous avez un service d'utilisateurs qui vous permet de récupérer la liste des professeurs.
import { UserService } from '../../users/services/user.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-validate-sessions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-validate-sessions.component.html',
})
export class AdminValidateSessionsComponent implements OnInit {
  professors: any[] = [];
  selectedProfessorId!: number;
  pendingSessions: Session[] = [];
  selectedSessionIds: number[] = [];
  error: string | null = null;

  constructor(
    private scheduleService: ScheduleService,
    private userService: UserService, 
  ) {}

  ngOnInit(): void {
 
    this.userService.getUsersByRole('Professeur').subscribe({
      next: (data) => this.professors = data,
      error: (err) => console.error("Erreur lors de la récupération des enseignants", err)
    });
  }

  // Lorsqu'un professeur est sélectionné, charger ses sessions en attente
  onProfessorSelected(): void {
    if (this.selectedProfessorId) {
      this.scheduleService.getPendingSessions(this.selectedProfessorId).subscribe({
        next: (sessions) => this.pendingSessions = sessions,
        error: (err) => {
          console.error("Erreur lors du chargement des sessions en attente", err);
          this.error = 'Erreur lors du chargement des sessions';
        }
      });
    }
  }

  // Pour ajouter/enlever une session à la sélection
  onToggleSession(sessionId: number, checked: boolean): void {
    if (checked) {
      if (!this.selectedSessionIds.includes(sessionId)) {
        this.selectedSessionIds.push(sessionId);
      }
    } else {
      this.selectedSessionIds = this.selectedSessionIds.filter(id => id !== sessionId);
    }
  }

  // Valider les sessions sélectionnées
  onValidate(): void {
    if (this.selectedSessionIds.length > 0) {
      this.scheduleService.validateSessions(this.selectedSessionIds).subscribe({
        next: (result) => {
          console.log('Sessions validées:', result.validatedCount);
          // Rafraîchir la liste des sessions en attente après validation
          this.onProfessorSelected();
          // Réinitialiser la sélection
          this.selectedSessionIds = [];
        },
        error: (err) => {
          console.error("Erreur lors de la validation", err);
          this.error = 'Erreur lors de la validation des sessions';
        }
      });
    }
  }
}
