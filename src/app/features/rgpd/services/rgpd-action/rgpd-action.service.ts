import { Injectable } from '@angular/core';
import { RgpdActionModel } from '../../models/rgpd-action.model';

@Injectable({
  providedIn: 'root'
})
export class RgpdActionService {

  rgpdAction: RgpdActionModel[] = [
    {
      id: 1,
      title: 'Gérer vos consentements',
      description: `Dans cette section, vous avez un contrôle total sur les consentements que vous nous
avez accordés concernant l’utilisation de vos données personnelles. Vous pouvez
facilement consulter, modifier ou retirer vos choix à tout moment. Cela inclut, par
exemple, l’autorisation de recevoir des notifications, le partage de vos informations
pour des services spécifiques ou la collecte de données à des fins statistiques. Nous
nous engageons à respecter vos décisions et à traiter vos données dans le strict
respect de notre politique de confidentialité et des exigences du Règlement Général sur
la Protection des Données (RGPD).`,
      classeStyle: 'containerRGPDConsentement',
      route: 'manage-consent'
    },
    {
      id: 2,
      title: 'Interface de Rétractation',
      description: `Cette section vous permet d’exercer pleinement vos droits en matière de gestion de vos
données personnelles. Vous pouvez y retirer votre consentement pour une ou plusieurs
finalités spécifiques, demander la suppression définitive de certaines données, ou
encore annuler des actions ou décisions prises précédemment. L’interface est conçue
pour être simple et accessible, afin de vous offrir un contrôle total sur vos informations
personnelles, dans le respect des exigences du Règlement Général sur la Protection
des Données (RGPD). Chaque demande effectuée ici sera traitée dans les plus brefs
délais et conformément à notre politique de confidentialité.`,
      classeStyle: 'containerRGPDInterfaceRefractation',
      route: 'refractor-interface'
    },
    {
      id: 3,
      title: 'Journal de Rétractation',
      description: `Cette section maintient un registre détaillé de toutes vos demandes de rétractation,
garantissant une transparence totale et une traçabilité complète conformément au
Règlement Général sur la Protection des Données (RGPD). Vous y trouverez l’historique
de vos actions, y compris la nature de chaque demande (retrait de consentement,
suppression de données, annulation d’une action), la date et l’heure de la demande,
ainsi que la réponse ou les mesures prises par notre équipe. Ce journal vous permet de
suivre l’évolution et le traitement de vos requêtes, tout en assurant une documentation
claire de nos engagements envers vos droits.`,
      classeStyle: 'containerRGPDJournalRefractation',
      route: 'retraction-log'
    },
  ]

  public getAllRgpdAction(): RgpdActionModel[] {
    return this.rgpdAction;
  }

  constructor() { }
}
