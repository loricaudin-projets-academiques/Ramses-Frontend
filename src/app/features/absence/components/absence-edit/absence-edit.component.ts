import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AbsenceService } from '../../service/absence.service';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
import { Absence } from '../../models/absence.model';
import { Motif } from '../../models/Motif';

@Component({
  selector: 'app-absence-edit',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './absence-edit.component.html',
  styleUrls: [],
})
export class AbsenceEditComponent implements OnInit {
  absenceForm: FormGroup;
  loading = false;
  error: string | null = null;
  absenceId!: number;

  constructor(
    private fb: FormBuilder,
    private absenceService: AbsenceService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Définissez ici les contrôles de votre formulaire selon le modèle Absence
    this.absenceForm = this.fb.group({
      userId: [null, Validators.required],
      userRole: [null, Validators.required],
      dateDebut: [null, Validators.required],
      dateFin: [null, Validators.required],
      motif: [null, Validators.required],
      justificatif: [''],
      status: ['PENDING', Validators.required],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.absenceId = +id;
      this.loadAbsence(this.absenceId);
    }
  }

  loadAbsence(id: number): void {
    this.loading = true;
    this.absenceService.getAbsenceById(id).subscribe({
      next: (absence) => {
        if (absence) {
          // Convertir les dates au format YYYY-MM-DD
          const formattedDateDebut = new Date(absence.dateDebut)
            .toISOString()
            .substring(0, 10);
          const formattedDateFin = new Date(absence.dateFin)
            .toISOString()
            .substring(0, 10);
          this.absenceForm.patchValue({
            ...absence,
            dateDebut: formattedDateDebut,
            dateFin: formattedDateFin,
          });
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = "Erreur lors du chargement de l'absence";
        this.loading = false;
        console.error(err);
      },
    });
  }

  onSubmit(): void {
    if (this.absenceForm.valid) {
      this.loading = true;
      const absenceData = this.absenceForm.value;
      // Combinez l'ID de l'absence avec les données du formulaire
      const updatedAbsence: Absence = { id: this.absenceId, ...absenceData };
      this.absenceService.updateAbsence(updatedAbsence).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/absences']);
        },
        error: (err) => {
          this.error = "Erreur lors de la mise à jour de l'absence";
          this.loading = false;
          console.error(err);
        },
      });
    }
  }
}
