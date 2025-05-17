import { CommonModule } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy, Input, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Absence } from '../../models/absence.model';

@Component({
  selector: 'app-dialog-multi-suppression-absence-component',
  standalone: true,
  imports: [MatDialogContent,MatDialogActions,CommonModule,MatDialogModule],
  templateUrl: './dialog-multi-suppression-absence.component.html',
  styleUrl: './dialog-multi-suppression-absence.component.css',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogMultiSuppressionAbsenceComponent {
  absences:Absence[]
  constructor(@Inject(MAT_DIALOG_DATA) public data: any){
    this.absences=data.absences
  }
}
