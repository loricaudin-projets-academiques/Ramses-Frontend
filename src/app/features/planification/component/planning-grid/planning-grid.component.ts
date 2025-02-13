import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { PlanificationService } from '../../service/planification.service';
import { RessourceService } from '../../../ressource/service/ressource.service';
import { Ressource } from '../../../ressource/models/ressource.model';
import { Planification } from '../../models/planification.model';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
import { MaquetteService } from '../../../maquette/service/maquette.service';
import { finalize } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { ActivatedRoute } from '@angular/router';
import { UserAdminService } from '../../../../admin/users/services/user-admin.service';
import { User } from '../../../users/models/user';
import { Route } from '@angular/router';
import { Role } from '../../../users/models/role';
import { PersonalDataRgpdModel } from '../../../rgpd/models/personel-data-rgpd.model';
import { PersonelDataService } from '../../../rgpd/services/personel-data/personel-data.service';
import { Subscription } from 'rxjs';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-planning-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BackgroundAnimationComponent],
  templateUrl: './planning-grid.component.html',
  styleUrls: []
})
export class PlanningGridComponent implements OnInit {
  personalData !: PersonalDataRgpdModel;
  teacherId!: number;
  planifications: Planification[] = [];
  ressources: Ressource[] = [];
  semaines: number[] = Array.from({ length: 30 }, (_, i) => i + 1); // 30 semaines par défaut
  loading = false;
  error: string | null = null;
  subsrciptionIdUser !: Subscription;
  selectedSemaine = 1;
  user !: User;
  protected readonly Role = Role;
  @Input() currentUser: User | null = null;
  maquettes: any[] = [];
  selectedMaquette: number | null = null;

  constructor(
    private personelDataService: PersonelDataService,
    private planificationService: PlanificationService,
    private ressourceService: RessourceService,
    private maquetteService: MaquetteService,
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService,
    private userService : UserService
  ) {}

  ngOnInit(): void {
    this.userService.currentUser$.pipe(
            filter(user => user !== null)
          ).subscribe(user => {
            this.user = user; 
            console.log("User : " + user.role)
          });

    const teacherIdParam = this.route.snapshot.paramMap.get('teacherId');
    if (teacherIdParam) {
     
      this.teacherId = +teacherIdParam;
      this.loadResourcesByTeacher(this.teacherId);
    } else {
    
      this.loadMaquettes();
    }
    this.loadPlanifications(this.selectedSemaine);
  }

  loadResourcesByTeacher(teacherId: number): void {
    this.ressourceService.getResourcesByTeacher(teacherId).subscribe({
      next: (data) => {
        this.ressources = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        console.error('Erreur:', err);
      }
    });
  }

  loadRessources(): void {
    this.ressourceService.getAll().subscribe({
      next: (data) => {
        this.ressources = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        console.error('Erreur:', err);
      }
    });
  }

  loadMaquettes(): void {
    this.maquetteService.getAll().subscribe({
      next: (data) => {
        this.maquettes = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des maquettes';
        console.error('Erreur:', err);
      }
    });
  }

  loadResourcesByMaquette(maquetteId: number): void {
    this.ressourceService.getByMaquette(maquetteId).subscribe({
      next: (data) => {
        this.ressources = data;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources par maquette';
        console.error('Erreur:', err);
      }
    });
  }

  onMaquetteChange(): void {
    if (this.selectedMaquette !== null) {
      this.loadResourcesByMaquette(this.selectedMaquette);
    }
  }

  loadPlanifications(semaine: number): void {
    this.loading = true;
    this.planificationService.getBySemaine(semaine).subscribe({
      next: (data) => {
        this.planifications = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des planifications';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  onSemaineChange(semaine: number): void {
    this.selectedSemaine = semaine;
    this.loadPlanifications(semaine);
  }

  getRessourcePlanification(ressourceId: number): Planification | undefined {
    return this.planifications.find(p => p.ressourceId === ressourceId);
  }

  getHeuresTotal(planification: Planification): number {
    return planification.nbHeuresCM + planification.nbHeuresTD + planification.nbHeuresTP;
  }

  deletePlanification(ressourceId: number): void {
    const planification = this.getRessourcePlanification(ressourceId);
    if (!planification) {
      alert("Aucune planification trouvée pour cette ressource.");
      return;
    }

    if (!confirm("Êtes-vous sûr de vouloir supprimer cette planification ?")) {
      return;
    }

    this.error = null;
    this.loading = true;

    this.planificationService.delete(planification.id)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: () => {
          this.loadPlanifications(this.selectedSemaine);
        },
        error: (err) => {
          this.error = "Erreur lors de la suppression de la planification";
          console.error("Erreur:", err);
        }
      });
  }

  onEditRessource(ressource: Ressource): void {
    // Navigue vers le composant ressource-edit en passant l'id de la ressource dans l'URL
    this.router.navigate(['/ressource/edit', ressource.id]);
  }

  deleteRessource(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      this.ressourceService.delete(id).subscribe({
        next: () => {
          this.ressources = this.ressources.filter(r => r.id !== id);
        },
        error: err => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        }
      });
    }
  }
}
