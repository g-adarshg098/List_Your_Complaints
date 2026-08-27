// ==============================================================================
// Next.js API Route: /api/stats
// GET: Overall portal metrics and distribution summary
// ==============================================================================

import { NextResponse } from 'next/server';
import { getPortalStats } from '@/lib/store';

export async function GET() {
  try {
    const stats = await getPortalStats();
    return NextResponse.json({
      success: true,
      data: stats
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
