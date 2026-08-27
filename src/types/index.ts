// Project Lifecycle Management System (PLMS) TypeScript Types

export type UserRole = 'admin' | 'faculty' | 'student' | 'industry' | 'mentor';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  organization: string;
  title: string;
}

export type ProjectStage =
  | 'proposal_approved'
  | 'project_baseline'
  | 'planning'
  | 'development'
  | 'milestone_review'
  | 'industry_validation'
  | 'pilot'
  | 'final_review'
  | 'ip_tech_transfer'
  | 'final_submission'
  | 'completed';

export type ProjectHealth = 'on_track' | 'at_risk' | 'delayed' | 'completed';

export type BaselineStatus = 'draft' | 'confirmed' | 'locked';

export type MilestoneStatus =
  | 'not_started'
  | 'in_progress'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'delayed';

export type ReviewStatus = 'pending' | 'approved' | 'rejected' | 'changes_requested';

export type FundingStatus = 'pending' | 'approved' | 'released' | 'rejected';

export type PilotStatus =
  | 'planned'
  | 'in_progress'
  | 'testing'
  | 'validated'
  | 'needs_improvement'
  | 'completed';

export type PatentStatus =
  | 'not_started'
  | 'under_review'
  | 'filed'
  | 'approved'
  | 'transferred';

export type TechTransferStatus =
  | 'not_started'
  | 'in_discussion'
  | 'agreement_drafted'
  | 'signed'
  | 'transferred';

export type DeliverableStatus =
  | 'pending'
  | 'in_progress'
  | 'submitted'
  | 'approved'
  | 'rejected';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type RiskStatus = 'identified' | 'mitigating' | 'mitigated' | 'closed';

export type DocumentCategory =
  | 'technical_proposal'
  | 'project_baseline'
  | 'design_document'
  | 'technical_report'
  | 'test_report'
  | 'industry_feedback'
  | 'pilot_report'
  | 'final_report'
  | 'ip_documents';

// ==========================================
// University Collaboration Module Entities
// ==========================================

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  year?: string;
  avatarUrl?: string;
}

export interface StudentTeam {
  id: string;
  name: string;
  university: string;
  department: string;
  leadStudent: string;
  leadEmail: string;
  members: TeamMember[];
  assignedProjectId?: string;
}

export interface FacultyMentor {
  id: string;
  name: string;
  email: string;
  designation: string;
  department: string;
  university: string;
  specialization: string[];
}

export interface TechnicalProposal {
  id: string;
  proposalNumber: string;
  title: string;
  problemStatement: string;
  university: string;
  department: string;
  studentTeamId: string;
  studentTeamName: string;
  facultyMentorId: string;
  facultyMentorName: string;
  facultyMentorEmail: string;
  objectives: string[];
  scope: string;
  expectedDeliverables: string[];
  durationMonths: number;
  estimatedBudget: number;
  approvedDate: string;
  approvalAuthority: string;
  approvalStatus: 'approved' | 'pending' | 'rejected';
  proposalDocUrl?: string;
  isProjectCreated?: boolean;
}

// ==========================================
// Industry Partnership Module Entities
// ==========================================

export interface TechnicalMentor {
  name: string;
  designation: string;
  company: string;
  email: string;
  expertise: string;
}

export interface IndustryPartner {
  id: string;
  name: string;
  logoUrl?: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  partnershipType: 'Direct Industry Sponsor' | 'CSR Partner' | 'R&D Co-Development' | 'Incubator Partner';
  isCsrPartner: boolean;
  fundingCommitment: number;
  technicalMentor: TechnicalMentor;
  requirements: string[];
  pilotRequirements: string;
  ipRequirements: string;
  mentorshipDetails: string;
  status: 'confirmed' | 'pending' | 'active';
  confirmedDate: string;
}

// ==========================================
// PLMS Core Entities
// ==========================================

export interface ProjectBaseline {
  id: string;
  projectId: string;
  projectNumber: string;
  projectTitle: string;
  university: string;
  department: string;
  studentTeamName: string;
  facultyMentorName: string;
  industryPartnerName?: string;
  problemStatement: string;
  objectives: string[];
  scope: string;
  deliverables: string[];
  startDate: string;
  endDate: string;
  budget: number;
  successCriteria: string[];
  status: BaselineStatus;
  confirmedBy?: string;
  confirmedAt?: string;
  lockedBy?: string;
  lockedAt?: string;
  integrityHash?: string;
}

export interface Deliverable {
  id: string;
  projectId: string;
  name: string;
  description: string;
  assignedTeam: string;
  dueDate: string;
  status: DeliverableStatus;
  completionPercentage: number;
  documentName?: string;
  documentUrl?: string;
  facultyApproval: ReviewStatus;
  facultyFeedback?: string;
  industryApproval: ReviewStatus;
  industryFeedback?: string;
}

