// ==============================================================================
// Next.js API Route: /api/districts
// GET: Reference list of all 24 Jharkhand districts and blocks
// ==============================================================================

import { NextResponse } from 'next/server';
import { JHARKHAND_DISTRICTS } from '@/lib/constants';

export async function GET() {
  return NextResponse.json({
    success: true,
    count: JHARKHAND_DISTRICTS.length,
    data: JHARKHAND_DISTRICTS
  });
}
