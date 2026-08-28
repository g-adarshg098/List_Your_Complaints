export type OrganizationType = 
  | 'MSME' 
  | 'Enterprise' 
  | 'Startup' 
  | 'Corporate CSR' 
  | 'Research Lab' 
  | 'Innovation Hub';

export type UserRole = 'INDUSTRY_ADMIN' | 'INDUSTRY_USER' | 'MENTOR';

export type ProjectStage = 'Ideation' | 'Prototype' | 'Testing' | 'Pilot' | 'Deployment';

export type PartnershipType = 
  | 'Mentorship' 
  | 'CSR Funding' 
  | 'Equipment / Resources' 
  | 'Pilot Testing' 
  | 'Technology Transfer'
  | 'Commercialization'
  | 'Manufacturing Support'
  | 'Industry Expertise';

export type RequestStatus = 'Pending' | 'Under Review' | 'Accepted' | 'Rejected' | 'Withdrawn';

export type PartnershipStatus = 'Pending' | 'Under Review' | 'Accepted' | 'Active' | 'Completed' | 'Rejected' | 'On Hold';

export type PilotStatus = 'None' | 'Planning' | 'Preparation' | 'Active' | 'Completed';

export type TechTransferStatus = 'Pending' | 'Under Review' | 'Due Diligence' | 'Term Sheet Signed' | 'Approved' | 'Rejected' | 'Completed';

export interface IndustryPartner {
  id: string;
  organizationName: string;
  organizationType: OrganizationType;
  cinRegistration: string;
  industryDomain: string;
  description: string;
  website: string;
  logoUrl?: string;
  headquartersCity: string;
  headquartersState: string;
  areasOfExpertise: string[];
  csrFocusAreas: string[];
  preferredProjectDomains: string[];
  availableResources: string[];
  mentorshipCapacity: number;
  annualCsrBudgetInr: number;
  allocatedCsrBudgetInr: number;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
}

export interface IndustryUser {
  id: string;
  partnerId: string;
  fullName: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  role: UserRole;
  expertiseTags: string[];
  avatarUrl?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  type: 'Student' | 'Faculty' | 'Industry Mentor';
  skills: string[];
  avatar?: string;
}

export interface Project {
  id: string;
  title: string;
  universityName: string;
  universityState: string;
  department: string;
  problemDomain: string;
  problemStatement: string;
  proposedSolution: string;
  stage: ProjectStage;
  trlLevel: number;
  technologiesUsed: string[];
  requiredSupportTypes: PartnershipType[];
  fundingRequiredInr: number;
  fundingSecuredInr: number;
  leadFacultyName: string;
  leadFacultyEmail: string;
  leadStudentName: string;
  leadStudentEmail: string;
  location: string;
  teamMembers: TeamMember[];
  commercializationReady: boolean;
  patentStatus: 'NOT_FILED' | 'PROVISIONAL_FILED' | 'PATENT_PUBLISHED' | 'PATENT_GRANTED';
  imageUrl?: string;
  createdAt: string;
  matchPercentage?: number;
}

export interface PartnershipRequest {
  id: string;
  projectId: string;
  partnerId: string;
  partnershipTypes: PartnershipType[];
  supportSummary: string;
  fundingCommittedInr: number;
  technicalExpertiseOffered: string[];
  mentorshipAvailabilityHoursMonth: number;
  equipmentResourcesOffered: string;
  pilotFacilityDetails: string;
  expectedInvolvementScope: string;
  coverMessage: string;
  status: RequestStatus;
  universityFeedback?: string;
  submittedAt: string;
}

export interface Milestone {
  id: string;
  partnershipId: string;
  milestoneNumber: number;
  title: string;
  description: string;
  targetDate: string;
  completedDate?: string;
  fundingTrancheInr: number;
  deliverables: string[];
  status: 'Upcoming' | 'In Progress' | 'Under Review' | 'Completed' | 'Delayed';
  verifiedByIndustry: boolean;
}

export interface Partnership {
  id: string;
  requestId: string;
  projectId: string;
  partnerId: string;
  project: Project;
  partner: IndustryPartner;
  status: PartnershipStatus;
  partnershipTypes: PartnershipType[];
  totalFundingCommittedInr: number;
  totalFundingReleasedInr: number;
  totalFundingUtilizedInr: number;
  startDate: string;
  expectedEndDate: string;
  mouSignedDate?: string;
  leadMentorName: string;
  leadMentorDesignation: string;
  leadMentorExpertise: string;
  currentMilestone: string;
  currentLifecyclePhase: string;
  pilotStatus: PilotStatus;
  milestones: Milestone[];
}

export interface CSRFundingRecord {
  id: string;
  partnershipId: string;
  partnerId: string;
  projectId: string;
  projectTitle: string;
  universityName: string;
  requestedInr: number;
  committedInr: number;
  releasedInr: number;
  utilizedInr: number;
  remainingInr: number;
  purpose: string;
  fundingStage: string;
  complianceCertId: string;
  disbursementDate: string;
  status: 'COMMITTED' | 'RELEASED' | 'UTILIZED' | 'AUDITED';
}

export interface MentorshipOpportunity {
  id: string;
  projectId: string;
  projectTitle: string;
  universityName: string;
  domain: string;
  requiredExpertise: string[];
  description: string;
  estimatedHoursMonth: number;
  matchScore: number;
  assignedMentor?: string;
  status: 'Open' | 'Matched' | 'In Progress';
}

export interface PilotProject {
  id: string;
  partnershipId?: string;
  projectId: string;
  projectTitle: string;
  universityName: string;
  pilotTitle: string;
  facilityLocation: string;
  equipmentProvided: string[];
  startDate: string;
  endDate: string;
  status: 'Planning' | 'Preparation' | 'Active' | 'Completed';
  resultsSummary?: string;
  telemetryData?: {
    efficiencyGainPct?: number;
    testsCompleted?: number;
    uptimePct?: number;
    readingsLogged?: number;
  };
}

export interface TechTransferItem {
  id: string;
  projectId: string;
  projectTitle: string;
  universityName: string;
  domain: string;
  technologyReadiness: string;
  trlLevel: number;
  potential: string;
  patentStatus: string;
  ipLicensingModel: string;
  description: string;
  keyFeatures: string[];
  status: TechTransferStatus;
  suggestedRoyaltyPct: number;
  estimatedMarketSizeInr: string;
}

export interface DocumentItem {
  id: string;
  partnershipId: string;
  title: string;
  documentType: 'MoU Agreement' | 'CSR Grant Letter' | 'Technical Specification' | 'Pilot Evaluation Report' | 'Patent Filing Document' | 'NDA';
  fileName: string;
  fileSizeKb: number;
  uploadedBy: string;
  uploadedAt: string;
  fileUrl?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'PARTNERSHIP_ACCEPTED' | 'PROJECT_MATCH' | 'FUNDING_MILESTONE' | 'PILOT_REPORT' | 'TECH_TRANSFER' | 'MENTOR_SESSION';
  relatedEntityId?: string;
  isRead: boolean;
  createdAt: string;
}
