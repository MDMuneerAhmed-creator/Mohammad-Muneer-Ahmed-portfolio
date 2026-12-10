export type RoomTheme = 'light' | 'dark';

export type RoomId =
  | 'hall'
  | 'work'
  | 'engineering'
  | 'experience'
  | 'journey'
  | 'notes'
  | 'about'
  | 'contact';

export interface RoomDefinition {
  id: RoomId;
  path: string;
  label: string;
  theme: RoomTheme;
}

export interface ProjectOutcomeMetric {
  value: string;
  label: string;
}

export interface DiagramStageInfo {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
}

export interface PlannedDevelopment {
  eyebrow: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  stack: string;
  repoUrl?: string;
  liveUrl?: string;
  diagramType:
    | 'leadops'
    | 'buildora'
    | 'astha'
    | 'feedo'
    | 'signlang'
    | 'chatbot'
    | 'aurevia'
    | 'traffic';
  figureCaption: string;
  diagramStages: DiagramStageInfo[];
  problem: string;
  whatIBuilt: string[];
  decisionTitle: string;
  decisionBody: string;
  outcomeSummary?: string;
  outcomes: ProjectOutcomeMetric[];
  planned?: PlannedDevelopment;
  collection?: string;
  collectionSubtitle?: string;
  collectionNumber?: string;
}

export interface EngineeringDiscipline {
  id: string;
  title: string;
  description: string;
  reference: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  meta: string;
  description?: string;
}

export interface ExperienceStat {
  value: string;
  label: string;
}

export interface AlsoOnlineItem {
  title: string;
  url: string;
  description: string;
  tag: string;
  collection?: string;
}

export interface ChronologyMilestone {
  title: string;
  detail?: string;
}

export interface ChronologyYear {
  year: string;
  items: ChronologyMilestone[];
}

export interface EngineeringNote {
  id: string;
  topic: string;
  status: string;
  title: string;
  excerpt: string;
  outline: string[];
  keyTakeaway: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface PortfolioProfile {
  firstName: string;
  middleName: string;
  lastName: string;
  role: string;
  metaLine: string;
  heroSummary: string;
  portraitCaption: string;
  portraitCalloutLeft: string;
  portraitCalloutRight: string;
  techRibbon: string[];
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  socialLinks: SocialLink[];
  projects: ProjectItem[];
  engineeringLead: string;
  disciplines: EngineeringDiscipline[];
  experienceSubtitle: string;
  experienceSummary: string;
  experienceStats: ExperienceStat[];
  experienceItems: ExperienceItem[];
  alsoOnline: AlsoOnlineItem[];
  chronologyRange: string;
  chronology: ChronologyYear[];
  notesIntro: string;
  notes: EngineeringNote[];
  statementLead: string;
  statementParagraphs: string[];
  contactHeadline: string;
  contactSubcopy: string;
  colophonLocation: string;
  year: string;
}
