'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  IndustryPartner, 
  IndustryUser, 
  Project, 
  PartnershipRequest, 
  Partnership, 
  CSRFundingRecord, 
  MentorshipOpportunity, 
  PilotProject, 
  TechTransferItem, 
  DocumentItem, 
  NotificationItem,
  PartnershipType,
  RequestStatus,
  Milestone
} from '@/types';
import { 
  SEED_INDUSTRY_PARTNERS, 
  CURRENT_INDUSTRY_USER, 
  SEED_PROJECTS, 
  SEED_PARTNERSHIP_REQUESTS, 
  SEED_PARTNERSHIPS, 
  SEED_CSR_RECORDS, 
  SEED_MENTORSHIPS, 
  SEED_PILOT_PROJECTS, 
  SEED_TECH_TRANSFER, 
  SEED_DOCUMENTS, 
  SEED_NOTIFICATIONS 
} from '@/data/seedData';
import { calculateProjectMatch } from '@/lib/matching';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description: string;
}

interface StateContextType {
  // Active Profiles
  activePartner: IndustryPartner;
  setActivePartner: (partner: IndustryPartner) => void;
  activeUser: IndustryUser;
  switchPartner: (partnerId: string) => void;

  // Entities
  projects: Project[];
  requests: PartnershipRequest[];
  partnerships: Partnership[];
  csrRecords: CSRFundingRecord[];
  mentorships: MentorshipOpportunity[];
  pilots: PilotProject[];
  techTransfers: TechTransferItem[];
  documents: DocumentItem[];
  notifications: NotificationItem[];
  unreadNotificationCount: number;

