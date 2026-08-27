import { NextResponse } from 'next/server';
import { MOCK_APPROVED_PROPOSALS } from '@/data/mockData';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: MOCK_APPROVED_PROPOSALS,
    count: MOCK_APPROVED_PROPOSALS.length,
    moduleSource: 'University Collaboration Module v2.4',
  });
}
