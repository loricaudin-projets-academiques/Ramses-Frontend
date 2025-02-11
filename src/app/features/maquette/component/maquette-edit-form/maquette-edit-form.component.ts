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
  templateUrl: './maquette-edit-form.component.html',
  styleUrls: []
})
export class MaquetteEditFormComponent implements OnInit {
  maquetteEditForm: FormGroup;
  isEditing = false;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private maquetteService: MaquetteService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.maquetteEditForm = this.fb.group({
      annee: ['', Validators.required],
      formation: ['', Validators.required],
      semestre: ['', [Validators.required, Validators.min(1), Validators.max(6)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('maquetteId'); // Récupération de l'ID
    if (id) {
      this.isEditing = true;
      this.loadMaquette(+id); // Charger les données pour cet ID
    } else {
      // Si aucun ID n'est présent, vous pouvez définir des valeurs par défaut ici
      this.maquetteEditForm.patchValue({
        annee: '2024-2025',
        formation: 'test',
        semestre: 1
      });
    }
  }
  
  loadMaquette(id: number): void {
    this.loading = true;
    this.error = null; // Réinitialiser les erreurs au début du chargement
  
    this.maquetteService.getOne(id).subscribe({
      next: (maquette) => {
        if (maquette) {
          this.maquetteEditForm.patchValue(maquette); // Remplir le formulaire
        }
        this.loading = false; // Fin du chargement
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la maquette';
        this.loading = false;
        console.error('Erreur lors du chargement :', err);
      }
    });
  }
  
  onSubmit(): void {
    if (this.maquetteEditForm.valid) {
      this.loading = true; // Démarrer l'indicateur de chargement
      const maquetteData = this.maquetteEditForm.value; // Récupérer les données du formulaire

    const id = +this.route.snapshot.paramMap.get('maquetteId')!; // Récupérer l'ID
    console.log("onSubmit", id);
    this.maquetteService.update(id, maquetteData).subscribe({
        next: () => {
            this.loading = false; // Arrêter l'indicateur de chargement
            this.router.navigate(['/ressource']); // Rediriger après succès
        },
        error: (err) => {
            this.loading = false; // Arrêter l'indicateur de chargement
            this.error = 'Erreur lors de la mise à jour de la maquette'; // Afficher une erreur
            console.error('Erreur lors de la mise à jour :', err);
        }
    });
    }
  }  
}