import { NextRequest, NextResponse } from 'next/server';
import { MOCK_APPROVED_PROPOSALS, MOCK_INDUSTRY_PARTNERS } from '@/data/mockData';
import { Project, TechnicalProposal, IndustryPartner } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { proposalId, industryPartnerId } = body;

    const proposal = MOCK_APPROVED_PROPOSALS.find((p: TechnicalProposal) => p.id === proposalId);
    if (!proposal) {
      return NextResponse.json(
        { success: false, error: 'Approved proposal not found' },
        { status: 404 }
      );
    }

    const partner = industryPartnerId
      ? MOCK_INDUSTRY_PARTNERS.find((ip: IndustryPartner) => ip.id === industryPartnerId)
      : null;

    const startDate = new Date().toISOString().split('T')[0];
    const completionDate = new Date(Date.now() + proposal.durationMonths * 30 * 86400000)
      .toISOString()
      .split('T')[0];

    const newProject: Partial<Project> = {
      id: `proj-${Date.now()}`,
      projectNumber: `PLMS-${new Date().getFullYear()}-${Math.floor(Math.random() * 900) + 100}`,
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
      industryPartnerId: partner ? partner.id : undefined,
      industryPartnerName: partner ? partner.name : undefined,
      isIndustryLinked: Boolean(partner),
      problemStatement: proposal.problemStatement,
      objectives: proposal.objectives,
      scope: proposal.scope,
      expectedDeliverables: proposal.expectedDeliverables,
      startDate,
      expectedCompletionDate: completionDate,
      totalBudget: proposal.estimatedBudget,
      releasedBudget: 0,
      progressPercentage: 0,
      currentStage: 'project_baseline',
      health: 'on_track',
      baseline: {
        id: `base-${Date.now()}`,
        projectId: `proj-${Date.now()}`,
        projectNumber: `PLMS-${new Date().getFullYear()}-001`,
        projectTitle: proposal.title,
        university: proposal.university,
        department: proposal.department,
        studentTeamName: proposal.studentTeamName,
        facultyMentorName: proposal.facultyMentorName,
        industryPartnerName: partner?.name || 'Pending Linkage',
        problemStatement: proposal.problemStatement,
        objectives: proposal.objectives,
        scope: proposal.scope,
        deliverables: proposal.expectedDeliverables,
        startDate,
        endDate: completionDate,
        budget: proposal.estimatedBudget,
        successCriteria: [
          'Full functional test passing with >95% accuracy',
          'Faculty and Industry joint sign-off',
          'Technology transfer agreement established',
        ],
        status: 'draft',
      },
    };

    return NextResponse.json({
      success: true,
      message: 'Project baseline initialized from approved proposal',
      data: newProject,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
