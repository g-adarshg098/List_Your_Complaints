import { NextRequest, NextResponse } from 'next/server';
import { INITIAL_PROJECTS } from '@/data/mockData';
import { Project } from '@/types';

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
    totalBudget: project.totalBudget,
    releasedBudget: project.releasedBudget,
    pendingBudget: project.totalBudget - project.releasedBudget,
    stages: project.fundingStages,
  });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const { stageId, status, approvedBy } = await request.json();

    return NextResponse.json({
      success: true,
      message: `Funding stage ${stageId} status set to ${status}`,
      data: {
        projectId: id,
        stageId,
        status,
        approvedBy: approvedBy || 'Finance Director',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
