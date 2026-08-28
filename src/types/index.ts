export type Role = 'university' | 'industry' | 'admin' | 'citizen';

export type OrganizationType = 
  | 'university'
  | 'industry'
  | 'citizen'
  | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  institution?: string;
  department?: string;
  designation?: string;
  organizationType?: OrganizationType;
  organizationName?: string;
  sectorFocus?: string;
  avatar?: string;
  createdAt?: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  organizationType: OrganizationType;
  organizationName: string;
  designation: string;
  department?: string;
  sectorFocus?: string;
}

export type LifecycleStage = 'citizen' | 'ai_screening' | 'university' | 'industry' | 'impact';

export type Priority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type ChallengeStatus = 
  | 'AWAITING_TEAM'
  | 'TEAM_FORMED'
  | 'IN_PROGRESS'
  | 'PROPOSAL_SUBMITTED'
  | 'APPROVED'
  | 'PILOTED'
  | 'COMPLETED';

export interface ProblemProofAttachment {
  name: string;
  type: 'image' | 'video' | 'document';
  size?: string;
  dataUrl?: string;
  uploadedAt: string;
}

export interface Challenge {
  id: string;
  trackingNumber: string;
  title: string;
  description: string;
  citizenOrigin: string;
  category: string;
  priority: Priority;
  status: ChallengeStatus;
  lifecycleStage: LifecycleStage;
  aiMatchScore: number;
  matchedDepartment: string;
  routingDate: string;
  assignedUniversity?: string;
  leadPI?: string;
  teamMembers?: string[];
  duplicateMatchPercentage?: number;
  duplicateChallengeId?: string;
  district?: string;
  affectedPopulation?: string;
  desiredOutcome?: string;
  submittedBy?: string;
  citizenNotes?: string[];
  proofAttachment?: ProblemProofAttachment;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  verifiedBy?: string;
}

export interface Deliverable {
  id: string;
  code: string;
  title: string;
  type: string;
  status: 'VERIFIED' | 'IN_REVIEW' | 'PENDING' | 'ACTION_REQUIRED';
  date: string;
  fileSize?: string;
}

export interface TestingLog {
  id: string;
  logId: string;
  date: string;
  location: string;
  evaluator: string;
  status: 'PASSED' | 'CONDITIONAL' | 'FAILED';
  notes: string;
}

export interface PatentRecord {
  id: string;
  filingNumber: string;
  title: string;
  jurisdiction: string;
  filingDate: string;
  status: 'PROVISIONAL_FILED' | 'PCT_PUBLISHED' | 'EXAMINED' | 'GRANTED';
  assignees: string[];
}

export interface ProjectDetailData {
  id: string;
  trackingId: string;
  title: string;
  abstract: string;
  category: string;
  leadInstitution: string;
  leadPI: string;
  industryPartner?: string;
  budgetAllocated: string;
  lifecycleStage: LifecycleStage;
  kanbanStage: 'TEAM_FORMED' | 'IN_PROGRESS' | 'PROPOSAL_SUBMITTED' | 'APPROVED' | 'PILOTED';
  milestones: ProjectMilestone[];
  deliverables: Deliverable[];
  testingLogs: TestingLog[];
  patents: PatentRecord[];
}

export interface IndustryOpportunity {
  id: string;
  code: string;
  title: string;
  abstract: string;
  institution: string;
  leadPI: string;
  category: string;
  engagementTypes: Array<'Mentoring' | 'Co-development' | 'Funding' | 'Prototyping' | 'Pilot' | 'Tech Transfer'>;
  lifecycleStage: LifecycleStage;
  seeking: string;
  filingDate: string;
  matchScore: number;
}

export interface IndustryCollaboration {
  id: string;
  code: string;
  title: string;
  universityPartner: string;
  leadAcademicPI: string;
  corporateLiaison: string;
  partnershipStage: string;
  stageBadge: string;
  nextMilestone: string;
  nextMilestoneDate: string;
  budgetCommitted: string;
  lifecycleStage: LifecycleStage;
  status: 'ACTIVE' | 'AGREEMENT_FINALIZED' | 'FIELD_TRIAL' | 'COMMERCIAL_SCALE';
  documentUrl?: string;
}

export interface AdminStatOverview {
  activeChallenges: number;
  citizenIntakes: number;
  pendingReview: number;
  systemStatus: string;
  patentsFiled: number;
  startupsCreated: number;
  communityImpactScore: number;
  publicCapitalMobilized: string;
}
