import { Injectable } from '@angular/core';
import {BaseapiService} from "../../../shared/services/baseapi.service";

@Injectable({
  providedIn: 'root'
})
export class GroupService extends BaseapiService {

  constructor() {
    super();
  }


}
