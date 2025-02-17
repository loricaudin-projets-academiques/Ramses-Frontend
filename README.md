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

## Sommaire

## Applications conseillées

- **IDE** : JetBrain (Intellij IDEA, WebStorm, ...) avec la licence étudiante.
- **Git** : Git Fork pour une visualisation graphique.

## Prérequis
- Git : Installer depuis le navigateur
- Node version 18 : Installer depuis internet
- Angular : `npm install -g @angular/cli`
## Clonage

```
git clone https://forge.univ-lyon1.fr/ramses2/frontend.git
```

## Installation

```
npm install
```

## Démarrage du projet

- **Dev**: `ng serve`
- **Prod**: `ng build`
- **Test**: `ng test`

## Commandes

- Créer un composant : `ng generate component component-name` ou `ng g c component-name`
- Créer un service : `ng generate service service-name` ou `ng g s service-name`
- Créer un model : `ng generate interface model-name` ou `ng g i model-name`

## Conseils pour les prochains qui reprendront le code.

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

#### Exemples

![img.png](image_readme/commoncomponent1.png)
