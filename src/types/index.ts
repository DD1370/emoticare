export type StressLevel = 'low' | 'moderate' | 'high' | 'severe';

export interface QuestionResponse {
  questionId: string;
  question: string;
  answer: number;
}

export interface StressAssessment {
  id: string;
  user_id?: string;
  responses: QuestionResponse[];
  stress_level: StressLevel;
  stress_score: number;
  created_at: string;
}

export interface CopingStrategy {
  id: string;
  title: string;
  description: string;
  category: 'breathing' | 'mindfulness' | 'physical' | 'social' | 'professional';
  stress_levels: StressLevel[];
  priority: number;
}

export interface ProfessionalResource {
  id: string;
  name: string;
  type: 'hotline' | 'therapy' | 'crisis' | 'online';
  contact: string;
  description: string;
  available_247: boolean;
}

export interface Question {
  id: string;
  question: string;
  weight: number;
  options:string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface LifestyleData {
  userId: string;
  age: number;
}

export interface JournalEntry {
  id?: string;
  userId?: string;
  entryDate: string;
  moodScore: number;
  content: string;
}