export interface MilestoneReview {
  id: string;
  milestoneId: string;
  reviewerRole: 'faculty' | 'industry' | 'admin';
  reviewerName: string;
  reviewerEmail: string;
  status: ReviewStatus;
  feedback: string;
  reviewDate: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  milestoneNumber: number;
  name: string;
  description: string;
  startDate: string;
  dueDate: string;
  responsiblePerson: string;
  responsibleRole: string;
  deliverablesSummary: string[];
  percentageWeight: number; // e.g. 10%, 30%, 50%, 75%, 100%
  status: MilestoneStatus;
  submissionDate?: string;
  submissionNotes?: string;
  submissionDocUrl?: string;
  facultyReview: {
    status: ReviewStatus;
    reviewerName?: string;
    feedback?: string;
    reviewedAt?: string;
  };
  industryReview: {
    status: ReviewStatus;
    reviewerName?: string;
    feedback?: string;
    reviewedAt?: string;
  };
  adminReview?: {
    status: ReviewStatus;
    reviewerName?: string;
    feedback?: string;
    reviewedAt?: string;
  };
  isJointMilestone?: boolean;
}

export interface JointMilestone {
  id: string;
  projectId: string;
  milestoneId: string;
  title: string;
  universityResponsibility: string;
  industryResponsibility: string;
  deliverable: string;
  dueDate: string;
  fundingStageId?: string;
  fundingStageName?: string;
  industryApprovalRequired: boolean;
  facultyApprovalRequired: boolean;
  status: MilestoneStatus;
  industryValidationNotes?: string;
  facultyValidationNotes?: string;
}

export interface FundingStage {
  id: string;
  projectId: string;
  stageNumber: number;
  stageName: string; // e.g. 'Initial Approval', 'Prototype Completion', 'Pilot Completion', 'Final Validation'
  percentage: number; // 30%, 30%, 25%, 15%
  amount: number;
  releaseCondition: string;
  status: FundingStatus;
  approvedBy?: string;
  approvedAt?: string;
  releasedAt?: string;
  disbursementReference?: string;
}

export interface PilotProject {
  id: string;
  projectId: string;
  pilotNumber: string;
  industryPartnerName: string;
  industryMentorName: string;
  pilotObjective: string;
  startDate: string;
  endDate: string;
  location: string;
  latitude: number;
  longitude: number;
  testParameters: string[];
  expectedResults: string;
  actualResults?: string;
  industryFeedback?: string;
  facultyFeedback?: string;
  validationStatus: PilotStatus;
  pilotReportUrl?: string;
}

export interface IPRecord {
  id: string;
  projectId: string;
  ipType: 'Patent' | 'Copyright' | 'Trade Secret' | 'Industrial Design' | 'Open Research';
  title: string;
  contributors: string[];
  universityOwnershipPercentage: number;
  industryOwnershipPercentage: number;
  studentOwnershipPercentage?: number;
  patentStatus: PatentStatus;
  patentApplicationNumber?: string;
  filingDate?: string;
  confidentialityStatus: 'Standard NDA' | 'Strict Proprietary' | 'Public Domain' | 'Multi-party Shared';
  technologyTransferStatus: TechTransferStatus;
  licenseTerms?: string;
  supportingDocuments: { name: string; url: string }[];
}

export interface ProjectDocument {
  id: string;
  projectId: string;
  fileName: string;
  version: string;
  uploadedBy: string;
  uploadedByRole: string;
  uploadDate: string;
  category: DocumentCategory;
  fileSizeBytes: number;
  fileType: string;
  downloadUrl: string;
  status: 'active' | 'archived' | 'pending_approval';
}

export interface Risk {
  id: string;
  projectId: string;
  riskName: string;
  description: string;
  probability: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high' | 'critical';
  riskLevel: RiskLevel;
  mitigation: string;
  owner: string;
  status: RiskStatus;
  identifiedDate: string;
}

export interface Notification {
  id: string;
  projectId?: string;
  projectTitle?: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'milestone' | 'review' | 'funding' | 'pilot' | 'ip' | 'risk' | 'system';
  read: boolean;
  actionUrl?: string;
}

export interface ProjectActivity {
  id: string;
  projectId: string;
  actorName: string;
  actorRole: string;
  action: string;
  timestamp: string;
  details?: string;
}

export interface Project {
  id: string;
  projectNumber: string; // e.g. "PLMS-2026-001"
  title: string;
  sourceProposalId: string;
  sourceProposalNumber: string;
  university: string;
  department: string;
  studentTeamId: string;
  studentTeamName: string;
  facultyMentorId: string;
  facultyMentorName: string;
  facultyMentorEmail: string;
  industryPartnerId?: string;
  industryPartnerName?: string;
  isIndustryLinked: boolean;
  problemStatement: string;
  objectives: string[];
  scope: string;
  expectedDeliverables: string[];
  startDate: string;
  expectedCompletionDate: string;
  totalBudget: number;
  releasedBudget: number;
  progressPercentage: number;
  currentStage: ProjectStage;
  health: ProjectHealth;
  baseline: ProjectBaseline;
  milestones: Milestone[];
  jointMilestones: JointMilestone[];
  fundingStages: FundingStage[];
  deliverables: Deliverable[];
  pilot?: PilotProject;
  ipRecord?: IPRecord;
  documents: ProjectDocument[];
  risks: Risk[];
  activities: ProjectActivity[];
}
