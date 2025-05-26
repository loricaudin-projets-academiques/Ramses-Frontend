import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Group } from '../../../groups/models/group';
import { GroupAdminService } from '../../../../admin/groups/services/group-admin.service';
import { UserService } from '../../../users/services/user.service';
import { RoleService } from '../../../users/services/roles.service';
import { filter, switchMap } from 'rxjs';
import { ConfirmationModalComponent } from '../confirmation-modal/confirmation-modal.component';
import { DatePipe } from '@angular/common';
import { log } from 'node:util';

@Component({
  selector: 'app-semester-end-date',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ConfirmationModalComponent
  ],
  templateUrl: './semester-end-date.component.html',
  styleUrl: './semester-end-date.component.css'
})
export class SemesterEndDateComponent implements OnInit {
  groups: Group[] = [];
  filteredGroups: Group[] = [];
  loading = false;
  errorMessage?: string;
  successMessage?: string;

  sortOptions = [
    { id: 'name-asc', name: 'Nom du groupe (A-Z)' },
    { id: 'name-desc', name: 'Nom du groupe (Z-A)' },
    { id: 'semester-asc', name: 'Semestre (A-Z)' },
    { id: 'semester-desc', name: 'Semestre (Z-A)' },
    { id: 'deadline-asc', name: 'Date limite (croissant)' },
    { id: 'deadline-desc', name: 'Date limite (décroissant)' }
  ];
  currentSort = 'name-asc';
  searchTerm = '';

  dateFilterEnabled = false;
  dateFilterValue = '';
  dateFilterType = 'before';

  isConfirmationModalOpen = false;
  groupToUpdate: Group | null = null;
  newDate: string = '';
  confirmationMessage: string = '';
  confirmationDetailMessage: string = '';

  constructor(
    private groupAdminService: GroupAdminService,
    private userService: UserService,
    private roleService: RoleService
  ) {}

  ngOnInit(): void {
    this.loading = true;
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
      switchMap(user => this.roleService.getAllRolesByUserId(user.id))
    ).subscribe(roles => {
      console.log(roles);
      if (roles.some(role => role.name === 'Admin')) {
        this.loadGroups();
      }
    });
  }

  loadGroups(): void {
    this.groupAdminService.getAllGroups().subscribe(
      groups => {
        console.log(groups);
        this.groups = groups;
        this.filteredGroups = [...groups];
        this.applyFilter();
        this.loading = false;
      },
      error => {
        this.errorMessage = 'Erreur lors du chargement des groupes: ' + error.message;
        this.loading = false;
        console.error('Erreur lors du chargement des groupes:', error);
      }
    );
  }

  onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
    this.applyFilter();
  }

  onSortChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target) {
      this.currentSort = target.value;
      this.applyFilter();
    }
  }

  onDateFilterChange(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    if (target) {
      this.dateFilterValue = target.value;
      this.applyFilter();
    }
  }

  onDateFilterTypeChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target) {
      this.dateFilterType = target.value;
      this.applyFilter();
    }
  }

  toggleDateFilter(): void {
    this.dateFilterEnabled = !this.dateFilterEnabled;
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.searchTerm.trim() !== '') {
      const searchTermLower = this.searchTerm.toLowerCase().trim();
      this.filteredGroups = this.groups.filter(group =>
        group.name.toLowerCase().includes(searchTermLower) ||
        group.semester.toLowerCase().includes(searchTermLower)
      );
    } else {
      this.filteredGroups = [...this.groups];
    }

    if (this.dateFilterEnabled && this.dateFilterValue) {
      const filterDate = new Date(this.dateFilterValue);
      filterDate.setHours(0, 0, 0, 0);

      this.filteredGroups = this.filteredGroups.filter(group => {
        if (!group.notesDeadline) {
          return this.dateFilterType === 'after';
        }

        const deadlineDate = new Date(group.notesDeadline);
        deadlineDate.setHours(0, 0, 0, 0);

        if (this.dateFilterType === 'before') {
          return deadlineDate <= filterDate;
        } else {
          return deadlineDate >= filterDate;
        }
      });
    }

    this.filteredGroups.sort((a, b) => {
      switch (this.currentSort) {
        case 'name-asc':
          return a.name.localeCompare(b.name);

        case 'name-desc':
          return b.name.localeCompare(a.name);

        case 'semester-asc':
          return a.semester.localeCompare(b.semester);

        case 'semester-desc':
          return b.semester.localeCompare(a.semester);

        case 'deadline-asc':
          if (!a.notesDeadline && !b.notesDeadline) return 0;
          if (!a.notesDeadline) return 1;
          if (!b.notesDeadline) return -1;

          const dateA = new Date(a.notesDeadline);
          const dateB = new Date(b.notesDeadline);
          return dateA.getTime() - dateB.getTime();

        case 'deadline-desc':
          if (!a.notesDeadline && !b.notesDeadline) return 0;
          if (!a.notesDeadline) return 1;
          if (!b.notesDeadline) return -1;

          const dateA2 = new Date(a.notesDeadline);
          const dateB2 = new Date(b.notesDeadline);
          return dateB2.getTime() - dateA2.getTime();

        default:
          return a.name.localeCompare(b.name);
      }
    });
  }

  updateNotesDeadline(group: Group, event: Event): void {
    const input = event.target as HTMLInputElement;
    const newDate = input.value;

    if (!newDate) {
      return;
    }

    const formattedDate = new Date(newDate).toLocaleDateString('fr-FR');

    this.groupToUpdate = group;
    this.newDate = newDate;
    this.confirmationMessage = `Êtes-vous sûr de vouloir définir la date limite de rendu des notes pour le groupe "${group.name}" ?`;
    this.confirmationDetailMessage = `La date sera modifiée au ${formattedDate}.`;
    this.isConfirmationModalOpen = true;
  }

  confirmDateUpdate(): void {
    if (!this.groupToUpdate || !this.newDate) {
      return;
    }

    const updatedGroup = { ...this.groupToUpdate, notesDeadline: this.newDate };

    this.groupAdminService.updateGroupeById(this.groupToUpdate.id!, updatedGroup).subscribe(
      updatedGroup => {
        const index = this.groups.findIndex(g => g.id === updatedGroup.id);
        if (index !== -1) {
          this.groups[index] = updatedGroup;
          this.applyFilter();
        }
        this.successMessage = `Date limite de rendu des notes mise à jour pour le groupe ${updatedGroup.name}`;
        setTimeout(() => {
          this.successMessage = undefined;
        }, 3000);
        this.resetConfirmationModal();
      },
      error => {
        this.errorMessage = `Erreur lors de la mise à jour de la date limite de rendu des notes pour le groupe ${this.groupToUpdate!.name}: ${error.message}`;
        console.error('Erreur lors de la mise à jour de la date limite de rendu des notes:', error);
        this.resetConfirmationModal();
      }
    );
  }

  cancelDateUpdate(): void {
    const input = document.querySelector(`input[value="${this.newDate}"]`) as HTMLInputElement;
    if (input && this.groupToUpdate) {
      input.value = this.groupToUpdate.notesDeadline || '';
    }
    this.resetConfirmationModal();
  }

  resetConfirmationModal(): void {
    this.isConfirmationModalOpen = false;
    this.groupToUpdate = null;
    this.newDate = '';
    this.confirmationMessage = '';
    this.confirmationDetailMessage = '';
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR');
  }
}
