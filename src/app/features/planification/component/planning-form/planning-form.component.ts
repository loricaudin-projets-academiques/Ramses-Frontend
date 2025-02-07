import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
    this.semaine = +this.route.snapshot.paramMap.get('semaine')!;
    
    this.planificationForm = this.fb.group({
      nbHeuresCM: [0, [Validators.required, Validators.min(0)]],
      nbHeuresTD: [0, [Validators.required, Validators.min(0)]],
      nbHeuresTP: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    const ressourceId = this.route.snapshot.paramMap.get('ressourceId');
    if (ressourceId) {
      this.loadRessource(+ressourceId);
      this.loadPlanification(+ressourceId, this.semaine);
    }
  }

  loadRessource(id: number): void {
    this.ressourceService.getOne(id).subscribe({
      next: (data) => {
        this.ressource = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la ressource';
        console.error('Erreur:', err);
      }
    });
  }

  loadPlanification(ressourceId: number, semaine: number): void {
    this.planificationService.getByRessource(ressourceId).subscribe({
      next: (planifications) => {
        const planification = planifications.find(p => p.semaine === semaine);
        if (planification) {
          this.planificationForm.patchValue({
            nbHeuresCM: planification.nbHeuresCM,
            nbHeuresTD: planification.nbHeuresTD,
            nbHeuresTP: planification.nbHeuresTP
          });
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la planification';
        console.error('Erreur:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.planificationForm.valid) {
      this.loading = true;
      const planificationData = {
        ...this.planificationForm.value,
        ressourceId: this.ressource?.id,
        semaine: this.semaine
      };

      this.planificationService.create(planificationData).subscribe({
        next: () => {
          this.router.navigate(['/planning']);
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