import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RessourceService } from '../../service/ressource.service';
import { Ressource } from '../../../ressource/models/ressource.model';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';

@Component({
  selector: 'app-ressource-edit',
  templateUrl: './ressource-edit.component.html',
  standalone : true,
  imports : [BackgroundAnimationComponent],
  styleUrls: []
})
export class RessourceEditComponent implements OnInit {
  ressourceForm!: FormGroup;
  idRessource!: number;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private ressourceService: RessourceService
  ) {}

  ngOnInit(): void {
    // Récupère le paramètre "idRessource" depuis l'URL
    this.idRessource = +this.route.snapshot.paramMap.get('idRessource')!;
    this.initForm();
    this.loadRessource();
  }

  cancel(): void {
    this.router.navigate(['/ressource']);
  }  

  initForm(): void {
    this.ressourceForm = this.fb.group({
      code: ['', Validators.required],
      nom: ['', Validators.required],
      heuresCM: [0, Validators.required],
      heuresTD: [0, Validators.required],
      heuresTP: [0, Validators.required]
    });
  }

  loadRessource(): void {
    this.loading = true;
    this.ressourceService.getOne(this.idRessource).subscribe({
      next: (ressource: Ressource) => {
        this.ressourceForm.patchValue(ressource);
        this.loading = false;
      },
      error: (err) => {
        console.log(err);
        this.error = "Erreur lors du chargement de la ressource";
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.ressourceForm.invalid) {
      return;
    }
    this.loading = true;
    this.ressourceService.update(this.idRessource, this.ressourceForm.value).subscribe({
      next: (_updatedRessource: Ressource) => {
        this.loading = false;
        this.router.navigate(['/ressource']);
      },
      error: (err) => {
        console.log(err);
        this.error = "Erreur lors de la mise à jour de la ressource";
        this.loading = false;
      }
    });
  }
}
