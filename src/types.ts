export interface BulletPointImprovement {
  original: string;
  improved: string;
  reason: string;
  impactScoreBefore: number;
  impactScoreAfter: number;
  section: string; // e.g., 'experience', 'projects'
}

export interface GrammarMistake {
  mistake: string;
  correction: string;
  explanation: string;
}

export interface PassiveVoiceExample {
  original: string;
  suggested: string;
}

export interface BuzzwordAlternative {
  word: string;
  replaceWith: string;
}

export interface ResumeAnalysis {
  id: string;
  uploadedAt: string;
  candidateName: string;
  resumeFileName: string;
  resumeText: string;
  mode: 'professional' | 'roast';
  
  // Scores
  overallScore: number;
  letterGrade: string;
  atsScore: number;
  recruiterRating: number; // 1-10
  hiringProbability: number; // 0-100
  formattingScore: number;
  skillsScore: number;
  grammarScore: number;

  // Overview
  strengths: string[];
  weaknesses: string[];
  priorityFixes: string[];
  hiringDecision: 'Yes' | 'Maybe' | 'No';
  hiringExplanation: string;

  // Roast mode content (if roast mode is enabled, it generates this, otherwise general funny roast)
  roastCommentary: string;

  // Detailed Sections
  ats: {
    pass: boolean;
    missingKeywords: string[];
    overusedKeywords: string[];
    suggestedKeywords: string[];
    suggestions: string[];
  };

  grammarAndVoice: {
    score: number;
    mistakes: GrammarMistake[];
    passiveVoice: PassiveVoiceExample[];
    buzzwords: BuzzwordAlternative[];
  };

  formatting: {
    score: number;
    feedback: string;
    suggestions: string[];
  };

  bulletPointImprovements: BulletPointImprovement[];

  sectionsAnalysis: {
    experience: string[];
    projects: string[];
    skills: string[];
    education: string[];
    summarySuggestions: string;
  };
}

export interface HistoryItem {
  id: string;
  candidateName: string;
  resumeFileName: string;
  overallScore: number;
  letterGrade: string;
  uploadedAt: string;
  mode: 'professional' | 'roast';
}
