import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-file-input',
  template: `
    <div class="mb-4">
      <label class="block text-gray-700 font-bold" [for]="id">{{ label }}
        <sup *ngIf="required" class="required" title="Ce champ est requis" style="color: red; margin-right: 5px;">*</sup>
      </label>
      <input
        [id]="id"
        type="file"
        [required]="required"
        class="mr-2 leading-tight"
        (change)="onFileChange($event)"
      />
      <div *ngIf="fileName" class="text-sm text-gray-500 mt-2">Fichier sélectionné : {{ fileName }}</div>
    </div>
  `,
  styles: `
    input {
      background-clip: padding-box;
      background-color: #fff;
      border: 1px solid #ced4da;
      border-radius: .25rem;
      color: #495057;
      display: block;
      font-size: 1rem;
      line-height: 1.5;
      padding: .375rem .75rem;
      transition: border-color .15s ease-in-out, box-shadow .15s ease-in-out;
      width: 100%;
    }
    .required {
      color: red;
    }
  `,
  imports: [ReactiveFormsModule, CommonModule],
  standalone: true
})
export class FileInputComponent {
  @Input() label!: string;
  @Input() id!: string;
  @Input() required: boolean = false;
  @Output() fileChanged = new EventEmitter<HTMLInputElement | null>();

  fileName: string | null = null;

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0] || null;
    this.fileName = file ? file.name : null;

    this.fileChanged.emit(input);
  }
}