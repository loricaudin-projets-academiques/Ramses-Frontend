import {Group} from "./group";
import {Note} from "../../notes/models/note";

export interface ResourceApogee {
  id:number;
  codeApogee:string;
  label:string;
  groups?:Group[];
  notes?:Note[];
}
