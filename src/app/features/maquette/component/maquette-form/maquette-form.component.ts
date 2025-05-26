import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaquetteService } from '../../service/maquette.service';
import { YearService } from 'app/services/year/year.service';
import { Year } from 'app/features/year/year';
import { SemesterService } from 'app/services/semester/semester.service';
import { Semester } from 'app/features/semester/semester';

@Component({
  selector: 'app-maquette-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './maquette-form.component.html',
  styleUrls: []
})
export class MaquetteFormComponent implements OnInit {
  maquetteForm: FormGroup;
  isEditing = false;
  loading = false;
  error: string | null = null;
  years: Year[] = [];
  semesters: Semester[] = [];
  year: Year | null = null;
  semester: Semester | null = null;

  constructor(
    private fb: FormBuilder,
    private maquetteService: MaquetteService,
    private router: Router,
    private route: ActivatedRoute,
    private yearService: YearService,
    private semesterService: SemesterService
  ) {
    this.maquetteForm = this.fb.group({
      annee: ['', Validators.required],
      formation: ['', Validators.required],
      semestre: ['', [Validators.required, Validators.min(1), Validators.max(6)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('maquetteId');
    if (id) {
      this.isEditing = true;
      this.loadMaquette(+id);
    }
    this.loadYears();
    this.loadSemesters();
  }

  loadMaquette(id: number): void {
    this.loading = true;
    this.maquetteService.getOne(id).subscribe({
      next: (maquette) => {
        this.maquetteForm.patchValue(maquette);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la maquette';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  loadYear(id: number): void {
    this.yearService.getOne(id).subscribe({
      next: (data) => {
        this.year = data;
      },
      error: (err) => {
        this.error = 'Erruer lors du chargement de l\'année';
        console.log('Erreur : ', err);
      }
    })
  }

  loadYears(): void {
    this.loading = true;
    this.yearService.getAll().subscribe({
      next: (data) => {
        this.years = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des années';
        this.loading = false;
        console.error('Erreur: ', err);
      }
    });
  }

  loadSemesters(): void {
    this.loading = true;
    this.semesterService.getAll().subscribe({
      next: (data) => {
        this.semesters = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des semestres';
        this.loading = false;
        console.error('Erreur: ', err);
      }
    });
  }

  onSubmit(): void {
    if (this.maquetteForm.valid) {
      this.loading = true;
      console.log(this.maquetteForm.value)
      const maquetteData = {
        annee_id: this.maquetteForm.value.annee.id,
        formation: this.maquetteForm.value.formation,
        semestre_id: this.maquetteForm.value.semestre.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      console.log(maquetteData)

      const request = this.isEditing
        ? this.maquetteService.update(+this.route.snapshot.paramMap.get('id')!, maquetteData)
        : this.maquetteService.create(maquetteData);

      request.subscribe({
        next: () => {
          this.router.navigate(['/ressource']);
        },
        error: (err) => {
          this.error = 'Erreur lors de l\'enregistrement';
          this.loading = false;
          console.error('Erreur:', err);
        }
      });
    }
  }
}