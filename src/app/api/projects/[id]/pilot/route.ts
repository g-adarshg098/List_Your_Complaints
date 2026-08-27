import { NextRequest, NextResponse } from 'next/server';
import { INITIAL_PROJECTS } from '@/data/mockData';
import { Project } from '@/types';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const project = INITIAL_PROJECTS.find((p: Project) => p.id === id);

  if (!project || !project.pilot) {
    return NextResponse.json(
      { success: false, error: 'Pilot project not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: project.pilot,
  });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    return NextResponse.json({
      success: true,
      message: 'Pilot results and validation status updated',
      data: {
        projectId: id,
        ...body,
        updatedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
