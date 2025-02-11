import { Injectable } from '@angular/core';
import { RetractionParameterModel } from '../../models/retraction-paramater.model';

@Injectable({
  providedIn: 'root'
})
export class RgpdRetractionService {

  private retractionParameters: RetractionParameterModel[] = [
    {
      id: 1,
      name: 'Supprimer des données',
      route: 'delete-data',
      isClicked: false
    },
    {
      id: 2,
      name: 'Modifier vos données perso',
      route: 'modify-data',
      isClicked: false
    },
    {
      id: 3,
      name: 'Regarder vos consentements',
      route: 'consent',
      isClicked: false
    },
    {
      id: 4,
      name: 'Annuler une opération',
      route: 'cancel-operation',
      isClicked: false
    }
  ]


  public getAllRetractionParameter(): RetractionParameterModel[] {
    return this.retractionParameters;
  }

  public toggleParameters(id: number) {
    this.retractionParameters.forEach(parameter => {
      if (parameter.id === id) {
        parameter.isClicked = true;
      } else {
        parameter.isClicked = false;
      }
    })
  }

  public getLastParametersClicked(): RetractionParameterModel | undefined {
    return this.retractionParameters.find((paramter) => paramter.isClicked === true);
  }

}
