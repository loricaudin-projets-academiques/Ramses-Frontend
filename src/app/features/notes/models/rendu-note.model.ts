export interface RenduNoteModel {
  nomMatiere: string;
  description?: string;
  dateDevoir: Date;
  dateLimiteDepot: Date;
  lienDepotTommuss: string;
  estDepose: boolean;
}
