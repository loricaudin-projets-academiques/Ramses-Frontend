import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RessourceService } from '../../service/ressource.service';
import { MaquetteService } from '../../../maquette/service/maquette.service'; 
import { Maquette } from '../../../maquette/models/maquette.model'; 
import { User } from '../../../users/models/user';
import { UserAdminService } from '../../../../admin/users/services/user-admin.service';
@Component({
  selector: 'app-ressource-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './ressource-form.component.html',
  styleUrls: []
})
export class RessourceFormComponent implements OnInit {
  ressourceForm: FormGroup;
  isEditing = false;
  loading = false;
  error: string | null = null;
  maquettes: Maquette[] = [];
  teachers: User[] = [];
  maquette?: Maquette;
  disabled = false;

  constructor(
    private fb: FormBuilder,
    private ressourceService: RessourceService,
    private router: Router,
    private route: ActivatedRoute,
    private maquetteService: MaquetteService,
  ) {
 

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
        // Vérification si un maquetteId est présent dans l'URL
        const maquetteId = this.route.snapshot.paramMap.get('maquetteId');
        const isEditRoute = this.route.snapshot.url.some(segment => segment.path === 'edit');

        if (maquetteId && isEditRoute) {
          this.isEditing = true;
        }
        if(maquetteId){
          this.loadMaquette(+maquetteId);
          if(!this.isEditing){
            this.disabled = true;
            this.ressourceForm.get('maquetteId')?.disable();
          }
        }else {
          // Si aucun maquetteId, on assigne une valeur vide par défaut
          this.ressourceForm.patchValue({
            maquetteId: '' // Affiche la valeur par défaut "-- Sélectionnez une maquette --"
          });
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement des maquettes:', err);
        this.error = 'Erreur lors du chargement des maquettes';
      }
    });

  
    const ressourceId = this.route.snapshot.paramMap.get('ressourceId');
    if (ressourceId) {
      this.isEditing = true;
      this.loadRessource(+ressourceId);
    }
  }
  
  loadMaquette(id: number): void {
    this.loading = true;
    this.maquetteService.getOne(id).subscribe({
      next: (data) => {
        this.loading = false;
        this.maquette = data;
        // Assigner la maquette récupérée au formulaire
        this.ressourceForm.patchValue({
          maquetteId: this.maquette.id
        });
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la maquette';
        this.loading = false;
        console.error('Erreur:', err);
      }
    })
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
          this.router.navigate(['/ressource']);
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
