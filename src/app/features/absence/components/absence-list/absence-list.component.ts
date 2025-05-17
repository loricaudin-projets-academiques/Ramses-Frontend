import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbsenceService } from '../../service/absence.service';
import { Absence, AbsenceStatus } from '../../models/absence.model';
import { RouterModule } from '@angular/router';
import { User } from '../../../users/models/user';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { AbsenceComponent } from '../absence/absence.component';
import { AccessService } from 'app/features/users/services/access.service';

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [CommonModule, RouterModule, AbsenceComponent],
  templateUrl: './absence-list.component.html',
})
export class AbsenceListComponent implements OnInit {
  absences: Absence[] = [];
  loading = false;
  error: string | null = null;
  user!: User;
  protected readonly Role = Role;
  nbAbsencesInjustifies = 0;
  constructor(
    private absenceService: AbsenceService,
    private userService: UserService,
    public accessService: AccessService
  ) {}

  ngOnInit(): void {
    this.userService.currentUser$
      .pipe(filter((user) => user !== null))
      .subscribe((user) => {
        this.user = user;
        // Admin
        this.accessService
          .checkPermission(user.id, '')
          .subscribe((hasAccess) => {
            if (!hasAccess) {
              this.loadAbsencesByUser(this.user.id);
            } else {
              this.loadAbsences();
            }
          });
      });
  }

  onDelete(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      console.log('uyguy', this.absenceService.deleteAbsence(id));
      this.absenceService.deleteAbsence(id).subscribe({
        next: () => {
          this.absences = this.absences.filter((r) => r.id !== id);
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        },
      });
    }
  }

  refreshAbsences(): void {
    this.absenceService.getAllAbsences().subscribe({
      next: (absences) => {
        this.absences = absences;
      },
      error: (error) => {
        console.error('Erreur lors du rafraîchissement des absences :', error);
      },
    });
  }
  loadAbsencesByUser(userId: string): void {
    this.loading = true;
    this.absenceService.getAbsencesByUserId(userId).subscribe({
      next: (data) => {
        this.absences = data;

        this.absences.forEach((absence) => {
          if (
            absence.status === AbsenceStatus.EN_ATTENTE ||
            absence.status === AbsenceStatus.REJETEE
          ) {
            this.nbAbsencesInjustifies += 1;
          }
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des absences';
        this.loading = false;
        console.error('Erreur:', err);
      },
    });
  }

  loadAbsences(): void {
    this.loading = true;
    this.absenceService.getAllAbsences().subscribe({
      next: (data) => {
        this.absences = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        this.loading = false;
        console.error('Erreur:', err);
      },
    });
  }

  onChecked(): void {
    const checkboxs = document.querySelectorAll(
      '[name="selectCheckABS"]'
    ) as NodeListOf<HTMLInputElement>;
    console.log('couin');
    let isChecked = false;
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true;
      }
    });
    const buttonValid = document.getElementById('AdminABSSelectionValidButton');
    const buttonRefuse = document.getElementById(
      'AdminABSSelectionRefuseButton'
    );
    const buttonDel = document.getElementById('AdminABSSelectionDeleteButton');
    if (isChecked) {
      buttonValid?.removeAttribute('hidden');
      buttonRefuse?.removeAttribute('hidden');
      buttonDel?.removeAttribute('hidden');
    } else {
      buttonValid?.setAttribute('hidden', 'true');
      buttonRefuse?.setAttribute('hidden', 'true');
      buttonDel?.setAttribute('hidden', 'true');
    }
  }
}
