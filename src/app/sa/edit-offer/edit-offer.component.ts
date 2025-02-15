import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { OffreService } from '@sa/services/offre.service';
import { BackgroundAnimationComponent } from '@shared/background-animation/background-animation.component';

@Component({
  selector: 'app-edit-offer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BackgroundAnimationComponent],
  templateUrl: './edit-offer.component.html',
  styleUrls: ['./edit-offer.component.css']
})
export class EditOfferComponent implements OnInit {
  offerForm: FormGroup;
  loading = false;
  errorMessage: string | null = null;
  offerId!: number;

  contractTypes = ['INTERNSHIP', 'APPRENTICESHIP'];

  constructor(
    private fb: FormBuilder,
    private offreService: OffreService,
    private router: Router,
    private route: ActivatedRoute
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

  ngOnInit(): void {
    this.offerId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadOffer();
  }

  loadOffer(): void {
    this.offreService.getOfferById(this.offerId).subscribe({
      next: (offer: any) => {
        this.offerForm.patchValue({
          title: offer.title,
          description: offer.description,
          company: offer.company,
          location: offer.location,
          contractType: offer.contractType,
          startDate: new Date(offer.startDate).toISOString().substring(0, 10),
          duration: offer.duration,
          status: offer.status,
          tutorId: offer.tutorId,
          studentId: offer.studentId
        });
      },
      error: (err: any) => {
        console.error(err);
        this.errorMessage = "Erreur lors du chargement de l'offre";
      }
    });
  }

  onSubmit(): void {
    if (this.offerForm.invalid) {
      return;
    }
    this.loading = true;
    this.errorMessage = null;
    const offerData = { ...this.offerForm.value };
    offerData.startDate = new Date(offerData.startDate);

    this.offreService.updateOffer(this.offerId, offerData).subscribe({
      next: (offer: any) => {
        console.log('Offer updated successfully:', offer);
        this.router.navigate(['/stages/liste-offres']);
      },
      error: (err: any) => {
        console.error('Error updating offer:', err);
        this.errorMessage = "Erreur lors de la mise à jour de l'offre. Veuillez réessayer.";
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
