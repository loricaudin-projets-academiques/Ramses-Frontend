import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'minusHours',
  standalone: true
})
export class MinusHoursPipe implements PipeTransform {
  transform(date: Date | string, hours: number): Date {
    const d = new Date(date);
    d.setHours(d.getHours() - hours);
    return d;
  }
}
