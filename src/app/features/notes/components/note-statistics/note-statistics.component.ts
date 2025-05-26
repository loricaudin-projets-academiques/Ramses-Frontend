import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoteAdminService } from '../../../../admin/notes/services/note-admin.service';
import { Note } from '../../models/note';
import { GroupAdminService } from '../../../../admin/groups/services/group-admin.service';
import { Group } from '../../../groups/models/group';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-note-statistics',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './note-statistics.component.html',
  styleUrls: ['./note-statistics.component.css']
})
export class NoteStatisticsComponent implements OnInit {
  notes: Note[] = [];
  groups: Group[] = [];
  loading = true;
  error = '';

  groupStats: {
    groupId?: number,
    groupName: string,
    semester: string,
    totalNotes: number,
    depositedNotes: number,
    depositRate: number,
    teacherStats: {
      teacherId: string,
      teacherName: string,
      totalNotes: number,
      depositedNotes: number,
      depositRate: number
    }[],
    isExpanded: boolean
  }[] = [];

  expandedGroups = new Set<number | undefined>();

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
    this.groupStats = [];

    this.groups.forEach(group => {
      const groupNotes = this.notes.filter(note => note.group.id === group.id);

      if (groupNotes.length === 0) return; // Skip groups with no notes

      const totalNotes = groupNotes.length;
      const depositedNotes = groupNotes.filter(note => note.isDeposited).length;
      const depositRate = totalNotes > 0 ? (depositedNotes / totalNotes) * 100 : 0;

      const teacherIds = [...new Set(groupNotes.map(note => note.assignedTeacher.id))];

      const teacherStats = teacherIds.map(teacherId => {
        const teacherNotes = groupNotes.filter(note => note.assignedTeacher.id === teacherId);
        const teacher = teacherNotes[0]?.assignedTeacher; // Get teacher info from first note

        const totalTeacherNotes = teacherNotes.length;
        const depositedTeacherNotes = teacherNotes.filter(note => note.isDeposited).length;
        const teacherDepositRate = totalTeacherNotes > 0 ? (depositedTeacherNotes / totalTeacherNotes) * 100 : 0;

        return {
          teacherId,
          teacherName: teacher ? `${teacher.firstName} ${teacher.lastName}` : 'Unknown',
          totalNotes: totalTeacherNotes,
          depositedNotes: depositedTeacherNotes,
          depositRate: teacherDepositRate
        };
      });

      const isExpanded = this.expandedGroups.has(group.id);

      this.groupStats.push({
        groupId: group.id,
        groupName: group.name,
        semester: group.semester,
        totalNotes,
        depositedNotes,
        depositRate,
        teacherStats,
        isExpanded
      });
    });

    this.groupStats.sort((a, b) => a.depositRate - b.depositRate);
  }

  /**
   * Toggle the expanded state of a group
   * @param groupId The ID of the group to toggle
   */
  toggleExpand(groupId: number | undefined): void {
    if (this.expandedGroups.has(groupId)) {
      this.expandedGroups.delete(groupId);
    } else {
      this.expandedGroups.add(groupId);
    }

    const groupStat = this.groupStats.find(stat => stat.groupId === groupId);
    if (groupStat) {
      groupStat.isExpanded = this.expandedGroups.has(groupId);
    }
  }

  formatNumber(value: number): string {
    return value.toFixed(1);
  }

  getGlobalDepositRate(): string {
    if (this.notes.length === 0) return '0.0';
    const depositedCount = this.notes.filter(note => note.isDeposited).length;
    const rate = (depositedCount / this.notes.length) * 100;
    return this.formatNumber(rate);
  }
}
