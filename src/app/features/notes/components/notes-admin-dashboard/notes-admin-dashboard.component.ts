import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoteAdminService } from '../../../../admin/notes/services/note-admin.service';
import { Note } from '../../models/note';
import { GroupAdminService } from '../../../../admin/groups/services/group-admin.service';
import { Group } from '../../../groups/models/group';
import { ResourceApogee } from '../../../groups/models/resourceApogee';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-notes-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './notes-admin-dashboard.component.html',
  styleUrls: ['./notes-admin-dashboard.component.css']
})
export class NotesAdminDashboardComponent implements OnInit {
  notes: Note[] = [];
  groups: Group[] = [];
  resources: ResourceApogee[] = [];
  loading = true;
  error = '';
  reminderSendingMap = new Map<number, boolean>();
  reminderSuccessMessage = '';

  resourceStats: {
    resource: ResourceApogee,
    totalNotes: number,
    depositedNotes: number,
    depositRate: number,
    notDepositedNotes: Note[],
    depositedNotesList: Note[],
    isExpanded: boolean
  }[] = [];

  expandedResources = new Set<number>();

  globalStats = {
    totalResources: 0,
    totalNotes: 0,
    depositedNotes: 0,
    depositRate: 0,
    averageDelay: 0
  };

  constructor(
    private noteAdminService: NoteAdminService,
    private groupAdminService: GroupAdminService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;

    forkJoin({
      notes: this.noteAdminService.getAllNotes(),
      groups: this.groupAdminService.getAllGroups()
    }).subscribe({
      next: (data) => {
        this.notes = data.notes;
        this.groups = data.groups;

        const resourceMap = new Map<number, ResourceApogee>();
        this.notes.forEach(note => {
          if (!resourceMap.has(note.subject.id)) {
            resourceMap.set(note.subject.id, note.subject);
          }
        });
        this.resources = Array.from(resourceMap.values());

        this.calculateStatistics();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading data:', err);
        this.error = 'Failed to load data. Please try again later.';
        this.loading = false;
      }
    });
  }

  calculateStatistics(): void {
    this.resourceStats = [];
    let totalDelay = 0;
    let totalDepositedWithDelay = 0;

    this.resources.forEach(resource => {
      const resourceNotes = this.notes.filter(note => note.subject.id === resource.id);

      if (resourceNotes.length === 0) return; // Skip resources with no notes

      const totalNotes = resourceNotes.length;
      const depositedNotes = resourceNotes.filter(note => note.isDeposited).length;
      const depositRate = totalNotes > 0 ? (depositedNotes / totalNotes) * 100 : 0;

      const depositedNotesList = resourceNotes.filter(note => note.isDeposited);
      const notDepositedNotes = resourceNotes.filter(note => !note.isDeposited);

      depositedNotesList.forEach(note => {
        const testDate = new Date(note.testDateTime);
        const depositDate = new Date(note.depositDateTime);
        const delayInDays = Math.floor((depositDate.getTime() - testDate.getTime()) / (1000 * 3600 * 24));
        totalDelay += delayInDays;
        totalDepositedWithDelay++;
      });

      const isExpanded = this.expandedResources.has(resource.id);

      this.resourceStats.push({
        resource,
        totalNotes,
        depositedNotes,
        depositRate,
        notDepositedNotes,
        depositedNotesList,
        isExpanded
      });
    });

    this.resourceStats.sort((a, b) => a.depositRate - b.depositRate);

    this.globalStats.totalResources = this.resources.length;
    this.globalStats.totalNotes = this.notes.length;
    this.globalStats.depositedNotes = this.notes.filter(note => note.isDeposited).length;
    this.globalStats.depositRate = this.globalStats.totalNotes > 0
      ? (this.globalStats.depositedNotes / this.globalStats.totalNotes) * 100
      : 0;
    this.globalStats.averageDelay = totalDepositedWithDelay > 0
      ? totalDelay / totalDepositedWithDelay
      : 0;
  }

  formatNumber(value: number): string {
    return value.toFixed(1);
  }

  formatDate(date: Date | string): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('fr-FR');
  }

  getRemainingDays(testDate: Date | string): number {
    if (!testDate) return 0;
    const today = new Date();
    const test = new Date(testDate);
    const diffTime = test.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 3600 * 24));
  }

  getDelayInDays(depositDate: Date | string, testDate: Date | string): number {
    if (!depositDate || !testDate) return 0;
    const deposit = new Date(depositDate);
    const test = new Date(testDate);
    const diffTime = deposit.getTime() - test.getTime();
    return Math.floor(diffTime / (1000 * 3600 * 24));
  }

  getDelayClass(days: number): string {
    if (days > 14) return 'text-red-600';
    if (days > 7) return 'text-yellow-600';
    return 'text-green-600';
  }

  /**
   * Toggle the expanded state of a resource
   * @param resourceId The ID of the resource to toggle
   */
  toggleExpand(resourceId: number): void {
    if (this.expandedResources.has(resourceId)) {
      this.expandedResources.delete(resourceId);
    } else {
      this.expandedResources.add(resourceId);
    }

    const resourceStat = this.resourceStats.find(stat => stat.resource.id === resourceId);
    if (resourceStat) {
      resourceStat.isExpanded = this.expandedResources.has(resourceId);
    }
  }

  /**
   * Sends a reminder email for a specific note
   * @param noteId The ID of the note to send a reminder for
   */
  sendReminder(noteId: number): void {
    // Set the note as sending a reminder
    this.reminderSendingMap.set(noteId, true);

    // Clear any previous success message
    this.reminderSuccessMessage = '';

    // Clear any previous error
    this.error = '';

    this.noteAdminService.sendNoteReminder(noteId)
      .pipe(
        finalize(() => {
          // Mark the note as no longer sending a reminder when the request completes
          this.reminderSendingMap.delete(noteId);
        })
      )
      .subscribe({
        next: () => {
          this.reminderSuccessMessage = 'Rappel envoyé avec succès.';

          // Auto-hide the success message after 3 seconds
          setTimeout(() => {
            this.reminderSuccessMessage = '';
          }, 3000);
        },
        error: (err) => {
          console.error('Error sending reminder:', err);
          this.error = 'Échec de l\'envoi du rappel. Veuillez réessayer plus tard.';
        }
      });
  }
}
