import { NextRequest, NextResponse } from 'next/server';
import { INITIAL_PROJECTS } from '@/data/mockData';
import { Project } from '@/types';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const project = INITIAL_PROJECTS.find((p: Project) => p.id === id);

  if (!project || !project.ipRecord) {
    return NextResponse.json(
      { success: false, error: 'IP record not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: project.ipRecord,
  });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const updates = await request.json();

    return NextResponse.json({
      success: true,
      message: 'IP and technology transfer status updated',
      data: {
        projectId: id,
        ...updates,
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
