export interface Student {
  name: string;
  branch: string;
  year: string;
  subjects: string[];
  phoneNumber: string; // WhatsApp Number
  email: string; // Google Email
}

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  reminderTime: string; // WhatsApp reminder time
  addToCalendar: boolean;
  description: string;
  priority: Priority;
  completed: boolean;
}

export interface Notice {
  id: string;
  title: string;
  originalText: string;
  date: string;
  summary: string[]; // 3 bullet points
  broadcasted: boolean;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export type AutomationStatus = 'pending' | 'running' | 'success' | 'failed';

export interface AutomationWorkflow {
  id: string;
  name: string;
  description: string;
  trigger: string;
  status: AutomationStatus;
  lastRun: string;
  type: 'calendar' | 'whatsapp' | 'email';
}
