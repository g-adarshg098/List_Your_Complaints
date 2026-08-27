import { NextResponse } from 'next/server';
import { MOCK_STUDENT_TEAMS } from '@/data/mockData';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: MOCK_STUDENT_TEAMS,
    count: MOCK_STUDENT_TEAMS.length,
    moduleSource: 'University Collaboration Module - Teams Registry',
  });
}
