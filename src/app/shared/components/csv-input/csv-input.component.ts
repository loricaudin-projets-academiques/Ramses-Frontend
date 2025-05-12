import {Component, EventEmitter, Input, Output} from '@angular/core';
import * as Papa from 'papaparse';
import {ParseResult} from "papaparse";

@Component({
  selector: 'app-csv-reader',
  template: `
<label for="csvFileInput" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline cursor-pointer inline-block">
  {{ label }}
</label>
<input id="csvFileInput" type="file" (change)="onFileSelected($event)" accept=".csv" class="hidden" />
  `,
  standalone: true
})
export class CsvInputComponent {
  @Input() delimiter = ';';
  @Input() label = 'Choisir un fichier';
  @Output() onInputChange = new EventEmitter<ParseResult<unknown>>();
  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        delimiter: this.delimiter,
        dynamicTyping: true,
        complete: (result) => {
          this.onInputChange.emit(result);
        },
      });
    }

  }
}
