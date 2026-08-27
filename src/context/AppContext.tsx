'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  UserProfile,
  UserRole,
  Project,
  TechnicalProposal,
  IndustryPartner,
  StudentTeam,
  FacultyMentor,
  Notification,
  ProjectStage,
  BaselineStatus,
  MilestoneStatus,
  ReviewStatus,
  FundingStatus,
  PilotStatus,
  RiskLevel,
  RiskStatus,
  PatentStatus,
  TechTransferStatus,
  DeliverableStatus,
  DocumentCategory,
  Milestone,
  JointMilestone,
  FundingStage,
  Deliverable,
  PilotProject,
  IPRecord,
  ProjectDocument,
  Risk,
  ProjectHealth,
} from '@/types';
import {
  MOCK_USERS,
  MOCK_APPROVED_PROPOSALS,
  MOCK_INDUSTRY_PARTNERS,
  MOCK_STUDENT_TEAMS,
  MOCK_FACULTY,
  INITIAL_PROJECTS,
  INITIAL_NOTIFICATIONS,
} from '@/data/mockData';

interface AppContextType {
  // Authentication & RBAC
  currentUser: UserProfile;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  switchUser: (userId: string) => void;
  allUsers: UserProfile[];

  // Core Data
  projects: Project[];
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
  activeProject: Project | undefined;
  proposals: TechnicalProposal[];
  partners: IndustryPartner[];
  teams: StudentTeam[];
  faculty: FacultyMentor[];
  notifications: Notification[];

