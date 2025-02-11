import { Component } from '@angular/core';

@Component({
  selector: 'app-my-offer',
  standalone: true,
  imports: [],
  templateUrl: './my-offer.component.html',
  styleUrl: './my-offer.component.css'
})
export class MyOfferComponent {
  showOfferDetails(offer: any) {
    console.log('Offer details: ', offer);
  }

  myOffers = [
    {
      id: 1,
      title: 'Développeur Python',
      description: '5 ans d\'expérience',
      company: 'Areva',
      location: 'Paris',
      contractType: 'APPRENTICESHIP',
      startDate: '2025-02-19 13:28:55',
      duration: 5,
      status: 'OPEN'
    },
    {
      id: 2,
      title: 'Ingénieur DevOps',
      description: '3 ans d\'expérience',
      company: 'Capgemini',
      location: 'Lyon',
      contractType: 'CDI',
      startDate: '2024-11-01 09:00:00',
      duration: 0,
      status: 'OPEN'
    },
    {
      id: 3,
      title: 'Chef de Projet',
      description: '10 ans d\'expérience',
      company: 'Sopra Steria',
      location: 'Marseille',
      contractType: 'CDD',
      startDate: '2024-06-15 08:30:00',
      duration: 12,
      status: 'CLOSED'
    },
    {
      id: 4,
      title: 'Analyste Sécurité',
      description: '2 ans d\'expérience',
      company: 'Thales',
      location: 'Toulouse',
      contractType: 'STAGE',
      startDate: '2025-01-10 10:00:00',
      duration: 6,
      status: 'OPEN'
    },
    {
      id: 5,
      title: 'Développeur Frontend',
      description: '4 ans d\'expérience',
      company: 'Orange',
      location: 'Nantes',
      contractType: 'CDI',
      startDate: '2024-09-01 09:00:00',
      duration: 0,
      status: 'OPEN'
    }
  ];
}
