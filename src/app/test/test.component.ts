import { Component } from '@angular/core';
import * as Papa from 'papaparse';
import {JsonPipe} from "@angular/common";
import {BaseapiService} from "../shared/services/baseapi.service";

@Component({
  selector: 'app-csv-reader',
  template: `
    <input type="file" (change)="onFileSelected($event)" accept=".csv"/>
    <pre>{{ csvData | json }}</pre>
  `,
  imports: [
    JsonPipe
  ],
  standalone: true
})
export class CsvReaderComponent {
  csvData: any;
  constructor(
    private baseApi: BaseapiService,
  ) {
  }
  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        delimiter: ';',
        dynamicTyping: true,
        complete: (result) => {
          console.log(result.data);
          this.csvData = result.data;

          this.baseApi.test(this.csvData).subscribe((data: any) => {
            console.log(data)
          })
        },
      });
    }

  }
}
