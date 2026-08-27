import { NextResponse } from 'next/server';
import { MOCK_INDUSTRY_PARTNERS } from '@/data/mockData';
import { IndustryPartner } from '@/types';

export async function GET() {
  const confirmed = MOCK_INDUSTRY_PARTNERS.filter((p: IndustryPartner) => p.status === 'confirmed');
  return NextResponse.json({
    success: true,
    data: confirmed,
    count: confirmed.length,
    moduleSource: 'Industry Partnership Module v1.8',
  });
}
