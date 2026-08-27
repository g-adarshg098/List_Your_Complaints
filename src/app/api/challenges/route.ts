// ==============================================================================
// Next.js API Route: /api/challenges
// GET: Query & filter challenges
// POST: Submit a new challenge from citizen / PRI / ULB
// ==============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { getAllChallenges, createNewChallenge } from '@/lib/store';
import { FilterOptions, ChallengeSubmissionInput } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const filters: FilterOptions = {
      search: searchParams.get('search') || undefined,
      district: searchParams.get('district') || undefined,
      domainId: searchParams.get('domainId') || undefined,
      status: (searchParams.get('status') as any) || undefined,
      severity: (searchParams.get('severity') as any) || undefined,
      submitterRole: (searchParams.get('submitterRole') as any) || undefined,
      sortBy: (searchParams.get('sortBy') as any) || 'newest'
    };

    const challenges = await getAllChallenges(filters);
    return NextResponse.json({
      success: true,
      count: challenges.length,
      data: challenges
    });
  } catch (error: any) {
    console.error('Error fetching challenges:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.title || !body.description || !body.domainId || !body.district) {
      return NextResponse.json(
        { success: false, error: 'Title, description, thematic domain, and district are required.' },
        { status: 400 }
      );
    }

    const input: ChallengeSubmissionInput = {
      title: body.title.trim(),
      description: body.description.trim(),
      domainId: body.domainId,
      severity: body.severity || 'medium',
      estimatedAffectedPopulation: Number(body.estimatedAffectedPopulation) || 50,
      impactScope: body.impactScope || 'village',
      district: body.district,
      block: body.block || '',
      panchayat: body.panchayat || '',
      villageOrWard: body.villageOrWard || '',
      landmarkAddress: body.landmarkAddress || '',
      latitude: Number(body.latitude) || 23.3441,
      longitude: Number(body.longitude) || 85.3096,
      submitterRole: body.submitterRole || 'citizen',
      submitterName: body.submitterName ? body.submitterName.trim() : 'Verified Resident',
      submitterPhone: body.submitterPhone ? body.submitterPhone.trim() : '',
      submitterEmail: body.submitterEmail ? body.submitterEmail.trim() : '',
      organizationName: body.organizationName || '',
      isAnonymous: Boolean(body.isAnonymous),
      consentCommunitySharing: body.consentCommunitySharing !== false,
      attachments: body.attachments || []
    };

    const created = await createNewChallenge(input);

    return NextResponse.json(
      {
        success: true,
        message: 'Challenge submitted successfully. Dispatched to AI problem management queue.',
        data: created
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error submitting challenge:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
