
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
  parentNote?: string; 
  pillars: {
    symbolicFluency: string;
    conceptualLogic: string;
    linguisticPrecision: string;
    cognitiveMaturity: string;
  };
}

export interface SessionEvidence {
  images: string[];
  analysis: string;
  grade: string;
  timestamp: number;
}

export interface CurriculumState {
  maths: {
    book: string;
    chapter: string;
    nextLesson: string;
    notes: string;
  };
  literacy: {
    phase: string;
    completed: string[];
    nextFocus: string;
    notes: string;
  };
  enrichment: {
    spanish: string;
    science: string;
  };
}

export interface StudentLedger {
  lastModified: number;
  studentName: string;
  age: string;
  phase: string;
  heads: {
    stem: string;
    humanities: string;
  };
  faculty: {
    maths: string;       
    literacy: string;    
    handwriting: string; 
    science: string;     
    spanish: string;     
    history: string; // NEW: Added history to faculty
    portfolio: string;   
  };
  symbolicFluency: 'Static' | 'Developing' | 'Automatic';
  conceptualLogic: 'Concrete' | 'Pictorial' | 'Abstract';
  linguisticPrecision: 'Guessing' | 'Decoding' | 'Fluent';
  cognitiveMaturity: 'Passive' | 'Responsive' | 'Articulate';
  directorGrade: string;
  portfolioEntries: number;
  gallery: string[];
  dailyEvidence: Record<string, SessionEvidence>;
  progressData: Record<string, number[]>;
  attendance: Record<string, AttendanceStatus>;
  history: AssessmentRecord[];
  inventory: string[];
  currentCurriculum?: CurriculumState;
}

export interface LessonPlan {
  title: string;
  duration: string;
  objective: string;
  script: string[];
  check?: string;
  pronunciation?: string[];
  parentTip?: string;
}

export interface FridayMeeting {
  mathsCheck: string[];
  literacyCheck: string[];
  lifeSkillsCheck: string[];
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
  science?: LessonPlan;
  history?: LessonPlan; // NEW: Explicit slot for SOTW
  spanish?: LessonPlan;
  portfolio?: LessonPlan;
  fridayMeeting?: FridayMeeting;
}

export interface RoadmapPhase {
  id: number;
  title: string;
  months: string;
  mission: string;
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
  usage?: string;
}

export interface ProcurementWave {
  id: number;
  title: string;
  timing: string;
  description: string;
  items: ProcurementItem[];
}
