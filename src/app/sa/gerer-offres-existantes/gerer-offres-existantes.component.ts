import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { BackgroundAnimationComponent } from '@shared/background-animation/background-animation.component';
import { OffreService } from '@sa/services/offre.service';

@Component({
  selector: 'app-gerer-offres-existantes',
  standalone: true,
  imports: [CommonModule, BackgroundAnimationComponent, RouterLink],
  templateUrl: './gerer-offres-existantes.component.html',
  styleUrls: ['./gerer-offres-existantes.component.css']
})
export class GererOffresExistantesComponent {
  Offers: any[] = [];
  errorMessage: string | null = null;
  loading: boolean = false;

  constructor(private offreService: OffreService, private router: Router) {}

  ngOnInit(): void {
    this.loadOffers();
  }

  loadOffers(): void {
    this.loading = true;
    this.offreService.getAllOffres().subscribe({
      next: (offers: any[]) => {
        this.Offers = offers;
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.errorMessage = "Erreur lors du chargement des offres";
        this.loading = false;
      }
    });
  }

  editOffer(offer: any): void {
    // Route d'édition à configurer
    this.router.navigate(['/gerer-offres', 'edit', offer.id]);
  }

  deleteOffer(offerId: number): void {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette offre ?")) {
      this.offreService.deleteOffer(offerId).subscribe({
        next: () => {
          this.Offers = this.Offers.filter(o => o.id !== offerId);
        },
        error: (err: any) => {
          console.error(err);
          this.errorMessage = "Erreur lors de la suppression de l'offre";
        }
      });
    }
  }

  trackByOfferId(index: number, offer: any): number {
    return offer.id;
  }
}
