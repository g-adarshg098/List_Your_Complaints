// ==============================================================================
// Next.js API Route: /api/challenges/[id]/upvote
// POST: Toggle community endorsement / "+1 I am also facing this issue"
// ==============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { toggleChallengeEndorsement } from '@/lib/store';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    
    // Identifier can be user phone, fingerprint, or IP
    const userIdentifier = body.userIdentifier || request.headers.get('x-forwarded-for') || 'anon_citizen';

    const result = await toggleChallengeEndorsement(id, userIdentifier);

    return NextResponse.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
