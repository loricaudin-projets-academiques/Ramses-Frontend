import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { PlanificationService } from '../../service/planification.service';
import { RessourceService } from '../../../ressource/service/ressource.service';
import { Ressource } from '../../../ressource/models/ressource.model';

@Component({
  selector: 'app-planning-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './planning-form.component.html',
  styleUrls: []
})
export class PlanningFormComponent implements OnInit {
  planificationForm: FormGroup;
  ressource: Ressource | null = null;
  semaine: number;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private planificationService: PlanificationService,
    private ressourceService: RessourceService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    // Récupération de la semaine depuis l'URL (on suppose qu'elle est toujours présente)
    this.semaine = +this.route.snapshot.paramMap.get('semaine')!;

    // Création du formulaire avec des valeurs par défaut et validations
    this.planificationForm = this.fb.group({
      nbHeuresCM: [0, [Validators.required, Validators.min(0)]],
      nbHeuresTD: [0, [Validators.required, Validators.min(0)]],
      nbHeuresTP: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    const ressourceId = this.route.snapshot.paramMap.get('ressourceId');
    if (ressourceId) {
      const id = +ressourceId;
      this.loadRessource(id);
      this.loadPlanification(id, this.semaine);
    }
  }

  private loadRessource(id: number): void {
    this.ressourceService.getOne(id).subscribe({
      next: data => this.ressource = data,
      error: err => {
        this.error = 'Erreur lors du chargement de la ressource';
        console.error('Erreur:', err);
      }
    });
  }

  private loadPlanification(ressourceId: number, semaine: number): void {
    this.planificationService.getByRessource(ressourceId).subscribe({
      next: planifications => {
        const planification = planifications.find(p => p.semaine === semaine);
        if (planification) {
          this.planificationForm.patchValue({
            nbHeuresCM: planification.nbHeuresCM,
            nbHeuresTD: planification.nbHeuresTD,
            nbHeuresTP: planification.nbHeuresTP
          });
        }
      },
      error: err => {
        this.error = 'Erreur lors du chargement de la planification';
        console.error('Erreur:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.planificationForm.invalid) {
      return;
    }
    this.loading = true;
    const planificationData = {
      ...this.planificationForm.value,
      ressourceId: this.ressource?.id,
      semaine: this.semaine
    };

    this.planificationService.create(planificationData)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: () => this.router.navigate(['/planning']),
        error: err => {
          this.error = 'Erreur lors de l\'enregistrement';
          console.error('Erreur:', err);
        }
      });
  }

  // Getters pour accéder facilement aux contrôles du formulaire dans le template (optionnel)
  get nbHeuresCM() { return this.planificationForm.get('nbHeuresCM'); }
  get nbHeuresTD() { return this.planificationForm.get('nbHeuresTD'); }
  get nbHeuresTP() { return this.planificationForm.get('nbHeuresTP'); }
}