import {InputType} from "./TypeInput";
import {FormControl} from "@angular/forms";
import {Option} from "./option";

export interface Field {
  name: string,
  type: InputType,
  label: string,
  required: boolean,
  default: any,
  detectChanges: boolean,
  control?: FormControl,
  options?: Option[],
  hide?: boolean,
}

export { InputType };
