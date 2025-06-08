export interface StudentData {
  ID: string;
  Nom: string;
  Prénom: string;
  Mails_etu: string;
  Apprentissage_BUT2?: string;
  Apprentissage_BUT3?: string;
  Parcours_BUT2?: string;
  Parcours_BUT3?: string;
  Effectif_BUT1: number;
  Effectif_BUT2: number;
  Effectif_BUT3: number;
  ProgrammationBUT1: number;
  RangProgBUT1: number;
  ProgrammationBUT2: number;
  RangProgBUT2: number;
  ProgrammationBUT3: number;
  RangProgBUT3: number;
  DonneesBUT1?: number;
  RangDonnBUT1: number;
  DonneesBUT2?: number;
  RangDonnBUT2: number;
  DonneesBUT3?: number;
  RangDonnBUT3: number;
  ASRBUT1: number;
  RangASRBUT1: number;
  ASRBUT2: number;
  RangASRBUT2: number;
  ASRBUT3: number;
  RangASRBUT3: number;
  MathsBUT1: number;
  RangMathsBUT1: number;
  MathsBUT2: number;
  RangMathsBUT2: number;
  MathsBUT3: number;
  RangMathsBUT3: number;
  AnglaisBUT1: number;
  RangAnglaisBUT1: number;
  AnglaisBUT2: number;
  RangAnglaisBUT2: number;
  AnglaisBUT3: number;
  RangAnglaisBUT3: number;
  EGOBUT1: number;
  RangEGOBUT1: number;
  EGOBUT2: number;
  RangEGOBUT2: number;
  EGOBUT3: number;
  RangEGOBUT3: number;
  CommunicationBUT1: number;
  RangCommBUT1: number;
  CommunicationBUT2: number;
  RangCommBUT2: number;
  CommunicationBUT3: number;
  RangCommBUT3: number;
  Nb_ABI_S5?: number;
}

export const lessonsName = {
  PROGRAMMATION: 'Programmation',
  DONNEES: 'Données',
  ASR: 'Architecture et Systèmes Réseaux',
  MATHS: 'Mathématiques',
  ANGLAIS: 'Anglais',
  EGO: 'Économie, Gestion et Organisation',
  COMMUNICATION: 'Communication'
};

export const lessonDescription = {
  progBUT1: 'Développement d\'applications, développement d\'interfaces web',
  progBUT2: 'Développement d\'applications, développement web',
  progBUT3: 'Développement d\'applications, développement web',
  donneesBUT1: 'Gestion des données persistantes (SGBD), expressions réguliéres',
  donneesBUT2: 'Gestion des données persistantes (SGBD)',
  donneesBUT3: 'Gestion des données persistantes (SGBD, NoSQL)',
  ASRBUT1: 'Architecture matérielle, systèmes d\'exploitation, services réseaux',
  ASRBUT2: 'Architecture matérielle, systèmes d\'exploitation, services réseaux',
  ASRBUT3: 'Architecture matérielle, systèmes d\'exploitation, services réseaux',
  mathsBUT1: 'Mathématiques des systèmes numériques, mathématiques discrètes',
  mathsBUT2: 'Mathématiques des systèmes numériques, graphes et langage',
  mathsBUT3: 'Mathématiques des systèmes numériques',
  EGOBUT1: 'Gestion de projet informatique, droit informatique',
  EGOBUT2: 'Gestion de projet informatique, droit informatique',
  EGOBUT3: 'Gestion de projet informatique, droit informatique',
  commBUT1: 'Communication, prise de parole, langue française',
  commBUT2: 'Communication, prise de parole, langue française, PPP',
  commBUT3: 'Communication, prise de parole, langue française, PPP',
};