  // Actions
  submitPartnershipRequest: (req: Omit<PartnershipRequest, 'id' | 'submittedAt' | 'status'>) => string;
  simulateUniversityAcceptance: (requestId: string) => void;
  commitCSRFunding: (data: {
    projectId: string;
    amountInr: number;
    purpose: string;
    fundingStage: string;
    notes?: string;
  }) => void;
  offerMentorship: (data: {
    projectId: string;
    mentorName: string;
    designation: string;
    expertiseArea: string;
    hoursPerMonth: number;
    sessionTitle?: string;
  }) => void;
  submitTechTransferRequest: (data: {
    projectId: string;
    commercializationModel: string;
    intendedUseCase: string;
    commercializationPlan: string;
    deploymentScale: string;
    proposedRoyaltyPct?: number;
    initialOfferInr?: number;
  }) => void;
  updateMilestoneStatus: (partnershipId: string, milestoneId: string, status: Milestone['status']) => void;
  uploadDocument: (doc: Omit<DocumentItem, 'id' | 'uploadedAt'>) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  
  // Guided Demo Scenario
  demoStep: number;
  setDemoStep: (step: number) => void;
  resetDemoData: () => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'sih26043_industry_module_state_v1';

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePartner, setActivePartner] = useState<IndustryPartner>(SEED_INDUSTRY_PARTNERS[0]);
  const [activeUser, setActiveUser] = useState<IndustryUser>(CURRENT_INDUSTRY_USER);
  
  const [projects, setProjects] = useState<Project[]>(SEED_PROJECTS);
  const [requests, setRequests] = useState<PartnershipRequest[]>(SEED_PARTNERSHIP_REQUESTS);
  const [partnerships, setPartnerships] = useState<Partnership[]>(SEED_PARTNERSHIPS);
  const [csrRecords, setCsrRecords] = useState<CSRFundingRecord[]>(SEED_CSR_RECORDS);
  const [mentorships, setMentorships] = useState<MentorshipOpportunity[]>(SEED_MENTORSHIPS);
  const [pilots, setPilots] = useState<PilotProject[]>(SEED_PILOT_PROJECTS);
  const [techTransfers, setTechTransfers] = useState<TechTransferItem[]>(SEED_TECH_TRANSFER);
  const [documents, setDocuments] = useState<DocumentItem[]>(SEED_DOCUMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(SEED_NOTIFICATIONS);

  const [demoStep, setDemoStep] = useState<number>(1);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.partner) setActivePartner(parsed.partner);
        if (parsed.requests) setRequests(parsed.requests);
        if (parsed.partnerships) setPartnerships(parsed.partnerships);
        if (parsed.csrRecords) setCsrRecords(parsed.csrRecords);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.techTransfers) setTechTransfers(parsed.techTransfers);
        if (parsed.demoStep) setDemoStep(parsed.demoStep);
      }
    } catch (e) {
      console.warn('Could not load cached state:', e);
    }
  }, []);

  // Save to local storage on state change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({
        partner: activePartner,
        requests,
        partnerships,
        csrRecords,
        notifications,
        techTransfers,
        demoStep
      }));
    } catch (e) {
      console.warn('Could not persist state:', e);
    }
  }, [activePartner, requests, partnerships, csrRecords, notifications, techTransfers, demoStep]);

  // Recalculate match percentages whenever active partner changes
  useEffect(() => {
    setProjects(prev => prev.map(p => {
      const match = calculateProjectMatch(activePartner, p);
      return {
        ...p,
        matchPercentage: match.totalScore
      };
    }));
  }, [activePartner]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const switchPartner = (partnerId: string) => {
    const found = SEED_INDUSTRY_PARTNERS.find(p => p.id === partnerId);
    if (found) {
      setActivePartner(found);
      addToast({
        type: 'info',
        title: 'Organization Switched',
        description: `Now operating as ${found.organizationName}`
      });
    }
  };

  const submitPartnershipRequest = (reqData: Omit<PartnershipRequest, 'id' | 'submittedAt' | 'status'>): string => {
    const newId = 'req-' + Date.now();
    const newReq: PartnershipRequest = {
      ...reqData,
      id: newId,
      status: 'Pending',
      submittedAt: new Date().toISOString()
    };

    setRequests(prev => [newReq, ...prev]);

    // Add immediate feedback toast
    addToast({
      type: 'success',
      title: 'Partnership Request Submitted',
      description: 'Your request has been routed to the University Collaboration Module for review.'
    });

    // Add local notification
    const proj = projects.find(p => p.id === reqData.projectId);
    setNotifications(prev => [
      {
        id: 'notif-' + Date.now(),
        title: 'Request Submitted to University',
        message: `Partnership proposal for "${proj?.title || 'Project'}" is now Pending University Review.`,
        category: 'PARTNERSHIP_ACCEPTED',
        relatedEntityId: newId,
        isRead: false,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);

    return newId;
  };

  const simulateUniversityAcceptance = (requestId: string) => {
    const req = requests.find(r => r.id === requestId);
    if (!req) return;

    const proj = projects.find(p => p.id === req.projectId);
    if (!proj) return;

    // 1. Update Request status to Accepted
    setRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'Accepted' } : r));

    // 2. Create or Update active partnership
    const existingPart = partnerships.find(p => p.projectId === req.projectId && p.partnerId === req.partnerId);
    let newPartId = existingPart ? existingPart.id : 'part-' + Date.now();

    if (!existingPart) {
      const newPartnership: Partnership = {
        id: newPartId,
        requestId: req.id,
        projectId: req.projectId,
        partnerId: req.partnerId,
        project: proj,
        partner: activePartner,
        status: 'Active',
        partnershipTypes: req.partnershipTypes,
        totalFundingCommittedInr: req.fundingCommittedInr || 500000,
        totalFundingReleasedInr: Math.round((req.fundingCommittedInr || 500000) * 0.6),
        totalFundingUtilizedInr: Math.round((req.fundingCommittedInr || 500000) * 0.4),
        startDate: new Date().toISOString().split('T')[0],
        expectedEndDate: '2027-03-31',
        mouSignedDate: new Date().toISOString().split('T')[0],
        leadMentorName: activeUser.fullName,
        leadMentorDesignation: activeUser.designation,
        leadMentorExpertise: activeUser.expertiseTags.join(', '),
        currentMilestone: 'Milestone 1 — Prototype Hardware Review',
        currentLifecyclePhase: 'Active Collaborative Development',
        pilotStatus: req.partnershipTypes.includes('Pilot Testing') ? 'Preparation' : 'None',
        milestones: [
          {
            id: 'ms-' + Date.now() + '-1',
            partnershipId: newPartId,
            milestoneNumber: 1,
            title: 'Milestone 1 — Prototype Review & Spec Freeze',
            description: 'Joint technical review of sensor mesh hardware, telemetry protocols, and bill of materials.',
            targetDate: '2026-09-15',
            completedDate: new Date().toISOString().split('T')[0],
            fundingTrancheInr: Math.round((req.fundingCommittedInr || 500000) * 0.4),
            deliverables: ['Schematics Review Document', 'PCB Gerber V2.0', 'Firmware Repository Access'],
            status: 'Completed',
            verifiedByIndustry: true
          },
          {
            id: 'ms-' + Date.now() + '-2',
            partnershipId: newPartId,
            milestoneNumber: 2,
            title: 'Milestone 2 — Field Testing & Pilot Calibration',
            description: 'Deploying 10 solar sensor nodes at company pilot testing facility and evaluating data packet reliability.',
            targetDate: '2026-11-15',
            fundingTrancheInr: Math.round((req.fundingCommittedInr || 500000) * 0.4),
            deliverables: ['Field Calibration Log', 'RF Signal Coverage Map', 'Soil Moisture Telemetry Dataset'],
            status: 'In Progress',
            verifiedByIndustry: false
          },
          {
            id: 'ms-' + Date.now() + '-3',
            partnershipId: newPartId,
            milestoneNumber: 3,
            title: 'Milestone 3 — Pilot Deployment & Technology Transfer Prep',
            description: 'Scaling to 50-acre farm pilot, conducting farmer usability trials, and finalizing IP commercialization agreement.',
            targetDate: '2027-02-28',
            fundingTrancheInr: Math.round((req.fundingCommittedInr || 500000) * 0.2),
            deliverables: ['Final Comprehensive Validation Dossier', 'PLM Lifecycle Handover', 'Licensing Term Sheet'],
            status: 'Upcoming',
            verifiedByIndustry: false
          }
        ]
      };

      setPartnerships(prev => [newPartnership, ...prev]);

      // Create pilot entry if pilot was selected
      if (req.partnershipTypes.includes('Pilot Testing')) {
        setPilots(prev => [
          {
            id: 'pilot-' + Date.now(),
            partnershipId: newPartId,
            projectId: req.projectId,
            projectTitle: proj.title,
            universityName: proj.universityName,
            pilotTitle: `${activePartner.organizationName} 50-Acre Agricultural Testbed Pilot`,
            facilityLocation: req.pilotFacilityDetails || `${activePartner.headquartersCity} Innovation Facility`,
            equipmentProvided: req.equipmentResourcesOffered ? [req.equipmentResourcesOffered] : ['IoT Base Station', 'Sensor Testing Kit'],
            startDate: new Date().toISOString().split('T')[0],
            endDate: '2027-02-28',
            status: 'Preparation',
            resultsSummary: 'Pilot site setup initiated. Base station and edge nodes dispatched for field deployment.'
          },
          ...prev
        ]);
      }

      // Create CSR record if funding was selected
      if (req.fundingCommittedInr > 0) {
        setCsrRecords(prev => [
          {
            id: 'csr-' + Date.now(),
            partnershipId: newPartId,
            partnerId: activePartner.id,
            projectId: req.projectId,
            projectTitle: proj.title,
            universityName: proj.universityName,
            requestedInr: proj.fundingRequiredInr,
            committedInr: req.fundingCommittedInr,
            releasedInr: Math.round(req.fundingCommittedInr * 0.6),
            utilizedInr: Math.round(req.fundingCommittedInr * 0.4),
            remainingInr: Math.round(req.fundingCommittedInr * 0.4),
            purpose: req.supportSummary,
            fundingStage: 'Tranche 1 Released — Prototype & Pilot Prep',
            complianceCertId: `CSR-${activePartner.organizationName.substring(0, 4).toUpperCase()}-2026-${Math.floor(1000 + Math.random() * 9000)}`,
            disbursementDate: new Date().toISOString().split('T')[0],
            status: 'UTILIZED'
          },
          ...prev
        ]);
      }
    } else {
      setPartnerships(prev => prev.map(p => p.id === existingPart.id ? { ...p, status: 'Active' } : p));
    }

    // 3. Add High-Priority Live Notification
    setNotifications(prev => [
      {
        id: 'notif-' + Date.now(),
        title: '🎉 University Accepted Your Partnership!',
        message: `${proj.universityName} has accepted your partnership proposal for "${proj.title}". Collaborative workspace and milestones have been initialized.`,
        category: 'PARTNERSHIP_ACCEPTED',
        relatedEntityId: newPartId,
        isRead: false,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);

    // 4. Trigger celebration toast
    addToast({
      type: 'success',
      title: 'University Accepted Partnership!',
      description: `${proj.universityName} accepted your collaboration terms. The active partnership is now ready in the Collaboration Hub.`
    });
  };

  const commitCSRFunding = (data: {
    projectId: string;
    amountInr: number;
    purpose: string;
    fundingStage: string;
    notes?: string;
  }) => {
    const proj = projects.find(p => p.id === data.projectId);
    if (!proj) return;

    const newRecord: CSRFundingRecord = {
      id: 'csr-' + Date.now(),
      partnershipId: 'part-csr-' + Date.now(),
      partnerId: activePartner.id,
      projectId: data.projectId,
      projectTitle: proj.title,
      universityName: proj.universityName,
      requestedInr: proj.fundingRequiredInr,
      committedInr: data.amountInr,
      releasedInr: data.amountInr * 0.5,
      utilizedInr: data.amountInr * 0.25,
      remainingInr: data.amountInr * 0.5,
      purpose: data.purpose,
      fundingStage: data.fundingStage,
      complianceCertId: `CSR-${activePartner.organizationName.substring(0, 4).toUpperCase()}-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      disbursementDate: new Date().toISOString().split('T')[0],
      status: 'COMMITTED'
    };

    setCsrRecords(prev => [newRecord, ...prev]);

    // Update partner allocated budget
    setActivePartner(prev => ({
      ...prev,
      allocatedCsrBudgetInr: prev.allocatedCsrBudgetInr + data.amountInr
    }));

    addToast({
      type: 'success',
      title: 'CSR Funding Committed',
      description: `Successfully allocated ₹${data.amountInr.toLocaleString('en-IN')} for ${proj.title}.`
    });
  };

  const offerMentorship = (data: {
    projectId: string;
    mentorName: string;
    designation: string;
    expertiseArea: string;
    hoursPerMonth: number;
    sessionTitle?: string;
  }) => {
    const proj = projects.find(p => p.id === data.projectId);
    if (!proj) return;

    setMentorships(prev => [
      {
        id: 'ment-' + Date.now(),
        projectId: data.projectId,
        projectTitle: proj.title,
        universityName: proj.universityName,
        domain: proj.problemDomain,
        requiredExpertise: [data.expertiseArea],
        description: `Mentorship offering on ${data.sessionTitle || data.expertiseArea}`,
        estimatedHoursMonth: data.hoursPerMonth,
        matchScore: 95,
        assignedMentor: data.mentorName,
        status: 'In Progress'
      },
      ...prev
    ]);

    addToast({
      type: 'success',
      title: 'Mentorship Offered',
      description: `${data.mentorName} has been assigned to guide the ${proj.title} academic team.`
    });
  };

  const submitTechTransferRequest = (data: {
    projectId: string;
    commercializationModel: string;
    intendedUseCase: string;
    commercializationPlan: string;
    deploymentScale: string;
    proposedRoyaltyPct?: number;
    initialOfferInr?: number;
  }) => {
    const proj = projects.find(p => p.id === data.projectId);
    if (!proj) return;

    setTechTransfers(prev => prev.map(t => {
      if (t.projectId === data.projectId) {
        return {
          ...t,
          status: 'Under Review'
        };
      }
      return t;
    }));

    addToast({
      type: 'success',
      title: 'Tech Transfer Expression Submitted',
      description: `Your licensing application for "${proj.title}" is now under university IP evaluation.`
    });

    setNotifications(prev => [
      {
        id: 'notif-' + Date.now(),
        title: 'Technology Transfer Application Logged',
        message: `Commercial licensing proposal for ${proj.title} submitted to University Intellectual Property Cell.`,
        category: 'TECH_TRANSFER',
        relatedEntityId: proj.id,
        isRead: false,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
  };

  const updateMilestoneStatus = (partnershipId: string, milestoneId: string, status: Milestone['status']) => {
    setPartnerships(prev => prev.map(p => {
      if (p.id === partnershipId) {
        const updatedMilestones = p.milestones.map(m => {
          if (m.id === milestoneId) {
            return {
              ...m,
              status,
              verifiedByIndustry: status === 'Completed',
              completedDate: status === 'Completed' ? new Date().toISOString().split('T')[0] : m.completedDate
            };
          }
          return m;
        });
        return {
          ...p,
          milestones: updatedMilestones
        };
      }
      return p;
    }));

    addToast({
      type: 'success',
      title: 'Milestone Updated & PLM Synced',
      description: `Milestone status changed to "${status}". Project Lifecycle Management System notified.`
    });
  };

  const uploadDocument = (docData: Omit<DocumentItem, 'id' | 'uploadedAt'>) => {
    const newDoc: DocumentItem = {
      ...docData,
      id: 'doc-' + Date.now(),
      uploadedAt: new Date().toISOString()
    };
    setDocuments(prev => [newDoc, ...prev]);

    addToast({
      type: 'success',
      title: 'Document Uploaded to Vault',
      description: `"${docData.title}" securely stored in Supabase Storage Vault.`
    });
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const resetDemoData = () => {
    setActivePartner(SEED_INDUSTRY_PARTNERS[0]);
    setActiveUser(CURRENT_INDUSTRY_USER);
    setProjects(SEED_PROJECTS);
    setRequests(SEED_PARTNERSHIP_REQUESTS);
    setPartnerships(SEED_PARTNERSHIPS);
    setCsrRecords(SEED_CSR_RECORDS);
    setMentorships(SEED_MENTORSHIPS);
    setPilots(SEED_PILOT_PROJECTS);
    setTechTransfers(SEED_TECH_TRANSFER);
    setDocuments(SEED_DOCUMENTS);
    setNotifications(SEED_NOTIFICATIONS);
    setDemoStep(1);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    addToast({
      type: 'info',
      title: 'Demo State Reset',
      description: 'Reset application data to initial SIH presentation baseline.'
    });
  };

  const unreadNotificationCount = notifications.filter(n => !n.isRead).length;

  return (
    <StateContext.Provider
      value={{
        activePartner,
        setActivePartner,
        activeUser,
        switchPartner,
        projects,
        requests,
        partnerships,
        csrRecords,
        mentorships,
        pilots,
        techTransfers,
        documents,
        notifications,
        unreadNotificationCount,
        submitPartnershipRequest,
        simulateUniversityAcceptance,
        commitCSRFunding,
        offerMentorship,
        submitTechTransferRequest,
        updateMilestoneStatus,
        uploadDocument,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        demoStep,
        setDemoStep,
        resetDemoData,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error('useAppState must be used within a StateProvider');
  }
  return context;
};
