import { Type } from '@angular/core';

export interface RgpdPopupModel {
    id: number,
    title: String,
    classStyle: String;
    component: Type<any>
}