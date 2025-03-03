# Frontend RAMSES2

## Branches

- Main : Branche principale du projet.
- Develop : Branche du projet mis en communs.
- SA/dev : Branch du module Stages et Alternances.
- Notes/dev : Branches du Module de notes.
- EDT/dev : Branche du module des Emplois Du Temps.
- Mails/dev : Branche du module de Mails.
- Users/dev : Nranche  du module de gestion des utilisateurs.
- Absences/dev : Branche du module d'Absences.
- RE/dev : Branche du module Ressources Enseignants.
## Fichiers de RA2
- [Suivi des tâches](https://univlyon1fr-my.sharepoint.com/:x:/g/personal/samba-ndojh_ndiaye_365_univ-lyon1_fr/Ed8weQhiR7NGtUJUkjnjxGMB7MNOf1HtiTb2LI-uczBS7Q?rtime=0QfeCjJR3Ug)
- [Présentation](readmefiles/Diapo%20Oral.pptx)
- [Rapport](readmefiles/Dossier%20technique%20RAMSES%202%20(BUT3-RA2).pdf)
### Groupes projet
- Cyril D. (Chef Global et Mails)
- Jason G. (Chef Global et SA)
- Axel R. et Erwan C. (Chefs EDT)
- Lucas, Mathis et Nahil (Membres EDT et RGPD)
- Sami A. et Anis O. (Chef RE)
- Enzo et Touhami (Membres RE)
- Benjamin D. (Chef Mails)
- Djibril F. (Membre Mails)
- Emmanuel A. et Thimothée A. (Chefs Notes)
- Emmanuel A. (Chef Users et Admin)
- Clément C. et Victor V. (Membres Notes)
- Evan B. (Chef SA)
- Lina L. et Khanison (Membres SA)


### Lead développeur global
- Emmanuel ARDOIN


## Sommaire
1. [Applications conseillées](#applications-conseillées)
2. [Prérequis](#prérequis)
3. [Clonage](#clonage)
4. [Installation](#installation)
5. [Démarrage du projet](#démarrage-du-projet)
6. [Commandes](#commandes)
7. [Conseils et utilisation du projet](#conseils-et-utilisation-du-projet-pour-les-prochains-qui-reprendront-le-projet)
   <br>7.1. [Template de page](#1-template-de-pag)
   <br>7.1. [Formulaire](#2-générateur-de-formulaire-pas-encore-optimal)
   <br>7.1. [Table](#3-générateur-de-table)

## Applications conseillées
<a name="app-cons"></a>
- **IDE** : JetBrain (Intellij IDEA, WebStorm, ...) avec la licence étudiante (gratuite).
- **Git** : Git Fork pour une visualisation graphique.

## Prérequis
<a name="prerequis"></a>
- Git
- Node version >= 18
- Angular : `npm install -g @angular/cli`
## Clonage

<a name="clonage"></a>
```
git clone https://forge.univ-lyon1.fr/ramses2/frontend.git
```

## Installation

<a name="installation"></a>
```
npm install
```

## Démarrage du projet

<a name="demarrage-du-projet"></a>
- **Dev**: `ng serve`
- **Prod**: `ng build`
- **Test**: `ng test`

## Commandes

<a name="commandes"></a>
- Créer un composant : `ng generate component component-name` ou `ng g c component-name`
- Créer un service : `ng generate service service-name` ou `ng g s service-name`
- Créer un model : `ng generate interface model-name` ou `ng g i model-name`

## Conseils et utilisation du projet pour les prochains qui reprendront le projet.
<a name="conseils"></a>

#### Si besoin demandez à Emmanuel Ardoin

### 1. Template de page

#### Pourquoi ?

- Gain de temps
- Des paramètres utiles
- Affichage d'un chargement
- Affichage de messages flash (error/success)

#### Comment l'ajouter ?

Dans votre composant, vous devez:
- étendre la classe principale par AbstractComponent pour obtenir les variables paramètres
- dans le html : 

![img.png](image_readme/menuItemCommonComponent.png)

#### Les paramètres

- **softLoading** : affiche un chargement sans enlever le contenu de la page (lié avec ***onChangeSoftLoading(boolean)***)
- **loading** : affiche un chargement en enlevant le contenu de la page (lié avec ***onChangeLoading(boolean)***)
- **successMessage** : affiche un message de réussite sur la page (lié avec ***onChangeSuccessMessage(string | undefined)***)
- **softErrorMessage** : affiche un message d'erreur sur la page sans enlever le contenu de la page (lié avec ***onChangeSoftErrorMessage(string | undefined)***)
- **errorMessage** : affiche un message d'erreur sur la page en enlevant le contenu de la page (lié avec ***onChangeErrorMessage(string | undefined)***)
- **titlePage** : permet de mettre un titre à la page
- **menuItems** :
<br>Permet d'ajouter des boutons (***'delete' | 'edit' | 'show' | 'save' | 'home' | 'back' | 'add'***) en choisissant de les mettre soit dans une side bar soit à côté du titre.
<br>Pour le choix entre name ou type et entre link et onClick():
<br>**Name** sera afficher dans la sidebar mais pas l'icon. **Icon** dans le titre mais pas dans la sidebar.
<br>**Link** sera mis dans ***routerLink*** et **onClick** permet de faire des actions supplémentaire ***(onClick override link)***

![img.png](image_readme/menuItem1.png)
#### Exemples dans la page note et dans la page admin
### 2. Générateur de formulaire (pas encore optimal)
**Voir dans les fichiers de page admin**<br>
src/app/admin/notes/components/form/form-note-admin.component.ts<br>
src/app/admin/notes/components/form/form-note-admin.component.html
### 3. Générateur de table
![img.png](image_readme/table1.png)
<br>
```
<app-template-table [headers]="headers">
@if(not empty list) {
  @for... {
  <tr>
    <td>colonne1</td>
    <td>colonne2</td>
    <td>colonne3</td>
    <td>colonne4</td>
    <td>colonne5</td>
    ...
    <td> // Actions
      <div class="flex justify-center gap-4">
        <a class="text-blue-500 hover:underline"
           [routerLink]="['/admin/note', note.id, 'show']">
          Détails
        </a>
        <a class="text-yellow-500 hover:underline"
           [routerLink]="['/admin/note', note.id, 'edit']">
          Modifier
        </a>
        <a class="text-red-500 hover:underline"
           href="javascript:void(0)"
           (click)="deleteNote(note.id)">
          Supprimer
        </a>
      </div>
    </td>
  </tr>
  }
} @else {
  <tr class="bg-white border-b last:border-none">
    <td [attr.colspan]="headers.length + 1" class="px-6 py-4 text-center">
      Aucune entité enregistrée
    </td>
  </tr>
}
</app-template-table>
```
