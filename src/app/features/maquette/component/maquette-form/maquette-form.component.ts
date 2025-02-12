import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaquetteService } from '../../service/maquette.service';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';

@Component({
  selector: 'app-maquette-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule,BackgroundAnimationComponent],
  templateUrl: './maquette-form.component.html',
  styleUrls: []
})
export class MaquetteFormComponent implements OnInit {
  maquetteForm: FormGroup;
  isEditing = false;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private maquetteService: MaquetteService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.maquetteForm = this.fb.group({
      annee: ['', Validators.required],
      formation: ['', Validators.required],
      semestre: ['', [Validators.required, Validators.min(1), Validators.max(6)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditing = true;
      this.loadMaquette(+id);
    }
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

  onSubmit(): void {
    if (this.maquetteForm.valid) {
      this.loading = true;
      const maquetteData = this.maquetteForm.value;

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