
export enum Tab {
  DASHBOARD = 'DASHBOARD',
  WEEKLY = 'WEEKLY',
  COACH = 'COACH',
  PORTFOLIO = 'PORTFOLIO',
  PROCUREMENT = 'PROCUREMENT',
  RECORDS = 'RECORDS',
  STUDIO = 'STUDIO'
}

export type AttendanceStatus = 'Present' | 'Late' | 'Absent' | 'Sick' | 'Holiday' | 'Emergency' | 'Life Learning';

export interface AssessmentRecord {
  id: string;
  date: string;
  grade: string;
  statement: string;
  parentNote?: string; // Context provided by parent during submission
  pillars: {
    symbolicFluency: string;
    conceptualLogic: string;
    linguisticPrecision: string;
    cognitiveMaturity: string;
  };
}

export interface StudentLedger {
  lastModified: number; // Timestamp for sync version control
  studentName: string;
  age: string;
  phase: string;
  // Faculty Definitions (The People)
  heads: {
    stem: string;       // e.g. "Dad"
    humanities: string; // e.g. "Mum"
  };
  // Faculty Assignments (Specific Subject Mapping)
  faculty: {
    maths: string;       
    literacy: string;    
    handwriting: string; 
    science: string;     // Split from Rotation
    spanish: string;     // Split from Rotation
    portfolio: string;   
  };
  // The 4 Pillars of The Academy Rubric (Current Status)
  symbolicFluency: 'Static' | 'Developing' | 'Automatic';
  conceptualLogic: 'Concrete' | 'Pictorial' | 'Abstract';
  linguisticPrecision: 'Guessing' | 'Decoding' | 'Fluent';
  cognitiveMaturity: 'Passive' | 'Responsive' | 'Articulate';
  directorGrade: string; // Latest Grade
  portfolioEntries: number;
  gallery: string[]; // Base64 strings of uploaded photos
  progressData: Record<string, number[]>; // Key: "YYYY-MM-DD-subject", Value: [0, 1, 3] (indices of checked steps)
  attendance: Record<string, AttendanceStatus>; // Key: "YYYY-MM-DD", Value: Status
  history: AssessmentRecord[]; // Persistent history of past reports
  inventory: string[]; // IDs of purchased items
}

export interface LessonPlan {
  title: string;
  duration: string;
  objective: string;
  script: string[];
  check?: string;
  pronunciation?: string[]; // Specific words/phrases for TTS buttons
  parentTip?: string; // Guidance for the parent on how to teach this specific lesson
}

export interface FridayMeeting {
  mathsCheck: string[];
  literacyCheck: string[];
  lifeSkillsCheck: string[]; // Added Executive Function tracking
  speechTopic: string;
  debateTopic: string;
}

export interface DailyScheduleEntry {
  date: string;
  day: string;
  isRestDay: boolean;
  maths?: LessonPlan;
  literacy?: LessonPlan;
  handwriting?: LessonPlan;
  science?: LessonPlan; // Distinct slot
  spanish?: LessonPlan; // Distinct slot
  portfolio?: LessonPlan;
  fridayMeeting?: FridayMeeting;
}

export interface RoadmapPhase {
  id: number;
  title: string;
  months: string;
  mission: string; // New plain English description
  mathsTarget: string;
  literacyTarget: string;
  enrichment: string;
  details: {
    maths: string[];
    literacy: string[];
    rotation: string[];
  };
  color: string;
}

export interface WeeklyTask {
  day: string;
  focus: string;
  description: string;
  completed: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface HistoryChapter {
  title: string;
  topic: string;
  summary: string[];
  teachingGuide: { step: string; action: string }[];
  narrationQuestions: { q: string; a: string }[];
  journalTask: { drawing: string; sentence: string };
}

export interface ProcurementItem {
  id: string;
  name: string;
  category: 'Maths' | 'Literacy' | 'Science' | 'Essentials' | 'Digital';
  notes?: string;
  usage?: string; // Pedagogical reason for purchase
}

export interface ProcurementWave {
  id: number;
  title: string;
  timing: string;
  description: string;
  items: ProcurementItem[];
}
