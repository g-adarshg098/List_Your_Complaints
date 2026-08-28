import { supabase, isSupabaseConfigured, STORAGE_BUCKETS } from '../lib/supabase';
import {
  User,
  Challenge,
  ProjectDetailData,
  IndustryOpportunity,
  IndustryCollaboration,
  ProblemProofAttachment,
  Deliverable,
} from '../types';

export const supabaseService = {
  // ============================================================================
  // 1. AUTHENTICATION & USER PROFILES
  // ============================================================================
  async getProfile(userId: string): Promise<User | null> {
    if (!isSupabaseConfigured) return null;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error || !data) return null;

      return {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role,
        organizationType: data.organization_type,
        organizationName: data.organization_name,
        department: data.department,
        designation: data.designation,
        sectorFocus: data.sector_focus,
        avatar: data.avatar_url,
      };
    } catch (e) {
      console.warn('Supabase getProfile error:', e);
      return null;
    }
  },

  async upsertProfile(user: User): Promise<boolean> {
    if (!isSupabaseConfigured) return false;

    try {
      const { error } = await supabase.from('profiles').upsert({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        organization_type: user.organizationType,
        organization_name: user.organizationName,
        department: user.department,
        designation: user.designation,
        sector_focus: user.sectorFocus,
        avatar_url: user.avatar,
        updated_at: new Date().toISOString(),
      });

      return !error;
    } catch (e) {
      console.warn('Supabase upsertProfile error:', e);
      return false;
    }
  },

  // ============================================================================
  // 2. CITIZEN CHALLENGES & PROOFS
  // ============================================================================
  async fetchChallenges(): Promise<Challenge[] | null> {
    if (!isSupabaseConfigured) return null;

    try {
      const { data: challenges, error } = await supabase
        .from('challenges')
        .select(`
          *,
          citizen_proofs (*)
        `)
        .order('created_at', { ascending: false });

      if (error || !challenges) return null;

      return challenges.map((c: any) => {
        const proof = c.citizen_proofs?.[0];
        const proofAttachment: ProblemProofAttachment | undefined = proof
          ? {
              name: proof.file_name,
              type: proof.file_type,
              size: proof.file_size,
              dataUrl: proof.file_url,
              uploadedAt: new Date(proof.uploaded_at).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
            }
          : undefined;

        return {
          id: c.id,
          trackingNumber: c.tracking_number,
          title: c.title,
          description: c.description,
          citizenOrigin: c.citizen_origin,
          category: c.category,
          priority: c.priority,
          status: c.status,
          lifecycleStage: c.lifecycle_stage,
          aiMatchScore: c.ai_match_score,
          matchedDepartment: c.matched_department,
          routingDate: c.routing_date,
          assignedUniversity: c.assigned_university,
          leadPI: c.lead_pi,
          teamMembers: c.team_members || [],
          duplicateMatchPercentage: c.duplicate_match_percentage,
          duplicateChallengeId: c.duplicate_challenge_id,
          proofAttachment,
        };
      });
    } catch (e) {
      console.warn('Supabase fetchChallenges error:', e);
      return null;
    }
  },

  async createChallenge(challenge: Challenge): Promise<boolean> {
    if (!isSupabaseConfigured) return false;

    try {
      const { data, error } = await supabase
        .from('challenges')
        .insert({
          tracking_number: challenge.trackingNumber,
          title: challenge.title,
          description: challenge.description,
          citizen_origin: challenge.citizenOrigin,
          category: challenge.category,
          priority: challenge.priority,
          status: challenge.status,
          lifecycle_stage: challenge.lifecycleStage,
          ai_match_score: challenge.aiMatchScore,
          matched_department: challenge.matchedDepartment,
          assigned_university: challenge.assignedUniversity,
          routing_date: challenge.routingDate,
        })
        .select()
        .single();

      if (error || !data) return false;

      // If there's an attached proof, store it in the citizen_proofs table
      if (challenge.proofAttachment) {
        await supabase.from('citizen_proofs').insert({
          challenge_id: data.id,
          file_name: challenge.proofAttachment.name,
          file_type: challenge.proofAttachment.type,
          file_size: challenge.proofAttachment.size,
          file_url: challenge.proofAttachment.dataUrl || '',
        });
      }

      return true;
    } catch (e) {
      console.warn('Supabase createChallenge error:', e);
      return false;
    }
  },

  async uploadCitizenProofFile(file: File, challengeTrackingNum: string): Promise<string | null> {
    if (!isSupabaseConfigured) return null;

    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `challenges/${challengeTrackingNum}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from(STORAGE_BUCKETS.CITIZEN_PROOFS)
        .upload(filePath, file);

      if (uploadError) return null;

      const { data } = supabase.storage
        .from(STORAGE_BUCKETS.CITIZEN_PROOFS)
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (e) {
      console.warn('Upload citizen proof error:', e);
      return null;
    }
  },

  // ============================================================================
  // 3. UNIVERSITY PRODUCT DOCUMENTS & LIFECYCLE
  // ============================================================================
  async fetchUniversityProjects(): Promise<ProjectDetailData[] | null> {
    if (!isSupabaseConfigured) return null;

    try {
      const { data, error } = await supabase
        .from('university_projects')
        .select(`
          *,
          project_milestones (*),
          project_deliverables (*),
          patent_records (*),
          testing_logs (*)
        `)
        .order('created_at', { ascending: false });

      if (error || !data) return null;

      return data.map((p: any) => ({
        id: p.id,
        trackingId: p.tracking_id,
        title: p.title,
        abstract: p.abstract || '',
        category: p.category,
        leadInstitution: p.lead_institution,
        leadPI: p.lead_pi,
        budgetAllocated: p.budget_allocated,
        lifecycleStage: p.lifecycle_stage,
        kanbanStage: p.kanban_stage,
        milestones: (p.project_milestones || []).map((m: any) => ({
          id: m.id,
          title: m.title,
          description: m.description,
          dueDate: m.due_date,
          completed: m.completed,
          verifiedBy: m.verified_by,
        })),
        deliverables: (p.project_deliverables || []).map((d: any) => ({
          id: d.id,
          code: d.code,
          title: d.title,
          type: d.type,
          fileSize: d.file_size,
          status: d.status,
          date: d.filing_date,
        })),
        testingLogs: (p.testing_logs || []).map((t: any) => ({
          id: t.id,
          logId: t.log_id,
          date: t.date,
          location: t.location,
          evaluator: t.evaluator,
          status: t.status,
          notes: t.notes,
        })),
        patents: (p.patent_records || []).map((pat: any) => ({
          id: pat.id,
          filingNumber: pat.filing_number,
          title: pat.title,
          jurisdiction: pat.jurisdiction,
          filingDate: pat.created_at ? new Date(pat.created_at).toISOString().split('T')[0] : '2026-03-01',
          status: pat.status || 'GRANTED',
          assignees: pat.assignees || [],
        })),
      }));
    } catch (e) {
      console.warn('Supabase fetchUniversityProjects error:', e);
      return null;
    }
  },

  async uploadUniversityDeliverable(
    file: File,
    projectTrackingId: string,
    deliverableMeta: Omit<Deliverable, 'id' | 'date'>
  ): Promise<boolean> {
    if (!isSupabaseConfigured) return false;

    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `projects/${projectTrackingId}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from(STORAGE_BUCKETS.UNIVERSITY_DOCS)
        .upload(filePath, file);

      if (uploadError) return false;

      const { data } = supabase.storage
        .from(STORAGE_BUCKETS.UNIVERSITY_DOCS)
        .getPublicUrl(filePath);

      await supabase.from('project_deliverables').insert({
        code: deliverableMeta.code,
        title: deliverableMeta.title,
        type: deliverableMeta.type,
        file_url: data.publicUrl,
        storage_path: filePath,
        file_size: deliverableMeta.fileSize || '2.4 MB',
        status: deliverableMeta.status,
      });

      return true;
    } catch (e) {
      console.warn('Upload deliverable error:', e);
      return false;
    }
  },

  // ============================================================================
  // 4. INDUSTRY QUOTES, LOIs & ALLIANCES
  // ============================================================================
  async fetchOpportunities(): Promise<IndustryOpportunity[] | null> {
    if (!isSupabaseConfigured) return null;

    try {
      const { data, error } = await supabase
        .from('industry_opportunities')
        .select('*');

      if (error || !data) return null;

      return data.map((o: any) => ({
        id: o.id,
        code: o.tracking_code || 'OPP-2026-001',
        title: o.title,
        abstract: o.abstract,
        institution: o.institution,
        leadPI: o.academic_lead || 'Faculty Principal Investigator',
        category: o.category,
        engagementTypes: (o.corporate_sponsors && o.corporate_sponsors.length > 0)
          ? ['Co-development', 'Pilot', 'Funding']
          : ['Tech Transfer', 'Co-development', 'Prototyping'],
        lifecycleStage: 'industry',
        seeking: o.budget_required || '$150k Matching Co-Development Grant',
        filingDate: o.created_at ? new Date(o.created_at).toISOString().split('T')[0] : '2026-04-10',
        matchScore: o.match_score || 94,
      }));
    } catch (e) {
      console.warn('Supabase fetchOpportunities error:', e);
      return null;
    }
  },

  async fetchCollaborations(): Promise<IndustryCollaboration[] | null> {
    if (!isSupabaseConfigured) return null;

    try {
      const { data, error } = await supabase
        .from('industry_collaborations')
        .select('*');

      if (error || !data) return null;

      return data.map((c: any) => ({
        id: c.id,
        code: c.tracking_code || 'ALLIANCE-2026-001',
        title: c.title,
        universityPartner: c.institution || 'University Research Lab',
        leadAcademicPI: c.lead_pi || 'Principal Investigator',
        corporateLiaison: c.partner_name || 'Corporate Liaison',
        partnershipStage: c.alliance_type || 'Phase 1: Co-development & Prototyping',
        stageBadge: c.status === 'ACTIVE' ? 'IN PROGRESS' : 'FINALIZED',
        nextMilestone: c.statutory_milestone || 'Joint Technical Scope Document & MoU Stamping',
        nextMilestoneDate: c.mou_signed_date || '2026-10-15',
        budgetCommitted: c.co_investment_amount || '$120,000 Committed Grant Match',
        lifecycleStage: 'industry',
        status: (c.status as any) || 'ACTIVE',
      }));
    } catch (e) {
      console.warn('Supabase fetchCollaborations error:', e);
      return null;
    }
  },

  async submitIndustryQuoteAndLOI(quote: {
    opportunityId: string;
    companyName: string;
    corporateLiaison: string;
    budgetCommitted: string;
    quoteNotes?: string;
    ipRoyaltyBidPct?: number;
    documentUrl?: string;
  }): Promise<boolean> {
    if (!isSupabaseConfigured) return false;

    try {
      const { error } = await supabase.from('industry_quotes_and_loi').insert({
        opportunity_id: quote.opportunityId,
        company_name: quote.companyName,
        corporate_liaison: quote.corporateLiaison,
        budget_committed: quote.budgetCommitted,
        quote_notes: quote.quoteNotes,
        ip_royalty_bid_pct: quote.ipRoyaltyBidPct,
        document_url: quote.documentUrl,
        status: 'SUBMITTED',
      });

      return !error;
    } catch (e) {
      console.warn('Submit industry quote error:', e);
      return false;
    }
  },
};
