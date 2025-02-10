import {Role} from "../../users/models/role";
import {User} from "../../users/models/user";

export interface SecondRole {
    id?: number;
    mainRole: Role,
    name: string,
    users?: User[],
}
