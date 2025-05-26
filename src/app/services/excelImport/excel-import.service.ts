import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { Maquette } from 'app/features/maquette/models/maquette.model';
import FileSaver from 'file-saver';
import ExcelJS from 'exceljs';
import { YearService } from '../year/year.service';
import { SemesterService } from '../semester/semester.service';
import { Ressource } from 'app/features/ressource/models/ressource.model';
import { MaquetteService } from '../maquette.service';

type ExcelRow = [string?, string?, string?];
type ExcelRowRessource = [string?, string?, string?, string?, number?, number?, number?];

@Injectable({
  providedIn: 'root'
})
export class ExcelImportService {

  private dataSubject = new BehaviorSubject<Maquette[]>([]);
  private dataRessourceSubject = new BehaviorSubject<Ressource[]>([]);

  data$ = this.dataSubject.asObservable();
  dataRessource$ = this.dataRessourceSubject.asObservable();

  private yearCache = new Map<string, number>(); // Pour éviter les requêtes redondantes
  private semesterCache = new Map<string, number>(); // Pour éviter les requêtes redondantes
  private maquetteCache = new Map<string, number>(); // Pour éviter les requête redondantes

  constructor(private yearService: YearService, private semesterService: SemesterService, private maquetteService: MaquetteService) {}

  // Méthode pour lire le fichier Excel pour les maquettes et extraire les données
  parseExcelFile(file: File): void {
    const reader = new FileReader();

    reader.onload = async (e: ProgressEvent<FileReader>) => {
      const binaryString = e.target?.result as string;
      const workbook = XLSX.read(binaryString, { type: 'binary' });

      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as ExcelRow[];

      const data = this.filterData(rawData);

      const maquettes = await this.transformData(data); // Attendre la transformation
      this.dataSubject.next(maquettes);
    };

    reader.readAsBinaryString(file);
  }

  parseExcelFileRessource(file: File): void {
    const reader = new FileReader();

    reader.onload = async (e: ProgressEvent<FileReader>) => {
      const binaryString = e.target?.result as string;
      const workbook = XLSX.read(binaryString, { type: 'binary' });

      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as ExcelRowRessource[];

      const data = this.filterDataRessource(rawData);

      const ressources = await this.transformDataRessource(data);
      this.dataRessourceSubject.next(ressources);
    };
    
    reader.readAsBinaryString(file);
  }

