// ==============================================================================
// JHARKHAND SOCIETAL INNOVATION COLLABORATION PORTAL - Types Definition
// Problem Statement 26043 - Dept. of Higher & Technical Education, Govt. of Jharkhand
// ==============================================================================

export type SubmitterRole = 
  | 'citizen'
  | 'panchayat_representative'
  | 'urban_local_body_member'
  | 'community_ngo'
  | 'government_department';

export type ChallengeSeverity = 'low' | 'medium' | 'high' | 'critical';

export type ChallengeStatus = 
  | 'submitted'
  | 'ai_categorized_deduped'
  | 'routed_to_university'
  | 'team_assigned'
  | 'industry_partner_linked'
  | 'prototyping_in_progress'
  | 'resolved_and_impact_verified';

export type AttachmentType = 'image' | 'video' | 'audio' | 'document';

export interface Attachment {
  id: string;
  type: AttachmentType;
  fileName: string;
  url: string;
  sizeBytes?: number;
  mimeType?: string;
  durationSeconds?: number; // for audio voice notes
  transcript?: string;
  isPrimary?: boolean;
}

export interface ThematicDomain {
  id: string;
  nameEn: string;
  nameHi: string;
  descriptionEn: string;
  descriptionHi: string;
  iconName: string;
  colorCode: string;
}

export interface DistrictInfo {
  id: number;
  name: string;
  nameHi: string;
  code: string;
  division: string;
  headquarters: string;
  lat: number;
  lng: number;
  blocks: string[];
}

export interface TimelineEvent {
  id: string;
  stage: ChallengeStatus;
  title: string;
  titleHi?: string;
  description: string;
  descriptionHi?: string;
  actorName: string;
  actorRole: string;
  timestamp: string;
  metadata?: {
    heiName?: string;
    teamLead?: string;
    studentCount?: number;
    industryName?: string;
    csrFundingLakhs?: number;
    prototypeUrl?: string;
    pilotLocation?: string;
    patentNumber?: string;
  };
}

export interface CommentItem {
  id: string;
  challengeId: string;
  authorName: string;
  authorRole: 'citizen_submitter' | 'university_faculty' | 'student_innovator' | 'industry_mentor' | 'govt_official' | 'community_member';
  authorOrg?: string;
  text: string;
  isOfficialClarification: boolean;
  createdAt: string;
}

export interface EndorsementItem {
  id: string;
  challengeId: string;
  userName: string;
  district: string;
  comment?: string;
  createdAt: string;
}

export interface ChallengeItem {
  id: string;
  trackingId: string;
  title: string;
  description: string;
  domainId: string;
  severity: ChallengeSeverity;
  estimatedAffectedPopulation: number;
  impactScope: 'village' | 'panchayat' | 'block' | 'district';
  
  // Location
  district: string;
  block?: string;
  panchayat?: string;
  villageOrWard?: string;
  landmarkAddress: string;
  latitude: number;
  longitude: number;
  
  // Submitter info
  submitterRole: SubmitterRole;
  submitterName: string;
  submitterPhone?: string;
  submitterEmail?: string;
  organizationName?: string;
  isPhoneVerified: boolean;
  isAnonymous: boolean;
  consentCommunitySharing: boolean;
  
  // Lifecycle & Status
  status: ChallengeStatus;
  aiConfidenceScore?: number;
  aiThematicTags?: string[];
  isDuplicate?: boolean;
  
  // Institutional assignments
  assignedHeiName?: string;
  assignedFacultyLead?: string;
  assignedStudentTeamName?: string;
  assignedIndustryName?: string;
  
  // Engagement
  endorsementsCount: number;
  commentsCount: number;
  viewsCount: number;
  
  // Media & Attachments
  attachments: Attachment[];
  timeline: TimelineEvent[];
  
  // Resolution feedback
  resolutionSummary?: string;
  resolvedAt?: string;
  citizenSatisfactionRating?: number;
  citizenFeedbackText?: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface ChallengeSubmissionInput {
  title: string;
  description: string;
  domainId: string;
  severity: ChallengeSeverity;
  estimatedAffectedPopulation: number;
  impactScope: 'village' | 'panchayat' | 'block' | 'district';
  
  district: string;
  block?: string;
  panchayat?: string;
  villageOrWard?: string;
  landmarkAddress: string;
  latitude: number;
  longitude: number;
  
  submitterRole: SubmitterRole;
  submitterName: string;
  submitterPhone: string;
  submitterEmail?: string;
  organizationName?: string;
  isAnonymous: boolean;
  consentCommunitySharing: boolean;
  
  attachments: Attachment[];
}

export interface FilterOptions {
  search?: string;
  district?: string;
  domainId?: string;
  status?: ChallengeStatus | 'all';
  severity?: ChallengeSeverity | 'all';
  submitterRole?: SubmitterRole | 'all';
  sortBy?: 'newest' | 'most_endorsed' | 'severity' | 'affected_population';
}

// Inter-Module Event Payload (For Module 2: AI Problem Management and Module 7: Notification System)
export interface ChallengeIntegrationEvent {
  eventType: 'CHALLENGE_SUBMITTED' | 'CHALLENGE_ENDORSED' | 'CLARIFICATION_REQUESTED' | 'STATUS_UPDATED';
  timestamp: string;
  payload: {
    challengeId: string;
    trackingId: string;
    title: string;
    description: string;
    district: string;
    coordinates: { lat: number; lng: number };
    domainId: string;
    attachmentsCount: number;
    hasVoiceNote: boolean;
    submitterPhone?: string;
  };
}
