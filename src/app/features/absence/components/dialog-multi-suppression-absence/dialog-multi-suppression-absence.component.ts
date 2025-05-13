import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogActions, MatDialogContent, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-multi-suppression-absence-component',
  standalone: true,
  imports: [MatDialogContent,MatDialogActions],
  templateUrl: './dialog-multi-suppression-absence.component.html',
  styleUrl: './dialog-multi-suppression-absence.component.css',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogMultiSuppressionAbsenceComponent {

}