  // Transformation des données extraites en type Maquette[]
  private async transformData(rawData: ExcelRow[]): Promise<Maquette[]> {
    const maquettes: Maquette[] = [];

    for (const row of rawData.slice(1)) {
      const [formation, annee, semestre] = row;

      if (!formation || !annee || !semestre) {
        console.error('Les champs "formation", "annee" et "semestre" sont obligatoires.');
        continue;
      }

      const annee_id = await this.findYearId(annee);
      const semestre_id = await this.findSemesterId(semestre);

      if (!annee_id) {
        console.warn(`Année non trouvée ou invalide : ${annee}`);
        continue;
      }

      if (!semestre_id) {
        console.log(`Semestre non trouvé ou invalide : ${semestre}`);
        continue;
      }

      maquettes.push({
        id: 0,
        formation,
        annee_id,
        semestre_id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    return maquettes;
  }

  private async transformDataRessource(rawData: ExcelRowRessource[]): Promise<Ressource[]> {
    const ressources: Ressource[] = [];

    for (const row of rawData.slice(1)) {
      const [formation, code, nom, description, heure_cm, heure_td, heure_tp] = row;

      if (!formation || 
          !code || 
          !nom || 
          !description || 
          heure_cm === undefined ||
          heure_td === undefined ||
          heure_tp === undefined) 
      {
        console.error(`Les champs "formation', "code", "nom", "description", "heure_cm", "heure_td" et "heure_tp" sont obligatoires.`)
        continue;
      }

      const maquette_id = await this.findMaquetteId(formation);
      
      if(!maquette_id) {
        console.warn(`Maquette non trouvée ou invalide : ${formation}`);
        continue;
      }

      ressources.push({
        id: 0,
        code: code,
        nom: nom,
        description: description,
        heuresCM: heure_cm,
        heuresTD: heure_td,
        heuresTP: heure_tp,
        maquetteId: maquette_id,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    }
    return ressources;
  }

  filterData(data: ExcelRow[]): ExcelRow[] {
    return data.filter(([formation, annee, semestre]) => {
      return formation && annee && semestre;
    });
  }

  filterDataRessource(data: ExcelRowRessource[]): ExcelRowRessource[] {
    return data.filter(([maquette, code, nom, description, heure_cm, heure_td, heure_tp]) => {
      return (
        maquette &&
        code &&
        nom &&
        description &&
        heure_cm !== undefined &&
        heure_td !== undefined &&
        heure_tp !== undefined
      );
    });
  }

async findYearId(annee: string): Promise<number | null> {
  if (this.yearCache.has(annee)) {
    return this.yearCache.get(annee)!;
  }

  const years = annee.split('-');
  const startYear = new Date(parseInt(years[0]), 0, 1);

  try {
    const yearList = await firstValueFrom(this.yearService.getByStartYear(startYear));

    if (!yearList || yearList.length === 0) {
      console.warn(`Année non trouvée : ${annee}`);
      return null;
    }
    const yearId = yearList[0].id;
    this.yearCache.set(annee, yearId);
    return yearId;
  } catch (error) {
    console.error(`Erreur lors de la récupération de l'année ${annee} :`, error);
    return null;
  }
}

  async findSemesterId(semester: string): Promise<number | null> {
    if(this.semesterCache.has(semester)) {
      return this.semesterCache.get(semester)!;
    }

    const match = semester.match(/\d+/);
    const semesterNumber = match ? Number(match[0]) : null;

    if (semesterNumber === null) {
      console.warn(`Numéro de semestre invalide : ${semester}`);
      return null;
    }

    try {
      const semesterList = await firstValueFrom(this.semesterService.getBySemesterNumber(semesterNumber));

      if(!semesterList || semesterList.length === 0) {
        console.warn(`Semestre non trouvée : ${semester}`);
        return null;
      }
      const semesterId = semesterList[0].id;
      this.semesterCache.set(semester, semesterId);
      return semesterId;
    } catch (error) {
      console.error(`Erreur lors de la réccupération du semestre ${semesterNumber} :`, error);
      return null;
    }
  }

  async findMaquetteId(maquette: string): Promise<number | null> {
    if (this.maquetteCache.has(maquette)) {
      return this.maquetteCache.get(maquette)!;
    }

    const maquettes = maquette.split(';');
    const formation = maquettes[0];

    try {
      const maquetteList = await firstValueFrom(this.maquetteService.getByFormation(formation));
      
      if (!maquetteList || maquetteList.length === 0) {
        console.warn(`Maquette non trouvée : ${maquette}`);
        return null;
      }
      const maquetteId = maquetteList[0].id;
      this.maquetteCache.set(maquette, maquetteId);
      return maquetteId;
    } catch (error) {
      console.error(`Erreur lors de la réccupération de la maquette ${maquette} : `, error);
      return null;
    }
  }

  // Export du fichier modèle pour les maquettes
  exportModel(years: string[], semesters: string[]): void {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Modèle');

    worksheet.columns = [
      { header: 'Formation', key: 'formation', width: 30 },
      { header: 'Année', key: 'annee', width: 30 },
      { header: 'Semestre', key: 'semestre', width: 30 },
    ];

    worksheet.getRow(1).eachCell((cell: any) => {
      cell.font = { bold: true, color: { argb: '000000' } };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFC8C8C8' },
      };
      cell.alignment = { horizontal: 'center' };
    });

    for (let i = 0; i < 10; i++) {
      worksheet.addRow({
        formation: '',
        annee: 'Sélectionner une année',
        semestre: 'Sélectionner un semestre',
      });
    }

    for (let rowIndex = 2; rowIndex <= 11; rowIndex++) {
      const cellSemester = worksheet.getCell(`C${rowIndex}`);
      const cellYear = worksheet.getCell(`B${rowIndex}`);

      cellSemester.value = 'Sélectionner un semestre';
      cellSemester.font = { italic: true, color: { argb: 'FF888888' } };

      cellYear.value = 'Sélectionner une année';
      cellYear.font = { italic: true, color: { argb: 'FF888888' } };

      cellSemester.dataValidation = {
        type: 'list',
        allowBlank: true,
        formulae: [`"${semesters.join(',')}"`],
        showErrorMessage: true,
        errorTitle: 'Semestre invalide',
        error: 'Veuillez sélectionner un semestre valide parmi la liste',
      };

      cellYear.dataValidation = {
        type: 'list',
        allowBlank: true,
        formulae: [`"${years.join(',')}"`],
        showErrorMessage: true,
        errorTitle: 'Année invalide',
        error: 'Veuillez sélectionner une année valide parmi la liste.',
      };
    }

    workbook.xlsx.writeBuffer().then((buffer: any) => {
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      FileSaver.saveAs(blob, 'modele_maquette.xlsx');
    });
  }

  // Export du fichier modèle pour les ressources
  exportModelRessources(maquettes: string[]): void {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Modèle');

    worksheet.columns = [
      { header: 'Maquette', key: 'maquette', width: 30 },
      { header: 'Code ressource (R.xx.xx)', key: 'code', width: 30 },
      { header: 'Nom', key: 'nom', width: 30 },
      { header: 'Description', key: 'description', width: 30 },
      { header: 'Heure CM', key: 'heure_cm', width: 30 },
      { header: 'Heure TD', key: 'heure_td', width: 30 },
      { header: 'Heure TP', key: 'heure_tp', width: 30 },
    ];

    // Style de la première ligne (en-têtes)
    worksheet.getRow(1).eachCell((cell: any) => {
      cell.font = { bold: true, color: { argb: '000000' } };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFC8C8C8' },
      };
      cell.alignment = { horizontal: 'center' };
    });

    // Ajout de 10 lignes vierges avec exemples / placeholders
    for (let i = 0; i < 10; i++) {
      worksheet.addRow({
        maquette: 'Sélectionnez une formation',
        code: '',
        nom: '',
        description: '',
        heure_cm: '',
        heure_td: '',
        heure_tp: '',
      });
    }

    // Ajout de la validation de données
    for (let rowIndex = 2; rowIndex <= 11; rowIndex++) {
      const cellMaquette = worksheet.getCell(`A${rowIndex}`);
      const cellHeureCM = worksheet.getCell(`E${rowIndex}`);
      const cellHeureTD = worksheet.getCell(`F${rowIndex}`);
      const cellHeureTP = worksheet.getCell(`G${rowIndex}`);

      cellMaquette.value = 'Sélectionnez une formation';
      cellMaquette.font = { italic: true, color: { argb: 'FF888888' } };

      cellMaquette.dataValidation = {
        type: 'list',
        allowBlank: true,
        formulae: [`"${maquettes.join(',')}"`],
        showErrorMessage: true,
        errorTitle: 'Formation invalide',
        error: 'Veuillez sélectionner une formation valide parmi la liste !',
      };

       // Validation pour Heure CM
      cellHeureCM.dataValidation = {
        type: 'decimal',
        operator: 'greaterThanOrEqual',
        allowBlank: true,
        formulae: [0],
        showErrorMessage: true,
        errorTitle: 'Valeur invalide',
        error: 'Veuillez entrer un nombre (>= 0) pour Heure CM',
      };

      // Validation pour Heure TD
      cellHeureTD.dataValidation = {
        type: 'decimal',
        operator: 'greaterThanOrEqual',
        allowBlank: true,
        formulae: [0],
        showErrorMessage: true,
        errorTitle: 'Valeur invalide',
        error: 'Veuillez entrer un nombre (>= 0) pour Heure TD',
      };

      // Validation pour Heure TP
      cellHeureTP.dataValidation = {
        type: 'decimal',
        operator: 'greaterThanOrEqual',
        allowBlank: true,
        formulae: [0],
        showErrorMessage: true,
        errorTitle: 'Valeur invalide',
        error: 'Veuillez entrer un nombre (>= 0) pour Heure TP',
      };
    }

    // Génération du fichier Excel
    workbook.xlsx.writeBuffer().then((buffer: any) => {
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      FileSaver.saveAs(blob, 'modele_ressources.xlsx');
    });
  }

  // Génération du fichier récap des ressources
  async exportRessourcesToExcel(ressources: Ressource[]): Promise<void> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Ressources');

    // Définir les colonnes avec en-têtes et largeur
    worksheet.columns = [
      { header: 'Formation', key: 'maquette', width: 30 },
      { header: 'Code ressource (R.xx.xx)', key: 'code', width: 30 },
      { header: 'Nom', key: 'nom', width: 30 },
      { header: 'Description', key: 'description', width: 30 },
      { header: 'Heure CM', key: 'heure_cm', width: 30 },
      { header: 'Heure TD', key: 'heure_td', width: 30 },
      { header: 'Heure TP', key: 'heure_tp', width: 30 },
    ];

    // Style de l'en-tête
    worksheet.getRow(1).eachCell((cell: any) => {
      cell.font = { bold: true, color: { argb: '000000' } };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFC8C8C8' },
      };
      cell.alignment = { horizontal: 'center' };
    });

    // Ajout des ressources comme lignes
    ressources.forEach(ress => {
      worksheet.addRow({
        maquette: ress.maquette?.formation ?? 'Non défini',
        code: ress.code ?? '',
        nom: ress.nom ?? '',
        description: ress.description ?? '',
        heure_cm: ress.heuresCM ?? '',
        heure_td: ress.heuresTD ?? '',
        heure_tp: ress.heuresTP ?? '',
      });
    });

    // Génération du fichier Excel
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    FileSaver.saveAs(blob, 'recapitulatif_ressources.xlsx');
  }

  // Génération du fichier récap des maquettes
  async exportMaquettesToExcel(maquettes: Maquette[]): Promise<void> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Maquettes');

    // Définir les colonnes avec en-têtes et largeur
    worksheet.columns = [
      { header: 'Formation', key: 'formation', width: 30 },
      { header: 'Année', key: 'annee', width: 30 },
      { header: 'Semestre', key: 'semestre', width: 30 },
    ];

    // Style de l'en-tête
    worksheet.getRow(1).eachCell((cell: any) => {
      cell.font = { bold: true, color: { argb: '000000' } };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFC8C8C8' },
      };
      cell.alignment = { horizontal: 'center' };
    });

    // Ajout des maquettes comme lignes
    for (const maquette of maquettes) {      
      const year = await firstValueFrom(this.yearService.getOne(maquette.annee_id));
      const semester = await firstValueFrom(this.semesterService.getOne(maquette.semestre_id));
      worksheet.addRow({
        formation: maquette.formation ?? '',
        annee: `${new Date(year.startYear).getFullYear()} - ${new Date(year.endYear).getFullYear()}`,
        semestre: `Semestre ${semester.semesterNumber}`,
      });
    };

    // Génération du fichier Excel
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    FileSaver.saveAs(blob, 'recapitulatif_maquettes.xlsx');
  }
}
