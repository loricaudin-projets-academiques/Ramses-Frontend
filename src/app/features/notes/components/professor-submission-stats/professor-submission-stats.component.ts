import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoteAdminService } from '../../../../admin/notes/services/note-admin.service';
import { Note } from '../../models/note';
import { forkJoin } from 'rxjs';
import { User } from '../../../users/models/user';

interface ProfessorStats {
  professor: User;
  totalNotes: number;
  depositedNotes: number;
  unsubmittedNotes: number;
  depositRate: number;
  averageSubmissionTime: number; // in days
  notes: Note[];
  depositedNotesList: Note[];
  unsubmittedNotesList: Note[];
  isExpanded: boolean;
}

@Component({
  selector: 'app-professor-submission-stats',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './professor-submission-stats.component.html',
  styleUrls: ['./professor-submission-stats.component.css']
})
export class ProfessorSubmissionStatsComponent implements OnInit {
  notes: Note[] = [];
  loading = true;
  error = '';

  professorStats: ProfessorStats[] = [];
  expandedProfessors = new Set<string>();

  globalStats = {
    totalProfessors: 0,
    totalNotes: 0,
    depositedNotes: 0,
    depositRate: 0,
    averageSubmissionTime: 0, // in days
    bestProfessor: null as ProfessorStats | null,
    worstProfessor: null as ProfessorStats | null
  };

  constructor(
    private noteAdminService: NoteAdminService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;

    this.noteAdminService.getAllNotes().subscribe({
      next: (notes) => {
        this.notes = notes;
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
    this.professorStats = [];

    // Group notes by professor
    const professorMap = new Map<string, Note[]>();

    this.notes.forEach(note => {
      const professorId = note.assignedTeacher.id;
      if (!professorMap.has(professorId)) {
        professorMap.set(professorId, []);
      }
      professorMap.get(professorId)?.push(note);
    });

    // Calculate statistics for each professor
    professorMap.forEach((professorNotes, professorId) => {
      const professor = professorNotes[0].assignedTeacher;
      const totalNotes = professorNotes.length;
      const depositedNotesList = professorNotes.filter(note => note.isDeposited);
      const unsubmittedNotesList = professorNotes.filter(note => !note.isDeposited);
      const depositedNotes = depositedNotesList.length;
      const unsubmittedNotes = unsubmittedNotesList.length;
      const depositRate = totalNotes > 0 ? (depositedNotes / totalNotes) * 100 : 0;

      // Calculate average submission time for deposited notes
      let totalSubmissionTime = 0;
      let notesWithSubmissionTime = 0;

      depositedNotesList.forEach(note => {
        const testDate = new Date(note.testDateTime);
        const depositDate = new Date(note.depositDateTime);
        const submissionTime = Math.floor((depositDate.getTime() - testDate.getTime()) / (1000 * 3600 * 24));
        totalSubmissionTime += submissionTime;
        notesWithSubmissionTime++;
      });

      const averageSubmissionTime = notesWithSubmissionTime > 0 ? totalSubmissionTime / notesWithSubmissionTime : 0;

      const isExpanded = this.expandedProfessors.has(professorId);

      this.professorStats.push({
        professor,
        totalNotes,
        depositedNotes,
        unsubmittedNotes,
        depositRate,
        averageSubmissionTime,
        notes: professorNotes,
        depositedNotesList,
        unsubmittedNotesList,
        isExpanded
      });
    });

    // Sort professors by average submission time (ascending) and then by deposit rate (descending)
    this.professorStats.sort((a, b) => {
      // First sort by deposit rate (higher is better)
      if (b.depositRate !== a.depositRate) {
        return b.depositRate - a.depositRate;
      }
      // Then sort by average submission time (lower is better)
      return a.averageSubmissionTime - b.averageSubmissionTime;
    });

    // Calculate global statistics
    this.globalStats.totalProfessors = this.professorStats.length;
    this.globalStats.totalNotes = this.notes.length;
    this.globalStats.depositedNotes = this.notes.filter(note => note.isDeposited).length;
    this.globalStats.depositRate = this.globalStats.totalNotes > 0
      ? (this.globalStats.depositedNotes / this.globalStats.totalNotes) * 100
      : 0;

    // Calculate global average submission time
    let totalSubmissionTime = 0;
    let notesWithSubmissionTime = 0;

    this.notes.filter(note => note.isDeposited).forEach(note => {
      const testDate = new Date(note.testDateTime);
      const depositDate = new Date(note.depositDateTime);
      const submissionTime = Math.floor((depositDate.getTime() - testDate.getTime()) / (1000 * 3600 * 24));
      totalSubmissionTime += submissionTime;
      notesWithSubmissionTime++;
    });

    this.globalStats.averageSubmissionTime = notesWithSubmissionTime > 0
      ? totalSubmissionTime / notesWithSubmissionTime
      : 0;

    // Find best and worst professors
    if (this.professorStats.length > 0) {
      // Best professor: highest deposit rate and lowest submission time
      this.globalStats.bestProfessor = this.professorStats[0];

      // Worst professor: lowest deposit rate and highest submission time
      this.globalStats.worstProfessor = this.professorStats[this.professorStats.length - 1];
    }
  }

  toggleExpand(professorId: string): void {
    if (this.expandedProfessors.has(professorId)) {
      this.expandedProfessors.delete(professorId);
    } else {
      this.expandedProfessors.add(professorId);
    }

    const professorStat = this.professorStats.find(stat => stat.professor.id === professorId);
    if (professorStat) {
      professorStat.isExpanded = this.expandedProfessors.has(professorId);
    }
  }

  formatNumber(value: number): string {
    return value.toFixed(1);
  }

  formatDate(date: Date | string): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('fr-FR');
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
}
