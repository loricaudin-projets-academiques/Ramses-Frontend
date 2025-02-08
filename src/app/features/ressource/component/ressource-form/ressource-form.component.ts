import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RessourceService } from '../../service/ressource.service';
import { Ressource } from '../../models/ressource.model';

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
 maquetteId: number;

 constructor(
   private fb: FormBuilder,
   private ressourceService: RessourceService,
   private router: Router,
   private route: ActivatedRoute
 ) {
   this.maquetteId = +this.route.snapshot.paramMap.get('id')!;
   console.log('🔍 maquetteId récupéré :', this.maquetteId);
   this.ressourceForm = this.fb.group({
     code: ['', Validators.required],
     nom: ['', Validators.required],
     description: [''],
     heuresCM: [0, [Validators.required, Validators.min(0)]],
     heuresTD: [0, [Validators.required, Validators.min(0)]],
     heuresTP: [0, [Validators.required, Validators.min(0)]],
     maquetteId: [this.maquetteId]
   });
 }

 ngOnInit(): void {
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
         this.router.navigate(['/ressources/maquettes', this.maquetteId, 'ressources']);
       },
       error: (err) => {
         this.error = 'Erreur lors de l\'enregistrement';
         this.loading = false;
         console.error("❌ Erreur backend :", err);
       }
     });
   }
   console.warn("⚠️ Formulaire invalide !");
 }
}