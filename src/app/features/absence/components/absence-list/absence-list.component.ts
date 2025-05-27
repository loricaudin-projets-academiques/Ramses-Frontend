import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AbsenceService } from '../../service/absence.service';
import { Absence, AbsenceStatus } from '../../models/absence.model';
import { RouterModule } from '@angular/router';
import { User } from '../../../users/models/user';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { DialogMultiSuppressionAbsenceComponent } from '../dialog-multi-suppression-absence/dialog-multi-suppression-absence.component';
import { AbsenceComponent } from '../absence/absence.component';
import { AccessEnum } from 'app/features/users/models/access.enum';
import { AccessService } from 'app/features/users/services/access.service';
import { Role } from 'app/features/users/models/role';

interface FilterCriteria {
  id: string;
  field: string;
  value: string;
  label: string;
}

interface FilterableField {
  value: string;
  label: string;
}

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [CommonModule, RouterModule, AbsenceComponent, FormsModule],
  templateUrl: './absence-list.component.html',
})
export class AbsenceListComponent implements OnInit {
  absences: Absence[] = [];
  filteredAbsences: Absence[] = [];
  loading = false;
  error: string | null = null;
  user!: User;
  protected readonly role: Role | undefined;
  nbAbsencesInjustifies: number = 0;
  AccessEnum = AccessEnum;

  filters: FilterCriteria[] = [];
  showAddFilter = false;
  newFilter = {
    field: '',
    value: '',
  };

  filterableFields: FilterableField[] = [
    { value: 'user.firstName', label: 'Prénom utilisateur' },
    { value: 'user.lastName', label: 'Nom utilisateur' },
    { value: 'user.group.name', label: 'Groupe utilisateur' },
    { value: 'status', label: 'Statut' },
  ];

  constructor(
    private absenceService: AbsenceService,
    private userService: UserService,
    public accessService: AccessService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.userService.currentUser$
      .pipe(filter((user) => user !== null))
      .subscribe((user) => {
        this.user = user;
        // Admin
        this.accessService
          .checkPermission(user.id, AccessEnum.default)
          .subscribe((hasAccess) => {
            if (!hasAccess) {
              this.loadAbsencesByUser(this.user.id);
            } else {
              this.loadAbsences();
            }
          });
      });
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  // Appliquer les filtres
  private applyFilters(): void {
    let result = [...this.absences];

    // Appliquer les filtres sauvegardés
    result = result.filter((absence) => {
      return this.filters.every((filter) => {
        const fieldValue = this.getNestedValue(absence, filter.field);
        console.log(fieldValue);
        if (fieldValue === undefined || fieldValue === null) return false;

        const stringValue = String(fieldValue).toLowerCase();
        console.log(stringValue);
        const filterValue = filter.value.toLowerCase();
        console.log(filterValue);
        return stringValue.includes(filterValue);
      });
    });

    // Appliquer le filtre en cours de saisie si présent
    if (this.newFilter.field && this.newFilter.value.trim()) {
      result = result.filter((absence) => {
        const fieldValue = this.getNestedValue(absence, this.newFilter.field);
        if (fieldValue === undefined || fieldValue === null) return false;

        const stringValue = String(fieldValue).toLowerCase();
        const filterValue = this.newFilter.value.toLowerCase();

        return stringValue.includes(filterValue);
      });
    }

    this.filteredAbsences = result;
  }

  // Gestion des filtres
  onFieldChange(): void {
    this.newFilter.value = '';
    this.applyFilters();
  }

  onFilterValueChange(): void {
    this.applyFilters();
  }

  addFilter(): void {
    if (this.newFilter.field && this.newFilter.value.trim()) {
      const fieldConfig = this.filterableFields.find(
        (f) => f.value === this.newFilter.field
      );

      const filter: FilterCriteria = {
        id: Date.now().toString(),
        field: this.newFilter.field,
        value: this.newFilter.value.trim(),
        label: `${fieldConfig?.label}: "${this.newFilter.value.trim()}"`,
      };

      this.filters.push(filter);
      this.newFilter = { field: '', value: '' };
      this.showAddFilter = false;
      this.applyFilters();
    }
  }

  removeFilter(filterId: string): void {
    this.filters = this.filters.filter((f) => f.id !== filterId);
    this.applyFilters();
  }

  clearAllFilters(): void {
    this.filters = [];
    this.newFilter = { field: '', value: '' };
    this.applyFilters();
  }

  cancelAddFilter(): void {
    this.showAddFilter = false;
    this.newFilter = { field: '', value: '' };
    this.applyFilters();
  }

  getFieldLabel(fieldValue: string): string {
    return (
      this.filterableFields.find((f) => f.value === fieldValue)?.label || ''
    );
  }

  onDelete(id: number): void {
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
        this.filteredAbsences = data;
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

  onValidSelection() {
    const checkboxs = document.querySelectorAll(
      '[name="selectCheckABS"]'
    ) as NodeListOf<HTMLInputElement>;
    let isChecked = false;
    const checked = new Array<Absence>();
    let iteration = 0;
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true;
        /*if(this.absences[iteration].status==="UNJUSTIFIED"){
          window.confirm("j'aime l'oignon")
        }*/
        checked.push(this.absences[iteration]);
      }
      iteration += 1;
    });
    if (checked) {
      checked.forEach((absence) => {
        console.log(absence.id);
        const retour = this.absenceService.approveAbsence(absence.id!);
        if (!retour) {
          window.alert('erreur lors de la validation');
        }
      });
    }
    this.refreshAbsences();
    console.log(checked);
  }

  onDeleteSelection() {
    const checkboxs = document.querySelectorAll(
      '[name="selectCheckABS"]'
    ) as NodeListOf<HTMLInputElement>;
    console.log('');
    let isChecked = false;
    let popupactivation = false;
    const checked = new Array<Absence>();
    let iteration = 0;
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true;
        if (
          this.absences[iteration].status === 'UNJUSTIFIED' ||
          this.absences[iteration].status === 'JUSTIFIED'
        ) {
          popupactivation = true;
        }
        checked.push(this.absences[iteration]);
      }
      iteration += 1;
    });
    if (isChecked) {
      if (popupactivation) {
        const list = checked.filter(
          (absence) =>
            absence.status == 'UNJUSTIFIED' || absence.status == 'JUSTIFIED'
        );
        console.log(list);
        this.openDialog(list, checked);
      } else {
        this.deleteMultiple(checked);
      }
    }
    //this.refreshAbsences()
  }
  openDialog(absencelist: Absence[], absencestodelete: Absence[]): void {
    const dialogRef = this.dialog.open(DialogMultiSuppressionAbsenceComponent, {
      data: { absences: absencelist },
    });
    console.log('banane');
    dialogRef.afterClosed().subscribe((result) => {
      console.log(result);
      if (result === true) {
        this.deleteMultiple(absencestodelete);
      }
    });
    console.log('banane');
  }

  deleteMultiple(absencelist: Absence[]) {
    absencelist.forEach((absence) => {
      console.log(absence.id);
      this.onDelete(absence.id!);
    });
  }
}
