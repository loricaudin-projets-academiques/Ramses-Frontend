import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AbsenceService } from '../../service/absence.service';
import { Field } from '../../../../shared/components/common-form/models/field';
import { Absence } from '../../models/absence.model';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [CommonModule, BackgroundAnimationComponent, RouterModule],
  templateUrl: './absence-list.component.html',
})
export class AbsenceListComponent implements OnInit {
  absenceForm: FormGroup;
  submitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  fields: Field[] = [];
  absences: Absence[] = [];
  error: string | null = null;
  loading = false;

  constructor(private fb: FormBuilder, private absenceService: AbsenceService) {
    this.absenceForm = this.fb.group({});
  }

  ngOnInit(): void {
    this.loadAbsences();
  }

  loadAbsences(): void {
    this.loading = true;
    this.absenceService.getAllAbsences().subscribe({
      next: (data) => {
        this.absences = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des absences';
        console.error('Erreur:', err);
        this.loading = false;
      },
    });
  }

  deleteAbsence(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette absence ?')) {
      /*this.absenceService.delete(id).subscribe({
        next: () => {
          this.absences = this.absences.filter((absence) => absence.id !== id);
        },
        error: (err: any) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        },
      });*/
    }
  }
}
