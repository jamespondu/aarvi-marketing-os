import { NextRequest, NextResponse } from 'next/server';
import { Campaign } from '@/lib/types';

// In-memory storage for Vercel serverless (resets on redeploy)
let campaigns: Campaign[] = [
  {
    id: '1',
    name: "Valentine's Day Collection 2024",
    description: 'Promote the new heart-shaped diamond collection for Valentine\'s Day',
    status: 'live',
    startDate: '2024-02-01',
    endDate: '2024-02-14',
    budget: 50000,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Wedding Season Campaign',
    description: 'Bridal jewelry collection for the upcoming wedding season',
    status: 'review',
    startDate: '2024-03-01',
    endDate: '2024-05-31',
    budget: 100000,
    createdAt: '2024-01-20T14:30:00Z',
  },
  {
    id: '3',
    name: 'Summer Solstice Launch',
    description: 'New lightweight summer jewelry collection',
    status: 'creative',
    startDate: '2024-06-01',
    endDate: '2024-06-30',
    budget: 75000,
    createdAt: '2024-02-01T09:00:00Z',
  },
  {
    id: '4',
    name: 'Festival of Lights',
    description: 'Diwali special edition jewelry campaign',
    status: 'ideation',
    startDate: '2024-10-15',
    endDate: '2024-11-15',
    budget: 120000,
    createdAt: '2024-02-10T11:00:00Z',
  },
  {
    id: '5',
    name: 'Heritage Collection Revival',
    description: 'Revamp and promote the traditional heritage jewelry line',
    status: 'ideation',
    startDate: '2024-04-01',
    endDate: '2024-06-30',
    budget: 85000,
    createdAt: '2024-02-15T13:00:00Z',
  },
];

export async function GET() {
  return NextResponse.json(campaigns);
}

export async function POST(request: NextRequest) {
  const newCampaign = await request.json();
  
  const campaign: Campaign = {
    id: Date.now().toString(),
    ...newCampaign,
    createdAt: new Date().toISOString(),
  };
  
  campaigns.push(campaign);
  
  return NextResponse.json(campaign, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const updatedCampaign = await request.json();
  
  const index = campaigns.findIndex((c) => c.id === updatedCampaign.id);
  if (index === -1) {
    return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
  }
  
  campaigns[index] = { ...campaigns[index], ...updatedCampaign };
  
  return NextResponse.json(campaigns[index]);
}
