export interface OffreModel {
    id_offre_sa: number;
    type: 'stage' | 'alternance';
    titre: string;
    description: string;
    candidatures: CandidatureModel[];
    debut: Date;
    fin: Date;
    statut: 'brouillon' | 'Non pourvu' | 'Pourvu';
}

export interface CandidatureModel {
    id_etudiant: number;
    id_offre: number;
    CV: string;
    LM: string;
}

export interface AffectationTuteurModel {
    id_affectation: number;
    id_tuteur: number;
    id_stage: number;
    commentaire: string;
}