import { NextRequest, NextResponse } from 'next/server';
import { INITIAL_PROJECTS } from '@/data/mockData';
import { Project, Milestone } from '@/types';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const project = INITIAL_PROJECTS.find((p: Project) => p.id === id);

  if (!project) {
    return NextResponse.json(
      { success: false, error: 'Project not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: project.milestones,
    count: project.milestones.length,
  });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const newMilestone: Milestone = {
      id: `ms-${Date.now()}`,
      projectId: id,
      milestoneNumber: body.milestoneNumber || 6,
      name: body.name,
      description: body.description,
      startDate: body.startDate || new Date().toISOString().split('T')[0],
      dueDate: body.dueDate,
      responsiblePerson: body.responsiblePerson,
      responsibleRole: body.responsibleRole,
      deliverablesSummary: body.deliverablesSummary || ['Specification document', 'Prototype test results'],
      percentageWeight: body.percentageWeight || 15,
      status: 'not_started',
      isJointMilestone: Boolean(body.isJointMilestone),
      facultyReview: {
        status: 'pending',
        reviewerName: 'Faculty Mentor Lead',
      },
      industryReview: {
        status: 'pending',
        reviewerName: 'Industry Tech Lead',
      },
    };

    return NextResponse.json({
      success: true,
      message: 'Milestone created successfully',
      data: newMilestone,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
