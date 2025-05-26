import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { StatsService, Professor, Room } from '../../services/stats.service';
import {
  Subject,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  of,
  catchError,
} from 'rxjs';

type ProfessorSortType = 'name' | 'hours';
type RoomSortType = 'name' | 'hours' | 'groups' | 'teachers';
type SortDirection = 'asc' | 'desc';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.css'],
  providers: [StatsService],
})
export class StatsComponent implements OnInit {
  professors: Professor[] = [];
  filteredProfessors: Professor[] = [];
  searchTerm = '';
  loading = true;
  error: string | null = null;
  selectedProfessor: Professor | null = null;
  chartOptions = {} as { labels?: string[]; data?: number[] };
  searchTerms = new Subject<string>();

  professorSortType: ProfessorSortType = 'name';
  professorSortDirection: SortDirection = 'asc';

  showRoomStats = false;
  rooms: Room[] = [];
  filteredRooms: Room[] = [];
  selectedRoomId: number | null = null;
  selectedRoom: Room | null = null;
  loadingRooms = true;

  roomTypeFilter = 'ALL';
  availableRoomTypes: string[] = ['ALL'];

  roomSortType: RoomSortType = 'name';
  roomSortDirection: SortDirection = 'asc';

  constructor(private statsService: StatsService) {}

  ngOnInit(): void {
    this.loadProfessorsStats();
    this.loadRoomsStats();

    this.setupSearchSubscriptions();
  }

  toggleView(): void {
    this.showRoomStats = !this.showRoomStats;
    this.selectedProfessor = null;
    this.selectedRoom = null;
    this.selectedRoomId = null;
  }

