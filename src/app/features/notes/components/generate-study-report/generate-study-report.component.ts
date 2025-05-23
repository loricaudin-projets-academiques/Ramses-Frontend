import { Component } from '@angular/core';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';
import { NoteService } from '../../services/note.service';
import { HttpClient } from '@angular/common/http';
import { saveAs } from 'file-saver';
import * as xlsx from 'xlsx';
import { CommonModule } from '@angular/common';
import { StudentData } from '../../models/studentData';

@Component({
  selector: 'app-generate-study-report',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './generate-study-report.component.html',
  styleUrl: './generate-study-report.component.css',
})
export class GenerateStudyReportComponent extends AbstractComponent {
  selectedFile?: File;
  selectedFileName = '';
  override errorMessage = '';
  override successMessage = '';
  isGenerating = false;
  isButtonDisabled = true;
  parsedExcelData: StudentData[] = [];

  readonly authorizedMimeTypes = [
    'application/vnd.ms-excel',
    'application/msexcel',
    'application/x-msexcel',
    'application/x-ms-excel',
    'application/x-excel',
    'application/x-dos_ms_excel',
    'application/xls',
    'application/x-xls',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ];

  constructor(
    private http: HttpClient,
    private noteService: NoteService
  ) {
    super();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) {
      this.errorMessage = 'Aucun fichier sélectionné.';
      this.isButtonDisabled = true;
      return;
    }

    const file = input.files[0];
    this.selectedFile = file;
    this.selectedFileName = file.name;

    if (!this.authorizedMimeTypes.includes(file.type)) {
      this.errorMessage = 'Veuillez sélectionner un fichier Excel valide.';
      this.isButtonDisabled = true;
    } else {
      this.errorMessage = '';
      this.isButtonDisabled = false;
      this.readExcel(file);
    }
  }

  readExcel(file: File): void {
    const reader = new FileReader();

    reader.onload = (e) => {
      const arrayBuffer = e.target?.result;
      if (!arrayBuffer) return;

      try {
        const workbook = xlsx.read(arrayBuffer, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData: StudentData[] = xlsx.utils.sheet_to_json(sheet);
        console.log('Excel data:', jsonData);
        this.parsedExcelData = jsonData;
      } catch (err) {
        this.errorMessage = `Erreur lors de la lecture du fichier Excel : ${err}`;
      }
    };

    reader.onerror = () => {
      this.errorMessage = 'Erreur de lecture du fichier.';
    };

    reader.readAsArrayBuffer(file);
  }

  resetForm(): void {
    this.selectedFile = undefined;
    this.selectedFileName = '';
    this.parsedExcelData = [];
    this.isGenerating = false;
    this.isButtonDisabled = true;
    this.errorMessage = '';

    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (input) input.value = '';
  }

  generateReport(): void {
    if (!this.parsedExcelData.length) {
      this.errorMessage = 'Les données Excel sont vides ou non valides.';
      return;
    }

    this.isGenerating = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.noteService.generateStudyReport(this.parsedExcelData).subscribe({
      next: (data) => {
        console.log(data);
        this.successMessage = 'Les rapports ont été générés avec succès!';
        this.isGenerating = false;
        setTimeout(() => {
          this.resetForm();
          this.successMessage = '';
        }, 3000); // Show success message for 3 seconds
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Erreur lors de la génération des rapports.';
        this.isGenerating = false;
      },
    });
  }

}
