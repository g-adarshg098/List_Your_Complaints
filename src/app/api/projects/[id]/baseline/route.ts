import { NextRequest, NextResponse } from 'next/server';
import { INITIAL_PROJECTS } from '@/data/mockData';
import { Project } from '@/types';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { status, confirmedBy, lockedBy } = body;

    const project = INITIAL_PROJECTS.find((p: Project) => p.id === id);
    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      );
    }

    const updatedBaseline = {
      ...project.baseline,
      status: status || 'confirmed',
      confirmedBy: confirmedBy || 'Dr. Arun Kumar (Faculty PI)',
      confirmedAt: new Date().toISOString(),
      lockedBy: status === 'locked' ? (lockedBy || 'Admin Review Board') : undefined,
      lockedAt: status === 'locked' ? new Date().toISOString() : undefined,
      integrityHash: `SHA256-${Date.now().toString(16)}-BASELINE`,
    };

    return NextResponse.json({
      success: true,
      message: 'Project baseline successfully updated and locked',
      data: updatedBaseline,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
