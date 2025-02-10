import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RessourceService } from '../../service/ressource.service';
import { MaquetteService } from '../../../maquette/service/maquette.service'; 
import { Maquette } from '../../../maquette/models/maquette.model'; 
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
@Component({
  selector: 'app-ressource-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, BackgroundAnimationComponent],
  templateUrl: './ressource-form.component.html',
  styleUrls: []
})
export class RessourceFormComponent implements OnInit {
  ressourceForm: FormGroup;
  isEditing = false;
  loading = false;
  error: string | null = null;
  maquettes: Maquette[] = [];

  constructor(
    private fb: FormBuilder,
    private ressourceService: RessourceService,
    private router: Router,
    private route: ActivatedRoute,
    private maquetteService: MaquetteService
  ) {
    // Vous pouvez, si besoin, récupérer d'autres paramètres de l'URL (par exemple pour le mode édition)
    // Ici, on initialise simplement le champ maquetteId à null (l'utilisateur devra le choisir)
    this.ressourceForm = this.fb.group({
      code: ['', Validators.required],
      nom: ['', Validators.required],
      description: [''],
      heuresCM: [0, [Validators.required, Validators.min(0)]],
      heuresTD: [0, [Validators.required, Validators.min(0)]],
      heuresTP: [0, [Validators.required, Validators.min(0)]],
      maquetteId: [null, Validators.required]
    });
  }

  ngOnInit(): void {

    this.maquetteService.findAll().subscribe({
      next: (data: Maquette[]) => {
        this.maquettes = data;
        console.log("jgf",data)
      },
      error: (err: any) => {
        console.error('Erreur lors du chargement des maquettes:', err);
        this.error = 'Erreur lors du chargement des maquettes';
      }
    });

    // Si vous avez un mode édition et que l'ID de la ressource est passé dans l'URL, chargez la ressource
    const ressourceId = this.route.snapshot.paramMap.get('ressourceId');
    if (ressourceId) {
      this.isEditing = true;
      this.loadRessource(+ressourceId);
    }
  }

  loadRessource(id: number): void {
    this.loading = true;
    this.ressourceService.getOne(id).subscribe({
      next: (ressource) => {
        this.ressourceForm.patchValue(ressource);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la ressource';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.ressourceForm.valid) {
      this.loading = true;
      const ressourceData = this.ressourceForm.value;
      console.log("🔍 Données envoyées :", ressourceData);

      const request = this.isEditing
        ? this.ressourceService.update(+this.route.snapshot.paramMap.get('ressourceId')!, ressourceData)
        : this.ressourceService.create(ressourceData);

      request.subscribe({
        next: () => {
          console.log("✅ Ressource enregistrée avec succès !");
          this.router.navigate(['/ressource']); // redirigez selon vos besoins
        },
        error: (err) => {
          this.error = 'Erreur lors de l\'enregistrement';
          this.loading = false;
          console.error("❌ Erreur backend :", err);
        }
      });
    } else {
      console.warn("⚠️ Formulaire invalide !");
    }
  }
}
