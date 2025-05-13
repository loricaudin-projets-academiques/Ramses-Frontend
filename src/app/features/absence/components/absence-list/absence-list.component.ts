import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbsenceService } from '../../service/absence.service';
import { Absence, AbsenceStatus } from '../../models/absence.model';
import { BackgroundAnimationComponent } from '../../../../shared/background-animation/background-animation.component';
import { RouterModule } from '@angular/router';
import { User } from '../../../users/models/user';
import { Role } from '../../../users/models/role';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { DialogMultiSuppressionAbsenceComponent } from '../dialog-multi-suppression-absence/dialog-multi-suppression-absence.component';

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [CommonModule, BackgroundAnimationComponent, RouterModule],
  templateUrl: './absence-list.component.html',
})
export class AbsenceListComponent implements OnInit {
  absences: Absence[] = [];
  loading = false;
  error: string | null = null;
  user !: User;
  protected readonly Role = Role;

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
      if (this.user.role !== 'ADMIN') {
        this.loadAbsencesByUser(this.user.id);
      } else {
        this.loadAbsences();
      }
    });
  }



  onDelete(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      console.log("uyguy", this.absenceService.deleteAbsence(id));
      this.absenceService.deleteAbsence(id).subscribe({
        next: () => {
          this.absences = this.absences.filter(r => r.id !== id);
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Erreur:', err);
        }
      });
    }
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
  loadAbsencesByUser(userId: number): void {
    this.loading = true;
    this.absenceService.getAbsencesByUserId(userId).subscribe({
      next: (data) => {
        this.absences = data;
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
    let checked = new Array<Absence>()
    let iteration = 0
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true
        /*if(this.absences[iteration].status==="UNJUSTIFIED"){
          window.confirm("j'aime l'oignon")
        }*/
        checked.push(this.absences[iteration])
      }
      iteration += 1
    })
    if (checked) {
      checked.forEach((absence) => {
        console.log(absence.id)
        let retour = this.absenceService.approveAbsence(absence.id!);
        if (!retour) {
          window.alert("erreur lors de la validation")
        }
      })
    }
    this.refreshAbsences()
    console.log(checked)
  }

  onDeleteSelection() {
    const checkboxs = document.querySelectorAll('[name="selectCheckABS"]') as NodeListOf<HTMLInputElement>
    console.log("")
    let isChecked = false
    let checked = new Array<Absence>()
    let iteration = 0
    checkboxs.forEach((checkbox) => {
      if (checkbox.checked == true) {
        isChecked = true
        if (this.absences[iteration].status === "UNJUSTIFIED") {
          //window.confirm("j'aime l'oignon")
          this.openDialog("0ms", "0ms")
        }
        checked.push(this.absences[iteration])
      }
      iteration += 1
    })
    if (checked) {
      checked.forEach((absence) => {
        console.log(absence.id)
        const retour = this.absenceService.deleteAbsence(absence.id!);
        if (!retour) {
          window.alert("erreur lors de la suppression")
        }
      })
    }
    //this.refreshAbsences()
    console.log(checked)
  }
  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    const dialogRef = this.dialog.open(DialogMultiSuppressionAbsenceComponent,
      {

        // enterAnimationDuration,
        // exitAnimationDuration,
      });
    console.log(dialogRef)
  }
}

