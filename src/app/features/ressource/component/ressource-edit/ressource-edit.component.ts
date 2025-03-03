import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RessourceService } from '../../service/ressource.service';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
import { User } from '../../../users/models/user';
import { UserService } from '../../../users/services/user.service';
import { UserAdminService } from '../../../../admin/users/services/user-admin.service';

@Component({
  selector: 'app-ressource-edit',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, BackgroundAnimationComponent],
  templateUrl: './ressource-edit.component.html',
  styleUrls: []
})
export class RessourceEditComponent implements OnInit {
  ressourceForm: FormGroup;
  isEditing = false;
  loading = false;
  error: string | null = null;
  teachers: User[] = []; 

  constructor(
    private fb: FormBuilder,
    private ressourceService: RessourceService,
    private router: Router,
    private route: ActivatedRoute,
    private userService: UserService,
    private userAdminService: UserAdminService,
  ) {
    this.ressourceForm = this.fb.group({
      code: ['', Validators.required],
      nom: ['', Validators.required],
      description: [''],
      heuresCM: [0, [Validators.required, Validators.min(0)]],
      heuresTD: [0, [Validators.required, Validators.min(0)]],
      heuresTP: [0, [Validators.required, Validators.min(0)]],
      maquetteId: [null, Validators.required],
      teacherId: [null]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('idRessource');
    if (id) {
      this.isEditing = true;
      this.loadRessource(+id);
    }
    this.userService.getUsersByRole('TEACHER').subscribe({
      next: (data) => {
        this.teachers = data;
      },
      error: (err) => {
        console.error("Erreur lors du chargement des enseignants", err);
      }
    });
  }

  loadRessource(id: number): void {
    this.loading = true;
    this.error = null;

    this.ressourceService.getOne(id).subscribe({
      next: (ressource) => {
        if (ressource) {
          this.ressourceForm.patchValue(ressource);
          if (ressource.affectations && ressource.affectations.length > 0) {
            this.ressourceForm.patchValue({
              teacherId: ressource.affectations[0].enseignant?.id || null
            });
          }
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la ressource';
        this.loading = false;
        console.error('Erreur lors du chargement :', err);
      }
    });
  }

  onSubmit(): void {
    if (this.ressourceForm.valid) {
      this.loading = true;
      const ressourceData = this.ressourceForm.value;
      const id = +this.route.snapshot.paramMap.get('idRessource')!;
      console.log("oiughoi",ressourceData );

      this.ressourceService.update(id, ressourceData).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/planning']);
        },
        error: (err) => {
          this.loading = false;
          this.error = 'Erreur lors de la mise à jour de la ressource';
          console.error('Erreur lors de la mise à jour :', err);
        }
      });
    }
  }
}
