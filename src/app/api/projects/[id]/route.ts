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
    data: project,
  });
}
