import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OffreService } from '@sa/services/offre.service';
import { BackgroundAnimationComponent } from '@shared/background-animation/background-animation.component';

@Component({
  selector: 'app-creer-offre',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BackgroundAnimationComponent],
  templateUrl: './creer-offre.component.html',
  styleUrls: ['./creer-offre.component.css']
})
export class CreerOffreComponent implements OnInit {
  offerForm: FormGroup;
  loading = false;
  errorMessage: string | null = null;

  contractTypes = ['INTERNSHIP', 'APPRENTICESHIP'];

  constructor(
    private fb: FormBuilder,
    private offreService: OffreService,
    private router: Router
  ) {
    this.offerForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      company: ['', Validators.required],
      location: ['', Validators.required],
      contractType: ['', Validators.required],
      startDate: ['', Validators.required],
      duration: ['', [Validators.required, Validators.min(1)]],
      status: ['OPEN'],
      tutorId: [null],
      studentId: [null]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.offerForm.invalid) {
      return;
    }
    this.loading = true;
    this.errorMessage = null;
    const offerData = { ...this.offerForm.value };

    offerData.startDate = new Date(offerData.startDate);

    this.offreService.createOffer(offerData).subscribe({
      next: (offer: any) => {
        console.log('Offer created successfully:', offer);
        this.router.navigate(['/stages/liste-offres']);
      },
      error: (err: any) => {
        console.error('Error creating offer:', err);
        this.errorMessage = "Erreur lors de la création de l'offre. Veuillez réessayer.";
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
