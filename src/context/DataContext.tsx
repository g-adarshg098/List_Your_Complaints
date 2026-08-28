import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Challenge,
  ProjectDetailData,
  IndustryOpportunity,
  IndustryCollaboration,
  Deliverable,
} from '../types';
import {
  INITIAL_CHALLENGES,
  PRIMARY_PROJECT_DETAIL,
  INDUSTRY_OPPORTUNITIES,
  INDUSTRY_COLLABORATIONS,
} from '../data/mockData';

interface DataContextType {
  challenges: Challenge[];
  projects: ProjectDetailData[];
  opportunities: IndustryOpportunity[];
  collaborations: IndustryCollaboration[];
  addChallenge: (
    data: {
      title: string;
      description: string;
      category: string;
      priority: Challenge['priority'];
      citizenOrigin: string;
      district?: string;
      affectedPopulation?: string;
      desiredOutcome?: string;
      submittedBy?: string;
      proofAttachment?: Challenge['proofAttachment'];
    }
  ) => Challenge;
  formTeam: (challengeId: string, leadPI: string, teamMembers: string[]) => void;
  routeChallenge: (challengeId: string, universityName: string, department?: string) => void;
  advanceProjectStage: (projectId: string) => void;
  toggleMilestone: (projectId: string, milestoneId: string) => Promise<boolean>;
  addDeliverable: (projectId: string, deliverable: Omit<Deliverable, 'id' | 'date'>) => void;
  submitLOI: (
    opportunityId: string,
    corporateLiaison: string,
    companyName: string,
    budgetCommitted: string,
    note?: string
  ) => void;
  addChallengeNote: (challengeId: string, note: string) => Promise<boolean>;
  resetAllData: () => void;
}

import { supabaseService } from '../services/supabaseService';

const STORAGE_KEY_CHALLENGES = 'sih_challenges_v3';
const STORAGE_KEY_PROJECTS = 'sih_projects_v3';
const STORAGE_KEY_OPPORTUNITIES = 'sih_opportunities_v3';
const STORAGE_KEY_COLLABORATIONS = 'sih_collaborations_v3';

