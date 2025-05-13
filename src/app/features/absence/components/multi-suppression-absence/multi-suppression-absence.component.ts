import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogMultiSuppressionAbsenceComponent } from '../dialog-multi-suppression-absence/dialog-multi-suppression-absence.component';

@Component({
  selector: 'app-dialog-multi-suppression-absence',
  standalone: true,
  imports: [],
  templateUrl: './multi-suppression-absence.component.html',
  styleUrl: './multi-suppression-absence.component.css'
})
export class MultiSuppressionAbsenceComponent {
  readonly dialog = inject(MatDialog);

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(DialogMultiSuppressionAbsenceComponent, {
      width: '250px',
      enterAnimationDuration,
      exitAnimationDuration,
    });
  }
}

