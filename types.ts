export enum SubjectName {
  Matematica = 'Matemática',
  Linguagens = 'Linguagens',
  Redacao = 'Redação',
  Humanas = 'Humanas',
  Natureza = 'Natureza',
}

export interface Task {
  id: number;
  day: number;
  text: string;
  time: number; // in minutes
  subject: SubjectName;
  completed: boolean;
}

export interface Subject {
  name: SubjectName;
  emoji: string;
  color: string;
  bgColor: string;
}

export interface Topic {
  id: string;
  name: string;
  videoUrl: string;
  theory?: string;
  tips?: string[];
}

export interface Module {
  name: string;
  topics: Topic[];
}

export interface SubjectContent {
  color: string;
  emoji: string;
  modules: Module[];
}
