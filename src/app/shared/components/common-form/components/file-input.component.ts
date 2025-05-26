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
      @if (fileLoading) {
        <div class="mt-2 text-blue-500">
          Chargement du fichier en cours...
        </div>
      }
      @if (filePreview && !fileLoading) {
        <div class="mt-2">
            <a [href]="filePreview" target="_blank" class="text-blue-500 hover:underline">
              Aperçu du fichier existant
            </a>
        </div>
      }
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
  @Input() control?: FormControl;
  @Input() label!: string;
  @Input() id!: string;
  @Input() value?: string;
  @Input() required: boolean = false;
  @Output() fileChanged = new EventEmitter<File | null>();

  filePreview: string | null = null;
  fileLoading: boolean = false;

  ngOnInit(): void{
    if(this.value) {
      this.control?.setValue(this.value);
      const file = URL.createObjectURL(this.convertBase64ToFile(this.value));
      this.filePreview = file;
    }
  }
  onFileChange(event: Event): void {
    const input = event?.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (file) {
      this.fileLoading = true;
      this.convertFileToBase64(file).then(base64String => {
        this.control?.setValue(base64String);
        this.filePreview = URL.createObjectURL(file);
        this.fileChanged.emit(file);
        this.fileLoading = false;
      }).catch(error =>{
        console.error('Erreur lors de la récupération du fichier ');
        this.fileLoading = false;
      })
    }

    
  }

  /**
   * Convertit un fichier en chaîne Base64
   */
  convertFileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = () => {
        // Le résultat est au format "data:application/pdf;base64,XXXX..."
        // On extrait uniquement la partie Base64 si nécessaire
        const base64String = reader.result as string;
        const base64 = base64String.split(',')[1];
        resolve(base64);
      };
      
      reader.onerror = () => {
        reject(new Error('Échec de la lecture du fichier'));
      };
      
      reader.readAsDataURL(file);
    });
  }

  convertBase64ToFile(base64: string){
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });

      return blob;
  }

}

