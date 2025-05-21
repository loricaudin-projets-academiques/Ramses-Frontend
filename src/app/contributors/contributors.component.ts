import { NgForOf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-contributors',
  standalone: true,
  imports: [NgForOf],
  templateUrl: './contributors.component.html',
  styleUrl: './contributors.component.css',

})
export class ContributorsComponent {
  public contributors = [
    {
        nom:"ALBERT",
        prenom:"Corentin",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"AUDIN",
        prenom:"Loric",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"BA",
        prenom:"Gatta",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"BIABIANY",
        prenom:"Thomas",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"BONDIER",
        prenom:"Christopher",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"BORDES",
        prenom:"Lomé",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"BOUANANI",
        prenom:"Yacine",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"BOURBON",
        prenom:"Mehdi",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"DÉLÉPINE",
        prenom:"Astrid",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"DOUANGMARATH",
        prenom:"David",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"GHERIBI",
        prenom:"Abdel",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"MAYRAND",
        prenom:"Hugo",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"MORFIN",
        prenom:"Camille",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"ROUSSELOT",
        prenom:"Baptiste",
        role:"Développeur / RGPD / Helper / User",
        photo_url:"https://baptiste.rousselot.name/Portfolio/img/IMG_20230311_152851.jpg"
    },
    {
        nom:"SAUVAGET",
        prenom:"Eliott",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"SONNEY",
        prenom:"Valentin",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"TAIL",
        prenom:"Rayan",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"TEWELDE HABTAY",
        prenom:"Felmon",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"TRICOT",
        prenom:"Baptiste",
        role:"Développeur",
        photo_url:""
    },
    {
        nom:"MALICE",
        prenom:"Larry",
        role:"électricien",
        photo_url:"https://i1.sndcdn.com/artworks-QuEMDPKgu5OtxNgg-2lKFwA-t1080x1080.jpg"
    }
  ]
}