  setupSearchSubscriptions(): void {
    this.searchTerms
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap((term) => {
          this.loading = true;
          return this.statsService.getProfessorsStatistics(term).pipe(
            catchError((error) => {
              this.error = `Erreur lors de la recherche: ${error.message}`;
              this.loading = false;
              return of([]);
            })
          );
        })
      )
      .subscribe((professors) => {
        this.professors = professors;
        this.sortProfessors(professors);
        this.loading = false;
      });
  }

  loadProfessorsStats(): void {
    this.loading = true;
    this.statsService.getProfessorsStatistics().subscribe({
      next: (data) => {
        this.professors = data;
        this.sortProfessors(data);
        this.loading = false;
      },
      error: (err) => {
        this.error = `Erreur lors du chargement des statistiques: ${err.message}`;
        this.loading = false;
      },
    });
  }

  loadRoomsStats(): void {
    this.loadingRooms = true;
    this.statsService.getRoomsStatistics().subscribe({
      next: (data) => {
        this.rooms = data;

        const uniqueTypes = new Set<string>();
        data.forEach((room) => uniqueTypes.add(room.type));
        this.availableRoomTypes = ['ALL', ...Array.from(uniqueTypes)];

        this.filterAndSortRooms();
        this.loadingRooms = false;
      },
      error: (err) => {
        this.error = `Erreur lors du chargement des statistiques des salles: ${err.message}`;
        this.loadingRooms = false;
      },
    });
  }

  onRoomTypeFilterChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.roomTypeFilter = selectElement.value;
    this.filterAndSortRooms();
  }

  filterAndSortRooms(): void {
    let filtered = [...this.rooms];

    if (this.roomTypeFilter !== 'ALL') {
      filtered = filtered.filter((room) => room.type === this.roomTypeFilter);
    }

    this.sortRooms(filtered);
  }

  onSearch(): void {
    this.searchTerms.next(this.searchTerm);
  }

  onRoomSelect(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const roomId = selectElement.value ? parseInt(selectElement.value) : null;
    this.selectedRoomId = roomId;

    if (roomId) {
      this.selectedRoom = this.rooms.find((room) => room.id === roomId) || null;
    } else {
      this.selectedRoom = null;
    }
  }

  selectProfessor(professor: Professor): void {
    if (this.selectedProfessor === professor) {
      this.selectedProfessor = null;
    } else {
      this.selectedProfessor = professor;
      this.updateChartOptions();
    }
  }

  sortProfessors(professors: Professor[] = this.professors): void {
    const sortedProfessors = [...professors];

    if (this.professorSortType === 'name') {
      sortedProfessors.sort((a, b) => {
        const nameA = `${a.lastName} ${a.firstName}`.toLowerCase();
        const nameB = `${b.lastName} ${b.firstName}`.toLowerCase();
        return this.professorSortDirection === 'asc'
          ? nameA.localeCompare(nameB)
          : nameB.localeCompare(nameA);
      });
    } else if (this.professorSortType === 'hours') {
      sortedProfessors.sort((a, b) => {
        return this.professorSortDirection === 'asc'
          ? a.statistics.totalHours - b.statistics.totalHours
          : b.statistics.totalHours - a.statistics.totalHours;
      });
    }

    this.filteredProfessors = sortedProfessors;
  }

  sortRooms(rooms: Room[] = this.rooms): void {
    const sortedRooms = [...rooms];

    if (this.roomSortType === 'name') {
      sortedRooms.sort((a, b) => {
        return this.roomSortDirection === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      });
    } else if (this.roomSortType === 'hours') {
      sortedRooms.sort((a, b) => {
        return this.roomSortDirection === 'asc'
          ? a.statistics.totalHours - b.statistics.totalHours
          : b.statistics.totalHours - a.statistics.totalHours;
      });
    } else if (this.roomSortType === 'groups') {
      sortedRooms.sort((a, b) => {
        return this.roomSortDirection === 'asc'
          ? a.statistics.hoursByGroup.length - b.statistics.hoursByGroup.length
          : b.statistics.hoursByGroup.length - a.statistics.hoursByGroup.length;
      });
    } else if (this.roomSortType === 'teachers') {
      sortedRooms.sort((a, b) => {
        return this.roomSortDirection === 'asc'
          ? a.statistics.hoursByTeacher.length -
              b.statistics.hoursByTeacher.length
          : b.statistics.hoursByTeacher.length -
              a.statistics.hoursByTeacher.length;
      });
    }

    this.filteredRooms = sortedRooms;
  }

  toggleProfessorSort(sortType: ProfessorSortType): void {
    if (this.professorSortType === sortType) {
      this.professorSortDirection =
        this.professorSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.professorSortType = sortType;
      this.professorSortDirection = 'asc';
    }

    this.sortProfessors();
  }

  toggleRoomSort(sortType: RoomSortType): void {
    if (this.roomSortType === sortType) {
      this.roomSortDirection =
        this.roomSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.roomSortType = sortType;
      this.roomSortDirection = 'asc';
    }

    this.filterAndSortRooms();
  }

  getSortIcon(
    currentSortType: string,
    sortType: string,
    sortDirection: SortDirection
  ): string {
    if (currentSortType !== sortType) return '';
    return sortDirection === 'asc' ? '↑' : '↓';
  }

  updateChartOptions(): void {
    if (!this.selectedProfessor) return;

    const courseData = this.getCourseTypeDistribution(this.selectedProfessor);

    this.chartOptions = {
      labels: ['CM', 'TD', 'TP'],
      data: [courseData.cmHours, courseData.tdHours, courseData.tpHours],
    };
  }

  getCourseTypeDistribution(professor: Professor): {
    cmHours: number;
    tdHours: number;
    tpHours: number;
  } {
    const totalHours = professor.statistics.totalHours;
    return {
      cmHours: Math.round(totalHours * 0.3),
      tdHours: Math.round(totalHours * 0.4),
      tpHours: Math.round(totalHours * 0.3),
    };
  }

  getHoursDistributionPercentage(
    professor: Professor,
    type: 'cmHours' | 'tdHours' | 'tpHours'
  ): number {
    const courseData = this.getCourseTypeDistribution(professor);
    return Math.round(
      (courseData[type] / professor.statistics.totalHours) * 100
    );
  }

  getAbsenceHoursClass(hours: number): string {
    if (hours === 0) return 'text-green-500';
    if (hours <= 4) return 'text-yellow-500';
    return 'text-red-500';
  }

  getRoomTypeTranslation(type: string): string {
    switch (type) {
      case 'CLASSROOM':
        return 'Salle de cours';
      case 'COMPUTER_LAB':
        return 'Salle informatique';
      case 'AMPHITHEATER':
        return 'Amphithéâtre';
      case 'MEETING_ROOM':
        return 'Salle de réunion';
      default:
        return type;
    }
  }

  getUsagePercentage(hours: number, totalHours: number): number {
    return totalHours > 0 ? Math.round((hours / totalHours) * 100) : 0;
  }
}
