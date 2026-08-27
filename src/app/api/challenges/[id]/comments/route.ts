// ==============================================================================
// Next.js API Route: /api/challenges/[id]/comments
// GET: Fetch clarification thread comments
// POST: Add new comment from citizen, university team, or govt official
// ==============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { getChallengeComments, addChallengeComment } from '@/lib/store';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const comments = await getChallengeComments(id);

    return NextResponse.json({
      success: true,
      count: comments.length,
      data: comments
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (!body.text || !body.text.trim()) {
      return NextResponse.json(
        { success: false, error: 'Comment text is required' },
        { status: 400 }
      );
    }

    const newComment = await addChallengeComment(id, {
      authorName: body.authorName || 'Community Member',
      authorRole: body.authorRole || 'community_member',
      authorOrg: body.authorOrg || '',
      text: body.text.trim(),
      isOfficialClarification: Boolean(body.isOfficialClarification)
    });

    return NextResponse.json({
      success: true,
      data: newComment
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
