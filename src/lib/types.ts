export interface HouseholdMember {
  memberNo: number;
  gender: "E" | "K";
  age: number | null;
  ageLabel: string;
  education: string | null;
  agriExperience: string | null;
  hasAgriExperience: boolean;
  socialSecurity: string | null;
  hasSocialSecurity: boolean;
  isWorkingAge: boolean;
}

export interface LivestockInfo {
  hasLivestock: boolean;
  cattle: string | null;
  smallRuminants: string | null;
  poultry: string | null;
}

export interface LandInfo {
  ownedDa: number | null;
  rentedDa: number | null;
  leasedOutDa: number | null;
  sharecroppedDa: number | null;
  totalCultivatedDa: number | null;
  note: string | null;
}

export interface HouseholdRecord {
  id: number;
  code: string;
  province: string;
  district: string;
  village: string;
  year: number;
  enumerator: string;
  enumeratorSlug: string;
  totalPopulation: number;
  maleCount: number;
  femaleCount: number;
  averageAge: number | null;
  workingAgeCount: number;
  agriExperiencedCount: number;
  socialSecurityCount: number;
  members: HouseholdMember[];
  livestock: LivestockInfo;
  land: LandInfo;
  agriWorkDivision: string;
  householdCareDivision: string;
  productionDecision: string;
  budgetControl: string;
  trainingAwareness: string;
  educationBarrierRaw: string;
  educationBarriers: string[];
  infoSourceRaw: string;
  infoSources: string[];
  likertItems: Record<string, number | null>;
  likertDimensionAverages: Record<string, number>;
  likertOverallAverage: number;
  openEndedExpectations: string;
  openEndedImpact: string;
  expectationTags: string[];
  impactTags: string[];
}

export interface SurveyDataset {
  meta: {
    title: string;
    course: string;
    institution: string;
    team: string;
    province: string;
    district: string;
    year: number;
    sampleSize: number;
    totalIndividuals: number;
    anonymized: boolean;
  };
  households: HouseholdRecord[];
}

export interface LikertItem {
  id: string;
  statement: string;
  n: number;
  mean: number;
  distribution: Record<string, number>;
}

export interface LikertDimension {
  id: number;
  title: string;
  fullTitle: string;
  average: number;
  level: string;
  items: LikertItem[];
  lowestItem: {
    id: string;
    mean: number;
    statement: string;
  };
  highestItem: {
    id: string;
    mean: number;
    statement: string;
  };
  tier: "low" | "medium" | "high";
}

export interface LikertDataset {
  scale: Record<string, string>;
  sampleSize: number;
  totalDimensions: number;
  totalItems: number;
  overallAverage: number;
  dimensions: LikertDimension[];
}

export interface ArticleItem {
  id: string;
  title: string;
  authors: string;
  institution: string;
  year: number;
  category: string;
  language: "TR" | "EN";
  sourceType: "Rapor" | "Akademik Makale" | "Resmî Portal" | "Literatür Arşivi";
  summary: string;
  keyFindings: string[];
  cumraConnection: string;
  url: string;
}

export interface BibliographyItem {
  id: number;
  source: string;
  detail: string;
  url?: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  isCaptain: boolean;
  initials: string;
  accent: string;
  bio: string;
  responsibilities: string;
}

export interface GalleryImage {
  src: string;
  filename: string;
  title: string;
  category: string;
  categorySlug: string;
  extension: string;
  mediaType: "image" | "video";
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export type QuizStatus =
  | "lobby"
  | "question"
  | "reveal"
  | "leaderboard"
  | "finished";

export interface QuizSessionRow {
  id: string;
  status: QuizStatus;
  host_session_id: string | null;
  host_name: string | null;
  host_claimed_at: string | null;
  current_question_index: number;
  question_duration_sec: number;
  question_started_at: string | null;
  question_ends_at: string | null;
  updated_at: string;
}

export interface QuizPlayer {
  id: string;
  nickname: string;
  avatar: string;
  score: number;
  streak: number;
  joined_at: string;
}

export interface QuizAnswerSummary {
  question_index: number;
  selected_option: number;
  is_correct: boolean;
  points_awarded: number;
  response_ms: number;
  answered_at: string;
}

export interface QuizPublicQuestion {
  index: number;
  total: number;
  category: string;
  question: string;
  options: [string, string, string, string];
  correctIndex?: number;
  explanation?: string;
}

export interface QuizStatePayload {
  configured: boolean;
  serverNow: string;
  session: QuizSessionRow | null;
  players: QuizPlayer[];
  totalPlayers: number;
  currentQuestion: QuizPublicQuestion | null;
  answerCount: number;
  optionDistribution: [number, number, number, number];
  myPlayer: QuizPlayer | null;
  myAnswer: QuizAnswerSummary | null;
  myRank: number | null;
  pointsToNext: number | null;
  nextPlayerName: string | null;
  myCorrectCount: number;
}
