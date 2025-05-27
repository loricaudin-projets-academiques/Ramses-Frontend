import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Absence } from '../../models/absence.model';
import { RouterModule } from '@angular/router';
import { User } from 'app/features/users/models/user';
import { Statut } from '../../models/Statut';

@Component({
  selector: 'app-absence',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './absence.component.html',
  styleUrl: './absence.component.css',
})
export class AbsenceComponent {
  @Input() absence!: Absence;
  @Input() user !: User;
  @Input() hasAdminAccess!: boolean;
  
  @Output() delete = new EventEmitter<number>();
  @Output() valid = new EventEmitter<number>();
  @Output() refus = new EventEmitter<number>();
  @Output() check = new EventEmitter<number>();
  fileUrl: string | null = null;

  constructor(){}
  ngOnInit(): void {
    if (this.absence && this.absence.justificationURL) {
      // Convertir Base64 en Blob
      const byteCharacters = atob(this.absence.justificationURL);
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      
      // Créer une URL pour le Blob
      this.fileUrl = URL.createObjectURL(blob);
    }
  }
  

  onDelete() {
    this.delete.emit(this.absence.id);
  }
  onValid() {
    this.valid.emit(this.absence.id);
  }
  onRefus() {
    this.refus.emit(this.absence.id);
  }
  onChecked() {
    this.check.emit();
  }
  getStatutLabel(key: string) {
    return Statut[key as keyof typeof Statut];
  }
}
