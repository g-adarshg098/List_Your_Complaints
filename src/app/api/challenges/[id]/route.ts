// ==============================================================================
// Next.js API Route: /api/challenges/[id]
// GET: Fetch challenge details by UUID or tracking ID (e.g. JH-2026-WTR-8821)
// PATCH: Update challenge feedback / resolution
// ==============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { getChallengeById, submitChallengeFeedback } from '@/lib/store';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const challenge = await getChallengeById(id);

    if (!challenge) {
      return NextResponse.json(
        { success: false, error: 'Challenge not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: challenge
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (body.action === 'submit_feedback') {
      const { rating, feedbackText } = body;
      if (!rating || rating < 1 || rating > 5) {
        return NextResponse.json(
          { success: false, error: 'Valid rating between 1 and 5 is required' },
          { status: 400 }
        );
      }
      const updated = await submitChallengeFeedback(id, rating, feedbackText || '');
      return NextResponse.json({ success: true, data: updated });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
