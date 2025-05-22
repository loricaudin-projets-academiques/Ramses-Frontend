import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbsenceService } from '../../service/absence.service';
import { Absence, AbsenceStatus } from '../../models/absence.model';
import { RouterModule } from '@angular/router';
import { User } from '../../../users/models/user';
import { Role } from '../../../users/models/role';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { DialogMultiSuppressionAbsenceComponent } from '../dialog-multi-suppression-absence/dialog-multi-suppression-absence.component';
import { AbsenceComponent } from '../absence/absence.component';
import { DialogMultiRejetAbsenceComponent } from '../dialog-multi-rejet-absence/dialog-multi-rejet-absence.component';
import { DialogMultiValidationAbsenceComponent } from '../dialog-multi-validation-absence/dialog-multi-validation-absence.component';

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [CommonModule, RouterModule, AbsenceComponent],
  templateUrl: './absence-list.component.html',
})
export class AbsenceListComponent implements OnInit {
  absences: Absence[] = [];
  loading = false;
  error: string | null = null;
  user !: User;
  protected readonly Role = Role;
  nbAbsencesInjustifies: number = 0;
  constructor(
    private absenceService: AbsenceService,
    private userService: UserService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.user = user;
      /*if (this.user.role !== 'ADMIN') {
        this.loadAbsencesByUser(this.user.id);
      } else {*/
        this.loadAbsences();
      //}
    });
  }

  onValid(id: number): void {
    console.log(this.absenceService.approveAbsence(id));
    this.absenceService.approveAbsence(id).subscribe({
      next: () => {
        this.absences = this.absences.filter(r => r.id !== id);
        this.refreshAbsences()
      },
      error: (err) => {
        this.error = 'Erreur lors de la valdidation';
        console.error('Erreur:', err);
      }
    });
  }

  onRefus(id: number): void {
    console.log(this.absenceService.rejectAbsence(id));
    this.absenceService.rejectAbsence(id).subscribe({
      next: () => {
        this.absences = this.absences.filter(r => r.id !== id);
        this.refreshAbsences()
      },
      error: (err) => {
        this.error = 'Erreur lors du refus';
        console.error('Erreur:', err);
      }
    });
  }

  onDelete(id: number): void {
    console.log(this.absenceService.deleteAbsence(id));
    this.absenceService.deleteAbsence(id).subscribe({
      next: () => {
        this.absences = this.absences.filter(r => r.id !== id);
      },
      error: (err) => {
        this.error = 'Erreur lors de la suppression';
        console.error('Erreur:', err);
      }
    });
    this.refreshAbsences()
  }

  refreshAbsences(): void {
    this.absenceService.getAllAbsences().subscribe({
      next: (absences) => {
        this.absences = absences;
      },
      error: (error) => {
        console.error('Erreur lors du rafraîchissement des absences :', error);
      },
    });
  }
  loadAbsencesByUser(userId: string): void {
    this.loading = true;
    this.absenceService.getAbsencesByUserId(userId).subscribe({
      next: (data) => {
        this.absences = data;

        this.absences.forEach(absence => {
          if(absence.status === AbsenceStatus.EN_ATTENTE || absence.status === AbsenceStatus.REJETEE) {
            this.nbAbsencesInjustifies += 1;
          }
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des absences';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  loadAbsences(): void {
    this.loading = true;
    this.absenceService.getAllAbsences().subscribe({
      next: (data) => {
        this.absences = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ressources';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }

  onChecked(): void {
    const checkboxs = document.querySelectorAll('[name="selectCheckABS"]') as NodeListOf<HTMLInputElement>
    console.log("couin")
    let isChecked = false
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true
      }
    })
    const buttonValid = document.getElementById("AdminABSSelectionValidButton")
    const buttonRefuse = document.getElementById("AdminABSSelectionRefuseButton")
    const buttonDel = document.getElementById("AdminABSSelectionDeleteButton")
    if (isChecked) {
      buttonValid?.removeAttribute("hidden")
      buttonRefuse?.removeAttribute("hidden")
      buttonDel?.removeAttribute("hidden")
    }
    else {
      buttonValid?.setAttribute("hidden", "true")
      buttonRefuse?.setAttribute("hidden", "true")
      buttonDel?.setAttribute("hidden", "true")
    }
  }

  onValidSelection() {
    const checkboxs = document.querySelectorAll('[name="selectCheckABS"]') as NodeListOf<HTMLInputElement>
    console.log("")
    let isChecked = false
    let popupactivation=false
    const checked = new Array<Absence>()
    let iteration = 0
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true
        if (this.absences[iteration].status === "UNJUSTIFIED") {
          popupactivation=true
        }
        checked.push(this.absences[iteration])
      }
      iteration += 1
    })
    if (isChecked) {
      if(popupactivation){
        const list=checked.filter(absence => absence.status=="UNJUSTIFIED")
        console.log(list)
        this.openValidDialog(list,checked)
      }
      else{this.validMultiple(checked)}
    }
    //this.refreshAbsences()
  }

  onRefusSelection() {
    const checkboxs = document.querySelectorAll('[name="selectCheckABS"]') as NodeListOf<HTMLInputElement>
    console.log("")
    let isChecked = false
    let popupactivation=false
    const checked = new Array<Absence>()
    let iteration = 0
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true
        if (this.absences[iteration].status === "JUSTIFIED") {
          popupactivation=true
        }
        checked.push(this.absences[iteration])
      }
      iteration += 1
    })
    if (isChecked) {
      if(popupactivation){
        const list=checked.filter(absence => absence.status=="JUSTIFIED")
        console.log(list)
        this.openRejetDialog(list,checked)
      }
      else{this.refusMultiple(checked)}
    }
    //this.refreshAbsences()
  }

  onDeleteSelection() {
    const checkboxs = document.querySelectorAll('[name="selectCheckABS"]') as NodeListOf<HTMLInputElement>
    console.log("")
    let isChecked = false
    let popupactivation=false
    const checked = new Array<Absence>()
    let iteration = 0
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true
        if (this.absences[iteration].status === "UNJUSTIFIED" || this.absences[iteration].status === "JUSTIFIED") {
          popupactivation=true
        }
        checked.push(this.absences[iteration])
      }
      iteration += 1
    })
    if (isChecked) {
      if(popupactivation){
        const list=checked.filter(absence => absence.status=="UNJUSTIFIED" || absence.status=="JUSTIFIED")
        console.log(list)
        this.openDeleteDialog(list,checked)
      }
      else{this.deleteMultiple(checked)}
    }
    //this.refreshAbsences()
  }

  openValidDialog(absencelist:Absence[],absencestovalid:Absence[]): void {
    const dialogRef = this.dialog.open(DialogMultiValidationAbsenceComponent,
    {
      data:{absences:absencelist}
    });
    console.log("banane")
    dialogRef.afterClosed().subscribe(result =>{
      console.log(result)
      if(result === true){
        this.validMultiple(absencestovalid)
      }
    }) 
    console.log("banane")
  }

  openRejetDialog(absencelist:Absence[],absencestorejet:Absence[]): void {
    const dialogRef = this.dialog.open(DialogMultiRejetAbsenceComponent,
    {
      data:{absences:absencelist}
    });
    console.log("banane")
    dialogRef.afterClosed().subscribe(result =>{
      console.log(result)
      if(result === true){
        this.refusMultiple(absencestorejet)
      }
    }) 
    console.log("banane")
  }

  openDeleteDialog(absencelist:Absence[],absencestodelete:Absence[]): void {
    const dialogRef = this.dialog.open(DialogMultiSuppressionAbsenceComponent,
    {
      data:{absences:absencelist}
    });
    console.log("banane")
    dialogRef.afterClosed().subscribe(result =>{
      console.log(result)
      if(result === true){
        this.deleteMultiple(absencestodelete)
      }
    }) 
    console.log("banane")
  }

  deleteMultiple(absencelist:Absence[]){
    absencelist.forEach((absence) => {
      console.log(absence.id)
      this.onDelete(absence.id);
    })
  }

  validMultiple(absencelist:Absence[]){
    absencelist.forEach((absence) => {
      console.log(absence.id)
      this.onValid(absence.id);
    })
  }

  refusMultiple(absencelist:Absence[]){
    absencelist.forEach((absence) => {
      console.log(absence.id)
      this.onRefus(absence.id);
    })
  }
}

