import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { role, status, feedback, reviewerName } = body;

    return NextResponse.json({
      success: true,
      message: `${role.toUpperCase()} review submitted for milestone ${id}`,
      data: {
        milestoneId: id,
        role,
        status: status || 'approved',
        feedback: feedback || 'Evaluation criteria satisfied.',
        reviewerName: reviewerName || 'Reviewer',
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
