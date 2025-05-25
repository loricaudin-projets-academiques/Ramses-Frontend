import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Group } from '../../../groups/models/group';
import { GroupAdminService } from '../../../../admin/groups/services/group-admin.service';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { ConfirmationModalComponent } from '../confirmation-modal/confirmation-modal.component';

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
  loading = false;
  errorMessage?: string;
  successMessage?: string;

  isConfirmationModalOpen = false;
  groupToUpdate: Group | null = null;
  newDate: string = '';
  confirmationMessage: string = '';
  confirmationDetailMessage: string = '';

  constructor(
    private groupAdminService: GroupAdminService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loading = true;
    this.userService.currentUser$.pipe(
      filter(user => user !== null && user.role === 'ADMIN')
    ).subscribe(user => {
      this.loadGroups();
    });
  }

  loadGroups(): void {
    this.groupAdminService.getAllGroups().subscribe(
      groups => {
        this.groups = groups;
        this.loading = false;
      },
      error => {
        this.errorMessage = 'Erreur lors du chargement des groupes: ' + error.message;
        this.loading = false;
        console.error('Erreur lors du chargement des groupes:', error);
      }
    );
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
