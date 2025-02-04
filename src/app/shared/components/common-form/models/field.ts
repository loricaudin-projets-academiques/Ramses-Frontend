import {InputType} from "./TypeInput";
import {FormControl} from "@angular/forms";

export interface Field {
  name: string,
  type: InputType,
  label: string,
  required: boolean,
  default: any,
  control?: FormControl,
  possibleValues?: string[] // UTILISE POUR LE SELECT
}
