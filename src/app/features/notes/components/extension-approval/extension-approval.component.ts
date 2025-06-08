import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, NgClass, NgIf, NgFor } from '@angular/common';
import { AbstractComponent } from '../../../../shared/components/common-component/abstract/abstract.component';
import { NoteService } from '../../services/note.service';
import { AuthService } from '../../../../core/services/auth.service';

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
  selector: 'app-extension-approval',
  standalone: true,
  imports: [
    RouterLink,
    NgIf,
    NgFor,
    NgClass,
    DatePipe
  ],
  templateUrl: './extension-approval.component.html',
  styleUrl: './extension-approval.component.css'
})
export class ExtensionApprovalComponent extends AbstractComponent implements OnInit {
  extensionRequests: ExtensionRequest[] = [];
  selectedRequest: ExtensionRequest | null = null;

  statusFilter: 'all' | 'PENDING' | 'APPROVED' | 'REJECTED' = 'all';
  sortBy: string = 'requestDate';
  sortDirection: 'asc' | 'desc' = 'desc';

  constructor(
    protected router: Router,
    private noteService: NoteService,
    private authService: AuthService
  ) {
    super();
    this.titlePage = '<i class="fas fa-check-circle"></i> Approbation des demandes d\'extension';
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

    this.noteService.getExtensionRequests().subscribe({
      next: (requests) => {
        console.log(requests);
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
        this.loading = false;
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

  approveRequest(requestId: number): void {
    this.loading = true;

    this.noteService.approveExtensionRequest(requestId).subscribe({
      next: () => {
        const index = this.extensionRequests.findIndex(r => r.id === requestId);
        if (index !== -1) {
          this.extensionRequests[index].status = 'APPROVED';
          this.selectedRequest = null;
        }
        this.loading = false;
      },
      error: (error) => {
        this.authService.getNotConnectedUser(error);
        this.errorMessage = this.authService.getErrorMessage(error);
        this.loading = false;
      }
    });
  }

  rejectRequest(requestId: number): void {
    this.loading = true;

    this.noteService.rejectExtensionRequest(requestId).subscribe({
      next: () => {
        const index = this.extensionRequests.findIndex(r => r.id === requestId);
        if (index !== -1) {
          this.extensionRequests[index].status = 'REJECTED';
          this.selectedRequest = null;
        }
        this.loading = false;
      },
      error: (error) => {
        this.authService.getNotConnectedUser(error);
        this.errorMessage = this.authService.getErrorMessage(error);
        this.loading = false;
      }
    });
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
