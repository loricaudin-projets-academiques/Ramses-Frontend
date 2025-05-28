# RAMSES 12 - Front-End

Projet réalisé dans le cadre de la SAÉ S6.A.01 - Évolution d'une application

Projet initial réalisé par le BUT3 RA2, avancé par le BUT3 RA1 (2024-2025)

## Équipe projet

| Étudiant               | Module / Poste                 | Éventuel pseudo        |
| :---------------------:|:------------------------------:|:----------------------:|
| Corentin ALBERT        | EDT                            |                        |
| Loric AUDIN            | Users                          |                        |
| Gatta BA               | Stages & Alternances           | byodd                  |
| Thomas BIABIANY        | Stages & Alternances - Mailing | claquetteuuuh          |
| Christopher BONDIER    | Notes                          | Nuggets                |
| Lomé BORDES            | Absences                       |                        |
| Yacine BOUANANI        | Notes                          |                        |
| Mehdi BOURBON          | EDT - Mailing - Chef de projet |                        |
| Astrid DÉLÉPINE        | EDT                            |                        |
| David DOUANGMARATH     | Absences                       |                        |
| Abd-El-Rahmen GHERIBI  | Mailing - Ressources           |                        |
| Hugo MAYRAND           | Absences                       |                        |
| Camille MORFIN         | Ressources                     |                        |
| Baptiste ROUSSELOT     | RGPD                           | photo de profil tortue |
| Eliott SAUVAGET        | Users                          | p2203596               |
| Valentin SONNEY        | EDT                            |                        |
| Rayan TAIL             | Stages & Alternances           | Nid77                  |
| TEWELDE HABTAY Felmon  | Notes                          |                        |
| Baptiste TRICOT        | Absences                       |                        |

- Lomé + David ont fait tous leurs commits ensemble (problème de PC)
- Loric + Eliott ont travaillé ensemble sur les rôles (deux commits environ)

## Sommaire
1. [Applications conseillées](#applications-conseillées)
2. [Prérequis](#prérequis)
3. [Clonage](#clonage)
4. [Installation](#installation)
5. [Démarrage du projet](#démarrage-du-projet)
6. [Commandes](#commandes)
7. [Conseils et utilisation du projet](#conseils-et-utilisation-du-projet-pour-les-prochains-qui-reprendront-le-projet)
   <br>7.1. [Template de page](#1-template-de-pag)
   <br>7.2. [Formulaire](#2-générateur-de-formulaire-pas-encore-optimal)
   <br>7.3. [Table](#3-générateur-de-table)

## Applications conseillées

- **IDE** : JetBrains (IntelliJ IDEA, WebStorm, ...) avec la licence étudiante (gratuite).
- **Git** : Git Fork pour une visualisation graphique.
- **Postman** : Pour faire des requêtes HTTP (GET, POST, ...)

## Prérequis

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

#### Si besoin demandez à la RA1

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
