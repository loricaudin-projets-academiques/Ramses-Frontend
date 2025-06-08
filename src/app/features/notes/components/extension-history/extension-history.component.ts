import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, NgClass, NgIf, NgFor, DecimalPipe } from '@angular/common';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';
import { NoteService } from '../../services/note.service';
import { AuthService } from '@core/services/auth.service';
import { UserService } from '../../../users/services/user.service';

interface ExtensionRequest {
  id: number;
  teacherId: string;
  teacher?: {
    firstName: string;
    lastName: string;
  };
  groupId: number;
  group?: {
    name: string;
  };
  currentDeadline: string;
  requestedDeadline: string;
  comment: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  adminId?: string;
  admin?: {
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  updatedAt: string;

  noteName?: string;
  teacherName?: string;
  groupName?: string;
  justification?: string;
  requestDate?: string;
}

@Component({
  selector: 'app-extension-history',
  standalone: true,
  imports: [
    RouterLink,
    NgIf,
    NgFor,
    NgClass,
    DatePipe,
    DecimalPipe,
  ],
  templateUrl: './extension-history.component.html',
  styleUrl: './extension-history.component.css'
})
export class ExtensionHistoryComponent extends AbstractComponent implements OnInit {
  extensionRequests: ExtensionRequest[] = [];
  selectedRequest: ExtensionRequest | null = null;

  totalRequests = 0;
  approvedRequests = 0;
  rejectedRequests = 0;
  pendingRequests = 0;

  statusFilter: 'all' | 'PENDING' | 'APPROVED' | 'REJECTED' = 'all';
  sortBy: string = 'requestDate';
  sortDirection: 'asc' | 'desc' = 'desc';

  constructor(
    protected router: Router,
    private noteService: NoteService,
    private authService: AuthService,
    private userService: UserService
  ) {
    super();
    this.titlePage = '<i class="fas fa-history"></i> Historique des demandes d\'extension';
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/notes',
      }
    ];
  }

  ngOnInit(): void {
    this.loadExtensionRequests();
  }

  loadExtensionRequests(): void {
    this.loading = true;

    this.userService.currentUser$.subscribe({
      next: (user) => {
        if (user && user.id) {
          this.noteService.getExtensionRequestsByTeacher(user.id.toString()).subscribe({
            next: (requests) => {
              this.extensionRequests = requests.map(request => {
                const extensionRequest: ExtensionRequest = {
                  id: request.id,
                  teacherId: request.teacherId,
                  teacher: request.teacher,
                  groupId: request.groupId,
                  group: request.group,
                  currentDeadline: this.ensureDateFormat(request.currentDeadline),
                  requestedDeadline: this.ensureDateFormat(request.requestedDeadline),
                  comment: request.comment || '',
                  status: (request.status || 'PENDING') as 'PENDING' | 'APPROVED' | 'REJECTED',
                  adminId: request.adminId,
                  admin: request.admin,
                  createdAt: this.ensureDateFormat(request.createdAt),
                  updatedAt: this.ensureDateFormat(request.updatedAt),

                  noteName: request.note?.subject?.label || 'N/A',
                  teacherName: request.teacher ?
                    `${request.teacher.firstName || ''} ${request.teacher.lastName || ''}`.trim() :
                    'N/A',
                  groupName: request.group?.name || 'N/A',
                  justification: request.comment || '',
                  requestDate: this.ensureDateFormat(request.createdAt)
                };

                return extensionRequest;
              });

              this.totalRequests = this.extensionRequests.length;
              this.approvedRequests = this.extensionRequests.filter(r => r.status === 'APPROVED').length;
              this.rejectedRequests = this.extensionRequests.filter(r => r.status === 'REJECTED').length;
              this.pendingRequests = this.extensionRequests.filter(r => r.status === 'PENDING').length;

              this.loading = false;
            },
            error: (error) => {
              this.authService.getNotConnectedUser(error);
              this.errorMessage = this.authService.getErrorMessage(error);
              this.loading = false;
            }
          });
        } else {
          this.errorMessage = 'Utilisateur non connecté';
          this.loading = false;
        }
      },
      error: (error) => {
        this.authService.getNotConnectedUser(error);
        this.errorMessage = this.authService.getErrorMessage(error);
        this.loading = false;
      }
    });
  }

  viewRequestDetails(request: ExtensionRequest): void {
    this.selectedRequest = request;
  }

  closeDetails(): void {
    this.selectedRequest = null;
  }

  filterRequests(status: 'all' | 'PENDING' | 'APPROVED' | 'REJECTED'): void {
    this.statusFilter = status;
  }

  sortRequests(field: string): void {
    if (this.sortBy === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = field;
      this.sortDirection = 'asc';
    }
  }

  get filteredRequests(): ExtensionRequest[] {
    let filtered = [...this.extensionRequests];

    if (this.statusFilter !== 'all') {
      filtered = filtered.filter(r => r.status === this.statusFilter);
    }

    return filtered.sort((a, b) => {
      const aValue = a[this.sortBy as keyof ExtensionRequest];
      const bValue = b[this.sortBy as keyof ExtensionRequest];

      // @ts-ignore
      if (aValue < bValue) {
        return this.sortDirection === 'asc' ? -1 : 1;
      }
      // @ts-ignore
      if (aValue > bValue) {
        return this.sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  /**
   * Ensures that a date value is properly formatted
   * @param dateValue The date value to format
   * @returns A properly formatted date string
   */
  private ensureDateFormat(dateValue: any): string {
    if (!dateValue) return '';

    try {
      if (typeof dateValue === 'string' && !isNaN(Date.parse(dateValue))) {
        return dateValue;
      }

      if (dateValue instanceof Date) {
        return dateValue.toISOString();
      }

      if (typeof dateValue === 'number') {
        return new Date(dateValue).toISOString();
      }

      return String(dateValue);
    } catch (error) {
      console.error('Error formatting date:', error);
      return String(dateValue);
    }
  }
}