export const getUniversityForSector = (category: string): string => {
  const cat = category.toLowerCase();
  if (cat.includes('water') || cat.includes('sanitation')) {
    return 'Purdue Water Science Lab';
  } else if (cat.includes('health') || cat.includes('med') || cat.includes('diagnostics')) {
    return 'Stanford Bio-Design & Energy Institute';
  } else if (cat.includes('energy') || cat.includes('power') || cat.includes('grid')) {
    return 'MIT Civic Tech & Energy Lab';
  } else if (cat.includes('urban') || cat.includes('ecology') || cat.includes('waste') || cat.includes('resilience')) {
    return 'Georgia Tech Smart Infrastructure Lab';
  } else if (cat.includes('agri') || cat.includes('food')) {
    return 'Univ of Florida Bio-Resource Institute';
  } else if (cat.includes('transport') || cat.includes('mobility')) {
    return 'UC Berkeley Transportation Lab';
  }
  return 'IIT Delhi Civic Innovation Center';
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [challenges, setChallenges] = useState<Challenge[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CHALLENGES);
    if (saved) {
      try {
        const parsed: Challenge[] = JSON.parse(saved);
        return parsed.map((c) => ({
          ...c,
          assignedUniversity: c.assignedUniversity || getUniversityForSector(c.category),
          lifecycleStage: c.lifecycleStage === 'ai_screening' ? 'university' : (c.lifecycleStage || 'university'),
        }));
      } catch (e) {
        console.error('Error loading challenges from storage', e);
      }
    }
    return INITIAL_CHALLENGES;
  });

  const [projects, setProjects] = useState<ProjectDetailData[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PROJECTS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading projects from storage', e);
      }
    }
    return [PRIMARY_PROJECT_DETAIL];
  });

  const [opportunities, setOpportunities] = useState<IndustryOpportunity[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_OPPORTUNITIES);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading opportunities from storage', e);
      }
    }
    return INDUSTRY_OPPORTUNITIES;
  });

  const [collaborations, setCollaborations] = useState<IndustryCollaboration[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_COLLABORATIONS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading collaborations from storage', e);
      }
    }
    return INDUSTRY_COLLABORATIONS;
  });

  // Sync from Supabase on initial load if connected
  useEffect(() => {
    const loadFromSupabase = async () => {
      const remoteChallenges = await supabaseService.fetchChallenges();
      if (remoteChallenges && remoteChallenges.length > 0) {
        setChallenges(remoteChallenges);
      }

      const remoteProjects = await supabaseService.fetchUniversityProjects();
      if (remoteProjects && remoteProjects.length > 0) {
        setProjects(remoteProjects);
      }

      const remoteOpps = await supabaseService.fetchOpportunities();
      if (remoteOpps && remoteOpps.length > 0) {
        setOpportunities(remoteOpps);
      }

      const remoteCollabs = await supabaseService.fetchCollaborations();
      if (remoteCollabs && remoteCollabs.length > 0) {
        setCollaborations(remoteCollabs);
      }
    };

    loadFromSupabase();
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CHALLENGES, JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_OPPORTUNITIES, JSON.stringify(opportunities));
  }, [opportunities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_COLLABORATIONS, JSON.stringify(collaborations));
  }, [collaborations]);

  const addChallenge = (data: {
    title: string;
    description: string;
    category: string;
    priority: Challenge['priority'];
    citizenOrigin: string;
    district?: string;
    affectedPopulation?: string;
    desiredOutcome?: string;
    submittedBy?: string;
    proofAttachment?: Challenge['proofAttachment'];
  }): Challenge => {
    const uid = crypto.randomUUID();
    const trackingNumber = `CH-2026-${uid.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
    const assignedUniversity = getUniversityForSector(data.category);

    const newChallenge: Challenge = {
      id: uid,
      trackingNumber,
      title: data.title,
      description: data.description,
      citizenOrigin: data.citizenOrigin,
      district: data.district,
      affectedPopulation: data.affectedPopulation,
      desiredOutcome: data.desiredOutcome,
      submittedBy: data.submittedBy,
      category: data.category,
      priority: data.priority,
      status: 'AWAITING_TEAM',
      lifecycleStage: 'university',
      assignedUniversity,
      aiMatchScore: Math.floor(Math.random() * 8) + 91,
      matchedDepartment:
        data.category.includes('Water')
          ? 'Materials Science & Environmental Eng'
          : data.category.includes('Health')
          ? 'Biomedical Engineering & Optics'
          : data.category.includes('Energy')
          ? 'Electrical & Power Systems'
          : data.category.includes('Urban')
          ? 'Urban Studies & Environmental Robotics'
          : data.category.includes('Agri')
          ? 'Agricultural & Bio-Resource Engineering'
          : 'Civil & Environmental Systems',
      routingDate: new Date().toISOString().split('T')[0],
      proofAttachment: data.proofAttachment,
    };

    // Store in Supabase if configured
    supabaseService.createChallenge(newChallenge);

    setChallenges((prev) => [newChallenge, ...prev]);
    return newChallenge;
  };

  const formTeam = (challengeId: string, leadPI: string, teamMembers: string[]) => {
    let targetedChallenge: Challenge | undefined;

    setChallenges((prev) =>
      prev.map((c) => {
        if (c.id === challengeId) {
          targetedChallenge = c;
          return {
            ...c,
            status: 'TEAM_FORMED',
            lifecycleStage: 'university',
            leadPI,
            teamMembers,
          };
        }
        return c;
      })
    );

    // Persist challenge update to Supabase
    supabaseService.updateChallenge(challengeId, {
      status: 'TEAM_FORMED',
      lifecycleStage: 'university',
      leadPI,
      teamMembers,
    });

    // If challenge found, also create an active project record in the Project Kanban
    if (targetedChallenge) {
      const newProjectId = `prj-${Date.now()}`;
      const newProject: ProjectDetailData = {
        id: newProjectId,
        trackingId: `PRJ-2026-${String(projects.length + 1).padStart(3, '0')}`,
        title: targetedChallenge.title,
        abstract: targetedChallenge.description,
        category: targetedChallenge.category,
        leadInstitution: targetedChallenge.assignedUniversity || 'Academic Research Center',
        leadPI: leadPI || 'Faculty Investigator',
        budgetAllocated: '$85,000 Direct Allocation',
        lifecycleStage: 'university',
        kanbanStage: 'TEAM_FORMED',
        milestones: [
          {
            id: 'm-01',
            title: 'Initial Literature Review & Benchtop Feasibility Protocol',
            description: 'Define mathematical model and baseline material specs.',
            dueDate: '2026-09-30',
            completed: true,
            verifiedBy: leadPI,
          },
          {
            id: 'm-02',
            title: 'Prototype Fabrication & Lab Performance Benchmark',
            description: 'Manufacture operational demonstrator unit.',
            dueDate: '2026-11-15',
            completed: false,
          },
          {
            id: 'm-03',
            title: 'Pilot Field Testing at Civic Ward Location',
            description: 'Deploy unit for community operational evaluation.',
            dueDate: '2027-01-20',
            completed: false,
          },
        ],
        deliverables: [
          {
            id: 'del-01',
            code: 'DEL-01',
            title: 'Statutory Research Squad Charter',
            type: 'Technical Specification',
            status: 'VERIFIED',
            date: new Date().toISOString().split('T')[0],
            fileSize: '1.8 MB',
          },
        ],
        testingLogs: [],
        patents: [],
      };

      // Persist new project to Supabase
      supabaseService.createUniversityProject(newProject);

      setProjects((prev) => [newProject, ...prev]);
    }
  };

  const routeChallenge = (challengeId: string, universityName: string, department?: string) => {
    setChallenges((prev) =>
      prev.map((c) =>
        c.id === challengeId
          ? {
              ...c,
              assignedUniversity: universityName,
              matchedDepartment: department || c.matchedDepartment,
              lifecycleStage: 'university',
              status: 'AWAITING_TEAM',
            }
          : c
      )
    );

    // Persist routing dispatch to Supabase
    supabaseService.updateChallenge(challengeId, {
      assignedUniversity: universityName,
      matchedDepartment: department,
      lifecycleStage: 'university',
      status: 'AWAITING_TEAM',
    });
  };

  const advanceProjectStage = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const stages: ProjectDetailData['kanbanStage'][] = [
            'TEAM_FORMED',
            'IN_PROGRESS',
            'PROPOSAL_SUBMITTED',
            'APPROVED',
            'PILOTED',
          ];
          const currentIndex = stages.indexOf(p.kanbanStage);
          if (currentIndex < stages.length - 1) {
            const nextStage = stages[currentIndex + 1];
            const nextLifecycleStage: ProjectDetailData['lifecycleStage'] =
              nextStage === 'APPROVED' || nextStage === 'PILOTED' ? 'impact' : 'industry';

            // Persist stage transition to Supabase
            supabaseService.updateProjectStage(projectId, nextStage, nextLifecycleStage);

            return {
              ...p,
              kanbanStage: nextStage,
              lifecycleStage: nextLifecycleStage,
            };
          }
        }
        return p;
      })
    );
  };

  const toggleMilestone = async (projectId: string, milestoneId: string): Promise<boolean> => {
    let nextCompletedState = true;
    const currentProject = projects.find((p) => p.id === projectId || p.trackingId === projectId);
    if (currentProject) {
      const currentMilestone = currentProject.milestones.find((m) => m.id === milestoneId);
      if (currentMilestone) {
        nextCompletedState = !currentMilestone.completed;
      }
    }

    // Persist to Supabase
    const success = await supabaseService.updateMilestone(milestoneId, nextCompletedState);

    // Update local state
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId || p.trackingId === projectId) {
          return {
            ...p,
            milestones: p.milestones.map((m) =>
              m.id === milestoneId ? { ...m, completed: nextCompletedState } : m
            ),
          };
        }
        return p;
      })
    );

    return success;
  };

  const addDeliverable = (
    projectId: string,
    deliverable: Omit<Deliverable, 'id' | 'date'>
  ) => {
    const newDel: Deliverable = {
      ...deliverable,
      id: `del-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };

    // Persist deliverable to Supabase
    supabaseService.createDeliverable(projectId, newDel);

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          return {
            ...p,
            deliverables: [newDel, ...p.deliverables],
          };
        }
        return p;
      })
    );
  };

  const submitLOI = (
    opportunityId: string,
    corporateLiaison: string,
    companyName: string,
    budgetCommitted: string,
    note?: string
  ) => {
    const opp = opportunities.find((o) => o.id === opportunityId);
    if (!opp) return;

    // Send quote / LOI document record to Supabase
    supabaseService.submitIndustryQuoteAndLOI({
      opportunityId,
      companyName,
      corporateLiaison,
      budgetCommitted,
      quoteNotes: note,
    });

    const newCollab: IndustryCollaboration = {
      id: `collab-${Date.now()}`,
      code: `ALLIANCE-2026-${String(collaborations.length + 1).padStart(3, '0')}`,
      title: opp.title,
      universityPartner: opp.institution,
      leadAcademicPI: opp.leadPI,
      corporateLiaison,
      partnershipStage: 'Phase 1: Co-development & Prototyping',
      stageBadge: 'IN PROGRESS',
      nextMilestone: 'Joint Technical Scope Document & MoU Stamping',
      nextMilestoneDate: '2026-10-15',
      budgetCommitted: budgetCommitted || '$120,000 Committed Grant Match',
      lifecycleStage: 'industry',
      status: 'ACTIVE',
    };

    // Persist collaboration to Supabase
    supabaseService.createCollaboration(newCollab);

    setCollaborations((prev) => [newCollab, ...prev]);
  };

  const addChallengeNote = async (challengeId: string, note: string): Promise<boolean> => {
    const success = await supabaseService.addChallengeNote(challengeId, note);
    setChallenges((prev) =>
      prev.map((c) => {
        if (c.id === challengeId || c.trackingNumber === challengeId) {
          const notes = c.citizenNotes || [];
          return {
            ...c,
            citizenNotes: [...notes, note],
            description: `${c.description}\n\n[Citizen Note ${new Date().toLocaleDateString()}]: ${note}`,
          };
        }
        return c;
      })
    );
    return success;
  };

  const resetAllData = () => {
    setChallenges(INITIAL_CHALLENGES);
    setProjects([PRIMARY_PROJECT_DETAIL]);
    setOpportunities(INDUSTRY_OPPORTUNITIES);
    setCollaborations(INDUSTRY_COLLABORATIONS);
    localStorage.removeItem(STORAGE_KEY_CHALLENGES);
    localStorage.removeItem(STORAGE_KEY_PROJECTS);
    localStorage.removeItem(STORAGE_KEY_OPPORTUNITIES);
    localStorage.removeItem(STORAGE_KEY_COLLABORATIONS);
  };

  return (
    <DataContext.Provider
      value={{
        challenges,
        projects,
        opportunities,
        collaborations,
        addChallenge,
        formTeam,
        routeChallenge,
        advanceProjectStage,
        toggleMilestone,
        addDeliverable,
        submitLOI,
        addChallengeNote,
        resetAllData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
