import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SemesterService } from 'app/services/semester/semester.service';
import { Semester } from '../semester';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-semester',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './form-semester.component.html',
})
export class FormSemesterComponent implements OnInit {

  semesterNumber = 1;
  error: string | null = null;
  isEditing = false;
  idSemester = 0;

  constructor(private router: Router, private semesterService: SemesterService, private route: ActivatedRoute) {}

  ngOnInit(): void {
      const semesterId = this.route.snapshot.paramMap.get('id');

      if(semesterId) {
        this.isEditing = true;
        this.idSemester = parseInt(semesterId);
        this.loadSemester(parseInt(semesterId));
      }
  }

  loadSemester(id: number) {
    this.semesterService.getOne(id).subscribe({
      next: (data: Semester) => {
        this.semesterNumber = data.semesterNumber;
      }
    })
  }

  onSubmit() {
    if(this.isEditing) {
      const semesterData = {
        semesterNumber: this.semesterNumber,
        updatedAt: new Date(),
      };

      const request = this.semesterService.update(this.idSemester, semesterData);

      request.subscribe({
        next: () => {
          console.log("✅ Semestre enregistrée avec succès !");
          this.router.navigate(['/semesters']);
        },
        error: (err) => {
          this.error = 'Erreur lors de la modification';
          console.error("❌ Erreur backend :", err);
        }
      })
    } else {
      console.log('Formulaire soumis', this.semesterNumber);
      const semesterData = {
        semesterNumber: this.semesterNumber,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      console.log("🔍 Données envoyées :", semesterData);
      
      const request = this.semesterService.create(semesterData);

      request.subscribe({
        next: () => {
          console.log("✅ Semestre enregistrée avec succès !");
          this.router.navigate(['/semesters']);
        },
        error: (err) => {
          this.error = 'Erreur lors de l\'enregistrement';
          console.error("❌ Erreur backend :", err);
        }
      })
    }
  }
}
