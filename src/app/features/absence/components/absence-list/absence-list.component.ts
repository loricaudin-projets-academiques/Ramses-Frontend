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