  // Key Actions & Workflows
  createProjectFromProposal: (proposalId: string, options?: { industryPartnerId?: string }) => Project | null;
  updateBaselineStatus: (projectId: string, status: BaselineStatus, confirmedBy?: string) => void;
  updateProjectStage: (projectId: string, stage: ProjectStage) => void;
  linkIndustryPartner: (projectId: string, partnerId: string) => void;
  addMilestone: (projectId: string, milestone: Omit<Milestone, 'id' | 'projectId'>) => void;
  updateMilestone: (projectId: string, milestoneId: string, updates: Partial<Milestone>) => void;
  submitMilestone: (projectId: string, milestoneId: string, notes: string, docUrl?: string) => void;
  reviewMilestone: (
    projectId: string,
    milestoneId: string,
    reviewerRole: 'faculty' | 'industry' | 'admin',
    reviewerName: string,
    status: ReviewStatus,
    feedback: string
  ) => void;
  createJointMilestone: (projectId: string, jointMilestone: Omit<JointMilestone, 'id' | 'projectId'>) => void;
  updateFundingStage: (projectId: string, stageId: string, status: FundingStatus, approvedBy?: string) => void;
  updatePilotProject: (projectId: string, pilotData: Partial<PilotProject>) => void;
  updateIPRecord: (projectId: string, ipData: Partial<IPRecord>) => void;
  addDeliverable: (projectId: string, deliverable: Omit<Deliverable, 'id' | 'projectId'>) => void;
  updateDeliverable: (projectId: string, deliverableId: string, updates: Partial<Deliverable>) => void;
  addDocument: (projectId: string, doc: Omit<ProjectDocument, 'id' | 'projectId'>) => void;
  addRisk: (projectId: string, risk: Omit<Risk, 'id' | 'projectId'>) => void;
  updateRisk: (projectId: string, riskId: string, updates: Partial<Risk>) => void;
  addNotification: (notif: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  resetToDemoData: () => void;
  simulateRealtimeEvent: (eventType: 'milestone_submitted' | 'industry_feedback' | 'funding_released' | 'pilot_completed') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_PROJECTS = 'plms_state_projects_v2';
const STORAGE_KEY_NOTIFS = 'plms_state_notifs_v2';
const STORAGE_KEY_PROPOSALS = 'plms_state_proposals_v2';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile>(MOCK_USERS[0]); // Default Admin
  const [currentRole, setCurrentRoleState] = useState<UserRole>('admin');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>(INITIAL_PROJECTS[0].id);
  const [proposals, setProposals] = useState<TechnicalProposal[]>(MOCK_APPROVED_PROPOSALS);
  const [partners] = useState<IndustryPartner[]>(MOCK_INDUSTRY_PARTNERS);
  const [teams] = useState<StudentTeam[]>(MOCK_STUDENT_TEAMS);
  const [faculty] = useState<FacultyMentor[]>(MOCK_FACULTY);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  // Load local storage if present
  useEffect(() => {
    try {
      const savedProjects = localStorage.getItem(STORAGE_KEY_PROJECTS);
      const savedNotifs = localStorage.getItem(STORAGE_KEY_NOTIFS);
      const savedProposals = localStorage.getItem(STORAGE_KEY_PROPOSALS);
      if (savedProjects) setProjects(JSON.parse(savedProjects));
      if (savedNotifs) setNotifications(JSON.parse(savedNotifs));
      if (savedProposals) setProposals(JSON.parse(savedProposals));
    } catch {
      // fallback to mock
    }
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
      localStorage.setItem(STORAGE_KEY_NOTIFS, JSON.stringify(notifications));
      localStorage.setItem(STORAGE_KEY_PROPOSALS, JSON.stringify(proposals));
    } catch {
      // ignore
    }
  }, [projects, notifications, proposals]);

  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleState(role);
    const userForRole = MOCK_USERS.find((u) => u.role === role) || MOCK_USERS[0];
    setCurrentUser(userForRole);
  };

  const switchUser = (userId: string) => {
    const user = MOCK_USERS.find((u) => u.id === userId);
    if (user) {
      setCurrentUser(user);
      setCurrentRoleState(user.role);
    }
  };

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  // Helper to recompute project health
  const recalculateHealth = (project: Project): ProjectHealth => {
    if (project.currentStage === 'completed' || project.progressPercentage >= 100) {
      return 'completed';
    }
    const hasDelayedMilestone = project.milestones.some((m) => m.status === 'delayed');
    const hasCriticalRisk = project.risks.some(
      (r) => (r.riskLevel === 'critical' || r.riskLevel === 'high') && r.status !== 'closed' && r.status !== 'mitigated'
    );

    if (hasDelayedMilestone) return 'delayed';
    if (hasCriticalRisk) return 'at_risk';
    return 'on_track';
  };

  const logActivity = (projectId: string, action: string, details?: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const newAct = {
          id: `act-${Date.now()}`,
          projectId,
          actorName: currentUser.name,
          actorRole: currentUser.title,
          action,
          timestamp: new Date().toISOString(),
          details,
        };
        return {
          ...proj,
          activities: [newAct, ...proj.activities],
        };
      })
    );
  };

  const addNotification = (notif: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: Notification = {
      ...notif,
      id: `notif-${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // 1. Core Workflow: Create Project from Approved Proposal
  const createProjectFromProposal = (
    proposalId: string,
    options?: { industryPartnerId?: string }
  ): Project | null => {
    const proposal = proposals.find((p) => p.id === proposalId);
    if (!proposal) return null;

    const newProjectNumber = `PLMS-2026-${String(projects.length + 1).padStart(3, '0')}`;
    const newProjectId = `proj-${Date.now()}`;

    const industryPartner = options?.industryPartnerId
      ? partners.find((p) => p.id === options.industryPartnerId)
      : undefined;

    const startDate = new Date().toISOString().split('T')[0];
    const completionDate = new Date(Date.now() + proposal.durationMonths * 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0];

    // Standard 5 Milestones
    const standardMilestones: Milestone[] = [
      {
        id: `ms-${newProjectId}-1`,
        projectId: newProjectId,
        milestoneNumber: 1,
        name: 'Requirement Analysis & Architectural Design',
        description: 'System specifications, simulation benchmarks, and baseline signoff.',
        startDate: startDate,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        responsiblePerson: proposal.studentTeamName,
        responsibleRole: 'Student Team',
        deliverablesSummary: ['System Architecture Specification v1.0', 'Literature & Prior Art Report'],
        percentageWeight: 10,
        status: 'in_progress',
        facultyReview: { status: 'pending' },
        industryReview: { status: 'pending' },
      },
      {
        id: `ms-${newProjectId}-2`,
        projectId: newProjectId,
        milestoneNumber: 2,
        name: 'Prototype Development & Core Implementation',
        description: 'Core functional prototype engineering, hardware assembly, and initial firmware testing.',
        startDate: new Date(Date.now() + 31 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        responsiblePerson: proposal.studentTeamName,
        responsibleRole: 'Student Team',
        deliverablesSummary: ['Working Core Prototype v1.0', 'Benchmarking Latency Logs'],
        percentageWeight: 30,
        status: 'not_started',
        facultyReview: { status: 'pending' },
        industryReview: { status: 'pending' },
      },
      {
        id: `ms-${newProjectId}-3`,
        projectId: newProjectId,
        milestoneNumber: 3,
        name: 'Laboratory Testing & Internal Integration',
        description: 'Subsystem integration, stress testing in laboratory environment, and failure mode analysis.',
        startDate: new Date(Date.now() + 76 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        responsiblePerson: proposal.studentTeamName,
        responsibleRole: 'Student Team',
        deliverablesSummary: ['Lab Test & Verification Report', 'Integration Test Suite Code'],
        percentageWeight: 20,
        status: 'not_started',
        facultyReview: { status: 'pending' },
        industryReview: { status: 'pending' },
      },
      {
        id: `ms-${newProjectId}-4`,
        projectId: newProjectId,
        milestoneNumber: 4,
        name: 'Industry Pilot & Environmental Validation',
        description: 'Field testing at partner site under actual operating environmental conditions.',
        startDate: new Date(Date.now() + 121 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 155 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        responsiblePerson: proposal.studentTeamName,
        responsibleRole: 'Student Team Lead',
        deliverablesSummary: ['Live Field Trial Logs', 'Industry Feedback Dossier'],
        percentageWeight: 25,
        status: 'not_started',
        isJointMilestone: !!industryPartner,
        facultyReview: { status: 'pending' },
        industryReview: { status: 'pending' },
      },
      {
        id: `ms-${newProjectId}-5`,
        projectId: newProjectId,
        milestoneNumber: 5,
        name: 'Final Project Validation & Technology Transfer',
        description: 'Final project review, joint patent docket preparation, and commercialization handover.',
        startDate: new Date(Date.now() + 156 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        dueDate: completionDate,
        responsiblePerson: proposal.facultyMentorName,
        responsibleRole: 'Faculty Mentor',
        deliverablesSummary: ['Final Comprehensive Project Thesis', 'IP / Patent Application File'],
        percentageWeight: 15,
        status: 'not_started',
        facultyReview: { status: 'pending' },
        industryReview: { status: 'pending' },
      },
    ];

    // Standard 4 Funding Tranches
    const totalBudget = proposal.estimatedBudget;
    const standardFundingStages: FundingStage[] = [
      {
        id: `fund-${newProjectId}-1`,
        projectId: newProjectId,
        stageNumber: 1,
        stageName: 'Initial Baseline Confirmation (30%)',
        percentage: 30,
        amount: Math.round(totalBudget * 0.3),
        releaseCondition: 'Establishment and confirmation of Project Baseline by Faculty Mentor and Admin',
        status: 'pending',
      },
      {
        id: `fund-${newProjectId}-2`,
        projectId: newProjectId,
        stageNumber: 2,
        stageName: 'Prototype Completion & Sign-off (30%)',
        percentage: 30,
        amount: Math.round(totalBudget * 0.3),
        releaseCondition: 'Fabrication and laboratory sign-off of Milestone 2 prototype',
        status: 'pending',
      },
      {
        id: `fund-${newProjectId}-3`,
        projectId: newProjectId,
        stageNumber: 3,
        stageName: 'Pilot Completion & Validation (25%)',
        percentage: 25,
        amount: Math.round(totalBudget * 0.25),
        releaseCondition: 'Successful completion of Industry Pilot trial with signed partner feedback',
        status: 'pending',
      },
      {
        id: `fund-${newProjectId}-4`,
        projectId: newProjectId,
        stageNumber: 4,
        stageName: 'Final Validation & Documentation (15%)',
        percentage: 15,
        amount: Math.round(totalBudget * 0.15),
        releaseCondition: 'Archival of final deliverables, IP documentation, and project closure',
        status: 'pending',
      },
    ];

    // Deliverables from Proposal
    const deliverables: Deliverable[] = proposal.expectedDeliverables.map((delName, idx) => ({
      id: `del-${newProjectId}-${idx + 1}`,
      projectId: newProjectId,
      name: delName,
      description: `Deliverable committed under Technical Proposal ${proposal.proposalNumber}`,
      assignedTeam: proposal.studentTeamName,
      dueDate: new Date(Date.now() + (idx + 1) * 35 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'pending',
      completionPercentage: 0,
      facultyApproval: 'pending',
      industryApproval: 'pending',
    }));

    const newProject: Project = {
      id: newProjectId,
      projectNumber: newProjectNumber,
      title: proposal.title,
      sourceProposalId: proposal.id,
      sourceProposalNumber: proposal.proposalNumber,
      university: proposal.university,
      department: proposal.department,
      studentTeamId: proposal.studentTeamId,
      studentTeamName: proposal.studentTeamName,
      facultyMentorId: proposal.facultyMentorId,
      facultyMentorName: proposal.facultyMentorName,
      facultyMentorEmail: proposal.facultyMentorEmail,
      industryPartnerId: industryPartner?.id,
      industryPartnerName: industryPartner?.name,
      isIndustryLinked: !!industryPartner,
      problemStatement: proposal.problemStatement,
      objectives: [...proposal.objectives],
      scope: proposal.scope,
      expectedDeliverables: [...proposal.expectedDeliverables],
      startDate,
      expectedCompletionDate: completionDate,
      totalBudget: proposal.estimatedBudget,
      releasedBudget: 0,
      progressPercentage: 5,
      currentStage: 'project_baseline',
      health: 'on_track',
      baseline: {
        id: `base-${newProjectId}`,
        projectId: newProjectId,
        projectNumber: newProjectNumber,
        projectTitle: proposal.title,
        university: proposal.university,
        department: proposal.department,
        studentTeamName: proposal.studentTeamName,
        facultyMentorName: proposal.facultyMentorName,
        industryPartnerName: industryPartner?.name,
        problemStatement: proposal.problemStatement,
        objectives: [...proposal.objectives],
        scope: proposal.scope,
        deliverables: [...proposal.expectedDeliverables],
        startDate,
        endDate: completionDate,
        budget: proposal.estimatedBudget,
        successCriteria: [
          'Full functional execution of committed technical objectives',
          'Passes all laboratory and field verification metrics',
          'Faculty and Industry dual review approval on all milestone gates',
        ],
        status: 'draft',
      },
      milestones: standardMilestones,
      jointMilestones: industryPartner
        ? [
            {
              id: `jm-${newProjectId}-1`,
              projectId: newProjectId,
              milestoneId: standardMilestones[3].id,
              title: `Industry Pilot Validation with ${industryPartner.name}`,
              universityResponsibility: 'Deploy prototype hardware on test site and log all sensor telemetry.',
              industryResponsibility: industryPartner.pilotRequirements,
              deliverable: 'Joint Field Pilot Validation Dossier',
              dueDate: standardMilestones[3].dueDate,
              fundingStageName: 'Pilot Completion (25%)',
              industryApprovalRequired: true,
              facultyApprovalRequired: true,
              status: 'not_started',
            },
          ]
        : [],
      fundingStages: standardFundingStages,
      deliverables,
      pilot: industryPartner
        ? {
            id: `pilot-${newProjectId}`,
            projectId: newProjectId,
            pilotNumber: `PILOT-${newProjectNumber}`,
            industryPartnerName: industryPartner.name,
            industryMentorName: industryPartner.technicalMentor.name,
            pilotObjective: `Validate prototype performance against ${industryPartner.name} technical specifications.`,
            startDate: standardMilestones[3].startDate,
            endDate: standardMilestones[3].dueDate,
            location: 'Designated Industry Partner Site, Bengaluru',
            latitude: 12.9716,
            longitude: 77.5946,
            testParameters: industryPartner.requirements,
            expectedResults: '100% compliance with industry operational tolerances.',
            validationStatus: 'planned',
          }
        : undefined,
      ipRecord: {
        id: `ip-${newProjectId}`,
        projectId: newProjectId,
        ipType: 'Patent',
        title: `A Novel System and Method for ${proposal.title}`,
        contributors: [proposal.facultyMentorName, proposal.studentTeamName],
        universityOwnershipPercentage: 60,
        industryOwnershipPercentage: industryPartner ? 40 : 0,
        studentOwnershipPercentage: 0,
        patentStatus: 'not_started',
        confidentialityStatus: 'Standard NDA',
        technologyTransferStatus: 'not_started',
        supportingDocuments: [],
      },
      documents: [
        {
          id: `doc-${newProjectId}-prop`,
          projectId: newProjectId,
          fileName: `Approved_Proposal_${proposal.proposalNumber}.pdf`,
          version: 'v1.0',
          uploadedBy: 'University Collaboration Module',
          uploadedByRole: 'System Integration',
          uploadDate: new Date().toISOString(),
          category: 'technical_proposal',
          fileSizeBytes: 2400000,
          fileType: 'application/pdf',
          downloadUrl: proposal.proposalDocUrl || '/storage/docs/proposal.pdf',
          status: 'active',
        },
      ],
      risks: [
        {
          id: `risk-${newProjectId}-1`,
          projectId: newProjectId,
          riskName: 'Component procurement lead time delay',
          description: 'Specialized hardware components could face standard shipping delays.',
          probability: 'low',
          impact: 'medium',
          riskLevel: 'low',
          mitigation: 'Place component orders immediately upon Baseline confirmation.',
          owner: proposal.studentTeamName,
          status: 'identified',
          identifiedDate: startDate,
        },
      ],
      activities: [
        {
          id: `act-${newProjectId}-1`,
          projectId: newProjectId,
          actorName: currentUser.name,
          actorRole: currentUser.title,
          action: 'Created Project from Approved Proposal',
          timestamp: new Date().toISOString(),
          details: `Imported technical parameters from Proposal ${proposal.proposalNumber}. Baseline set to DRAFT.`,
        },
      ],
    };

    // Mark proposal as created
    setProposals((prev) =>
      prev.map((p) => (p.id === proposalId ? { ...p, isProjectCreated: true } : p))
    );

    setProjects((prev) => [newProject, ...prev]);
    setActiveProjectId(newProjectId);

    addNotification({
      projectId: newProjectId,
      projectTitle: newProject.title,
      title: 'Project Baseline Created (Draft)',
      message: `Project ${newProjectNumber} was successfully created from approved proposal ${proposal.proposalNumber}.`,
      type: 'system',
      actionUrl: `/projects/${newProjectId}?tab=baseline`,
    });

    return newProject;
  };

  // 2. Baseline Confirmation & Locking
  const updateBaselineStatus = (projectId: string, status: BaselineStatus, confirmedBy?: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;

        const hash =
          status === 'locked'
            ? `SHA256-${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16))
                .join('')
                .toUpperCase()}`
            : proj.baseline.integrityHash;

        const updatedBaseline = {
          ...proj.baseline,
          status,
          confirmedBy:
            status === 'confirmed' || status === 'locked'
              ? confirmedBy || `${currentUser.name} (${currentUser.title})`
              : proj.baseline.confirmedBy,
          confirmedAt:
            status === 'confirmed' || status === 'locked'
              ? proj.baseline.confirmedAt || new Date().toISOString()
              : undefined,
          lockedBy: status === 'locked' ? `${currentUser.name} (${currentUser.title})` : proj.baseline.lockedBy,
          lockedAt: status === 'locked' ? new Date().toISOString() : proj.baseline.lockedAt,
          integrityHash: hash,
        };

        const nextStage: ProjectStage =
          status === 'locked' && proj.currentStage === 'project_baseline'
            ? 'planning'
            : proj.currentStage;

        return {
          ...proj,
          baseline: updatedBaseline,
          currentStage: nextStage,
        };
      })
    );

    if (status === 'locked') {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
    }

    logActivity(
      projectId,
      `Project Baseline set to ${status.toUpperCase()}`,
      `Baseline status updated by ${currentUser.name}.`
    );

    addNotification({
      projectId,
      projectTitle: activeProject?.title,
      title: `Project Baseline ${status.toUpperCase()}`,
      message: `Project baseline is now ${status}. Project lifecycle stage advanced to PLANNING.`,
      type: 'system',
      actionUrl: `/projects/${projectId}?tab=baseline`,
    });
  };

  // 3. Stage update
  const updateProjectStage = (projectId: string, stage: ProjectStage) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const updated = { ...proj, currentStage: stage };
        if (stage === 'completed') {
          updated.progressPercentage = 100;
          updated.health = 'completed';
          try {
            confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
          } catch {
            // ignore
          }
        }
        return {
          ...updated,
          health: recalculateHealth(updated),
        };
      })
    );

    logActivity(projectId, `Advanced Project Stage to ${stage.replace(/_/g, ' ').toUpperCase()}`);

    addNotification({
      projectId,
      projectTitle: activeProject?.title,
      title: `Project Stage Advanced`,
      message: `Project transitioned to ${stage.replace(/_/g, ' ').toUpperCase()}.`,
      type: 'system',
      actionUrl: `/projects/${projectId}`,
    });
  };

  // 4. Link Industry Partner
  const linkIndustryPartner = (projectId: string, partnerId: string) => {
    const partner = partners.find((p) => p.id === partnerId);
    if (!partner) return;

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;

        const updatedJointMs: JointMilestone[] = [
          ...proj.jointMilestones,
          {
            id: `jm-${projectId}-${Date.now()}`,
            projectId,
            milestoneId: proj.milestones[3]?.id || proj.milestones[0]?.id || 'ms-1',
            title: `Joint Pilot Validation with ${partner.name}`,
            universityResponsibility: 'Execute prototype deployment and log field verification data.',
            industryResponsibility: partner.pilotRequirements || 'Provide technical feedback and testing infrastructure.',
            deliverable: 'Joint Validation Dossier',
            dueDate: proj.milestones[3]?.dueDate || proj.expectedCompletionDate,
            fundingStageName: 'Pilot Completion (25%)',
            industryApprovalRequired: true,
            facultyApprovalRequired: true,
            status: 'not_started',
          },
        ];

        const updatedPilot: PilotProject = proj.pilot || {
          id: `pilot-${projectId}`,
          projectId,
          pilotNumber: `PILOT-${proj.projectNumber}`,
          industryPartnerName: partner.name,
          industryMentorName: partner.technicalMentor.name,
          pilotObjective: partner.pilotRequirements || 'Industry pilot testing.',
          startDate: proj.milestones[3]?.startDate || proj.startDate,
          endDate: proj.milestones[3]?.dueDate || proj.expectedCompletionDate,
          location: 'Industry Designated Research Facility, Bengaluru',
          latitude: 12.9716,
          longitude: 77.5946,
          testParameters: partner.requirements,
          expectedResults: 'Zero failure under continuous operating stress.',
          validationStatus: 'planned',
        };

        const updatedIp: IPRecord = proj.ipRecord
          ? {
              ...proj.ipRecord,
              industryOwnershipPercentage: 40,
              universityOwnershipPercentage: 60,
            }
          : {
              id: `ip-${projectId}`,
              projectId,
              ipType: 'Patent',
              title: `A Novel System for ${proj.title}`,
              contributors: [proj.facultyMentorName, proj.studentTeamName, partner.technicalMentor.name],
              universityOwnershipPercentage: 60,
              industryOwnershipPercentage: 40,
              patentStatus: 'not_started',
              confidentialityStatus: 'Standard NDA',
              technologyTransferStatus: 'not_started',
              supportingDocuments: [],
            };

        return {
          ...proj,
          industryPartnerId: partner.id,
          industryPartnerName: partner.name,
          isIndustryLinked: true,
          jointMilestones: updatedJointMs,
          pilot: updatedPilot,
          ipRecord: updatedIp,
          baseline: {
            ...proj.baseline,
            industryPartnerName: partner.name,
          },
        };
      })
    );

    logActivity(projectId, `Linked Industry Partner: ${partner.name}`, `Assigned mentor ${partner.technicalMentor.name}`);

    addNotification({
      projectId,
      projectTitle: activeProject?.title,
      title: 'Industry Partner Linked',
      message: `${partner.name} has been linked with joint milestones and mentorship assigned.`,
      type: 'review',
      actionUrl: `/projects/${projectId}?tab=industry`,
    });
  };

  // 5. Milestones CRUD & Workflow
  const addMilestone = (projectId: string, milestone: Omit<Milestone, 'id' | 'projectId'>) => {
    const newMs: Milestone = {
      ...milestone,
      id: `ms-${projectId}-${Date.now()}`,
      projectId,
    };
    setProjects((prev) =>
      prev.map((proj) => (proj.id === projectId ? { ...proj, milestones: [...proj.milestones, newMs] } : proj))
    );
    logActivity(projectId, `Added Milestone: ${milestone.name}`);
  };

  const updateMilestone = (projectId: string, milestoneId: string, updates: Partial<Milestone>) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const updatedMilestones = proj.milestones.map((m) => (m.id === milestoneId ? { ...m, ...updates } : m));
        const updatedProj = { ...proj, milestones: updatedMilestones };
        return {
          ...updatedProj,
          health: recalculateHealth(updatedProj),
        };
      })
    );
  };

  const submitMilestone = (projectId: string, milestoneId: string, notes: string, docUrl?: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const updatedMilestones = proj.milestones.map((m) => {
          if (m.id !== milestoneId) return m;
          return {
            ...m,
            status: 'submitted' as MilestoneStatus,
            submissionDate: new Date().toISOString().split('T')[0],
            submissionNotes: notes,
            submissionDocUrl: docUrl || '/storage/docs/milestone_submission.pdf',
            facultyReview: { status: 'pending' as ReviewStatus },
            industryReview: { status: 'pending' as ReviewStatus },
          };
        });

        return {
          ...proj,
          milestones: updatedMilestones,
        };
      })
    );

    logActivity(projectId, `Submitted Milestone for Review`, notes);

    addNotification({
      projectId,
      projectTitle: activeProject?.title,
      title: 'Milestone Submitted for Review',
      message: `Milestone deliverables submitted by student team. Awaiting Faculty and Industry reviews.`,
      type: 'milestone',
      actionUrl: `/projects/${projectId}?tab=milestones`,
    });
  };

  const reviewMilestone = (
    projectId: string,
    milestoneId: string,
    reviewerRole: 'faculty' | 'industry' | 'admin',
    reviewerName: string,
    status: ReviewStatus,
    feedback: string
  ) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;

        const updatedMilestones = proj.milestones.map((m) => {
          if (m.id !== milestoneId) return m;

          const updatedFacultyReview =
            reviewerRole === 'faculty'
              ? { status, reviewerName, feedback, reviewedAt: new Date().toISOString() }
              : m.facultyReview;

          const updatedIndustryReview =
            reviewerRole === 'industry'
              ? { status, reviewerName, feedback, reviewedAt: new Date().toISOString() }
              : m.industryReview;

          const updatedAdminReview =
            reviewerRole === 'admin'
              ? { status, reviewerName, feedback, reviewedAt: new Date().toISOString() }
              : m.adminReview;

          // Determine overall milestone status
          let newMilestoneStatus: MilestoneStatus = m.status;
          if (status === 'rejected' || status === 'changes_requested') {
            newMilestoneStatus = 'rejected';
          } else if (
            (updatedFacultyReview.status === 'approved' && (!proj.isIndustryLinked || updatedIndustryReview.status === 'approved')) ||
            updatedAdminReview?.status === 'approved'
          ) {
            newMilestoneStatus = 'approved';
          } else {
            newMilestoneStatus = 'under_review';
          }

          return {
            ...m,
            facultyReview: updatedFacultyReview,
            industryReview: updatedIndustryReview,
            adminReview: updatedAdminReview,
            status: newMilestoneStatus,
          };
        });

        // Compute overall progress
        const approvedWeight = updatedMilestones
          .filter((m) => m.status === 'approved')
          .reduce((sum, m) => sum + m.percentageWeight, 0);

        const updatedProj = {
          ...proj,
          milestones: updatedMilestones,
          progressPercentage: Math.max(proj.progressPercentage, approvedWeight),
        };

        return {
          ...updatedProj,
          health: recalculateHealth(updatedProj),
        };
      })
    );

    logActivity(
      projectId,
      `${reviewerRole.toUpperCase()} Review: ${status.toUpperCase()}`,
      feedback
    );

    addNotification({
      projectId,
      projectTitle: activeProject?.title,
      title: `${reviewerRole.toUpperCase()} Review: ${status.toUpperCase()}`,
      message: `${reviewerName} provided feedback on milestone: "${feedback}"`,
      type: 'review',
      actionUrl: `/projects/${projectId}?tab=milestones`,
    });
  };

  const createJointMilestone = (
    projectId: string,
    jointMilestone: Omit<JointMilestone, 'id' | 'projectId'>
  ) => {
    const newJm: JointMilestone = {
      ...jointMilestone,
      id: `jm-${projectId}-${Date.now()}`,
      projectId,
    };
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === projectId ? { ...proj, jointMilestones: [...proj.jointMilestones, newJm] } : proj
      )
    );
    logActivity(projectId, `Created Joint Milestone: ${jointMilestone.title}`);
  };

  // 6. Funding Stages
  const updateFundingStage = (
    projectId: string,
    stageId: string,
    status: FundingStatus,
    approvedBy?: string
  ) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;

        const updatedFundingStages = proj.fundingStages.map((stage) => {
          if (stage.id !== stageId) return stage;
          return {
            ...stage,
            status,
            approvedBy:
              status === 'approved' || status === 'released'
                ? approvedBy || `${currentUser.name} (${currentUser.title})`
                : stage.approvedBy,
            approvedAt:
              status === 'approved' || status === 'released'
                ? stage.approvedAt || new Date().toISOString()
                : stage.approvedAt,
            releasedAt: status === 'released' ? new Date().toISOString() : stage.releasedAt,
            disbursementReference:
              status === 'released' ? `TRX-FUND-${Date.now().toString().slice(-6)}` : stage.disbursementReference,
          };
        });

        // Compute total released budget
        const totalReleased = updatedFundingStages
          .filter((s) => s.status === 'released')
          .reduce((sum, s) => sum + s.amount, 0);

        return {
          ...proj,
          fundingStages: updatedFundingStages,
          releasedBudget: totalReleased,
        };
      })
    );

    logActivity(
      projectId,
      `Funding Stage marked as ${status.toUpperCase()}`,
      `Action taken by ${currentUser.name}`
    );

    addNotification({
      projectId,
      projectTitle: activeProject?.title,
      title: `Funding Stage ${status.toUpperCase()}`,
      message: `Funding disbursement stage updated to ${status}.`,
      type: 'funding',
      actionUrl: `/projects/${projectId}?tab=funding`,
    });
  };

  // 7. Pilot Project
  const updatePilotProject = (projectId: string, pilotData: Partial<PilotProject>) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId || !proj.pilot) return proj;
        return {
          ...proj,
          pilot: {
            ...proj.pilot,
            ...pilotData,
          },
        };
      })
    );

    logActivity(projectId, `Updated Industry Pilot parameters / results`);

    if (pilotData.validationStatus === 'validated') {
      addNotification({
        projectId,
        projectTitle: activeProject?.title,
        title: 'Industry Pilot Validated',
        message: 'Industry partner completed and validated the field trial successfully!',
        type: 'pilot',
        actionUrl: `/projects/${projectId}?tab=pilot`,
      });
    }
  };

  // 8. IP Record
  const updateIPRecord = (projectId: string, ipData: Partial<IPRecord>) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId || !proj.ipRecord) return proj;
        return {
          ...proj,
          ipRecord: {
            ...proj.ipRecord,
            ...ipData,
          },
        };
      })
    );
    logActivity(projectId, `Updated IP / Technology Transfer Registry`);
  };

  // 9. Deliverables
  const addDeliverable = (projectId: string, deliverable: Omit<Deliverable, 'id' | 'projectId'>) => {
    const newDel: Deliverable = {
      ...deliverable,
      id: `del-${projectId}-${Date.now()}`,
      projectId,
    };
    setProjects((prev) =>
      prev.map((proj) => (proj.id === projectId ? { ...proj, deliverables: [...proj.deliverables, newDel] } : proj))
    );
    logActivity(projectId, `Added Deliverable: ${deliverable.name}`);
  };

  const updateDeliverable = (projectId: string, deliverableId: string, updates: Partial<Deliverable>) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const updatedDeliverables = proj.deliverables.map((d) => (d.id === deliverableId ? { ...d, ...updates } : d));
        return {
          ...proj,
          deliverables: updatedDeliverables,
        };
      })
    );
  };

  // 10. Documents
  const addDocument = (projectId: string, doc: Omit<ProjectDocument, 'id' | 'projectId'>) => {
    const newDoc: ProjectDocument = {
      ...doc,
      id: `doc-${projectId}-${Date.now()}`,
      projectId,
    };
    setProjects((prev) =>
      prev.map((proj) => (proj.id === projectId ? { ...proj, documents: [newDoc, ...proj.documents] } : proj))
    );
    logActivity(projectId, `Uploaded Document to Supabase Storage: ${doc.fileName}`);
  };

  // 11. Risks
  const addRisk = (projectId: string, risk: Omit<Risk, 'id' | 'projectId'>) => {
    const newRisk: Risk = {
      ...risk,
      id: `risk-${projectId}-${Date.now()}`,
      projectId,
    };
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const updatedProj = { ...proj, risks: [...proj.risks, newRisk] };
        return {
          ...updatedProj,
          health: recalculateHealth(updatedProj),
        };
      })
    );
    logActivity(projectId, `Logged Project Risk: ${risk.riskName} (${risk.riskLevel.toUpperCase()})`);
  };

  const updateRisk = (projectId: string, riskId: string, updates: Partial<Risk>) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const updatedRisks = proj.risks.map((r) => (r.id === riskId ? { ...r, ...updates } : r));
        const updatedProj = { ...proj, risks: updatedRisks };
        return {
          ...updatedProj,
          health: recalculateHealth(updatedProj),
        };
      })
    );
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const resetToDemoData = () => {
    localStorage.removeItem(STORAGE_KEY_PROJECTS);
    localStorage.removeItem(STORAGE_KEY_NOTIFS);
    localStorage.removeItem(STORAGE_KEY_PROPOSALS);
    setProjects(INITIAL_PROJECTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setProposals(MOCK_APPROVED_PROPOSALS);
    setActiveProjectId(INITIAL_PROJECTS[0].id);
    setCurrentRole('admin');
  };

  const simulateRealtimeEvent = (
    eventType: 'milestone_submitted' | 'industry_feedback' | 'funding_released' | 'pilot_completed'
  ) => {
    const proj = activeProject || projects[0];
    switch (eventType) {
      case 'milestone_submitted':
        addNotification({
          projectId: proj.id,
          projectTitle: proj.title,
          title: 'Realtime: Milestone 3 Submitted',
          message: `${proj.studentTeamName} just uploaded laboratory test results for Milestone 3 review.`,
          type: 'milestone',
          actionUrl: `/projects/${proj.id}?tab=milestones`,
        });
        break;
      case 'industry_feedback':
        addNotification({
          projectId: proj.id,
          projectTitle: proj.title,
          title: 'Realtime: Industry Feedback Received',
          message: `${proj.industryPartnerName || 'Industry Mentor'} added validation comments on prototype.`,
          type: 'review',
          actionUrl: `/projects/${proj.id}?tab=industry`,
        });
        break;
      case 'funding_released':
        addNotification({
          projectId: proj.id,
          projectTitle: proj.title,
          title: 'Realtime: ₹60,000 Disbursement Released',
          message: 'Direct escrow transfer authorized for completed prototype stage.',
          type: 'funding',
          actionUrl: `/projects/${proj.id}?tab=funding`,
        });
        break;
      case 'pilot_completed':
        addNotification({
          projectId: proj.id,
          projectTitle: proj.title,
          title: 'Realtime: Industry Pilot Validated',
          message: 'Live trial telemetry recorded 99.4% uptime. Proceeding to final sign-off.',
          type: 'pilot',
          actionUrl: `/projects/${proj.id}?tab=pilot`,
        });
        break;
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        setCurrentRole,
        switchUser,
        allUsers: MOCK_USERS,
        projects,
        activeProjectId,
        setActiveProjectId,
        activeProject,
        proposals,
        partners,
        teams,
        faculty,
        notifications,
        createProjectFromProposal,
        updateBaselineStatus,
        updateProjectStage,
        linkIndustryPartner,
        addMilestone,
        updateMilestone,
        submitMilestone,
        reviewMilestone,
        createJointMilestone,
        updateFundingStage,
        updatePilotProject,
        updateIPRecord,
        addDeliverable,
        updateDeliverable,
        addDocument,
        addRisk,
        updateRisk,
        addNotification,
        markNotificationAsRead,
        clearAllNotifications,
        resetToDemoData,
        simulateRealtimeEvent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
