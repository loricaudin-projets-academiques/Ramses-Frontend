import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbsenceService } from '../../service/absence.service';
import { Absence, AbsenceStatus } from '../../models/absence.model';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [CommonModule, BackgroundAnimationComponent, RouterModule],
  templateUrl: './absence-list.component.html',
})
export class AbsenceListComponent implements OnInit {
  absences: Absence[] = [];
  loading = false;
  error: string | null = null;

  constructor(private absenceService: AbsenceService) {}

  ngOnInit(): void {
    this.loadAbsences();
    console.log(this.absences);
  }

  onDelete(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      console.log("uyguy",this.absenceService.deleteAbsence(id));
      this.absenceService.deleteAbsence(id).subscribe({
        next: () => {
          this.absences = this.absences.filter(r => r.id !== id);
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        }
      });
    }
  }
  
  refreshAbsences(): void {
    this.absenceService.getAllAbsences().subscribe({
      next: (absences) => {
        this.absences = absences; 
      },
      error: (error) => {
        console.error('Erreur lors du rafraîchissement des absences :', error);
      },
    });
  }
  

  loadAbsences(): void {
    this.loading = true;
    this.absenceService.getAllAbsences().subscribe({
      next: (data) => {
        this.absences = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }
}
