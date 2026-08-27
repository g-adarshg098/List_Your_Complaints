import { NextRequest, NextResponse } from 'next/server';
import { MOCK_INDUSTRY_PARTNERS } from '@/data/mockData';
import { IndustryPartner } from '@/types';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const partner = MOCK_INDUSTRY_PARTNERS.find((p: IndustryPartner) => p.id === id);

  if (!partner) {
    return NextResponse.json(
      { success: false, error: 'Industry partner not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: partner,
    moduleSource: 'Industry Partnership Module',
  });
}
