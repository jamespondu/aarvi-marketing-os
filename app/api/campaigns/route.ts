import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'campaigns.json');

async function readCampaigns() {
  try {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeCampaigns(campaigns: any[]) {
  await fs.writeFile(dataFilePath, JSON.stringify(campaigns, null, 2));
}

export async function GET() {
  const campaigns = await readCampaigns();
  return NextResponse.json(campaigns);
}

export async function POST(request: NextRequest) {
  const campaigns = await readCampaigns();
  const newCampaign = await request.json();
  
  const campaign = {
    id: Date.now().toString(),
    ...newCampaign,
    createdAt: new Date().toISOString(),
  };
  
  campaigns.push(campaign);
  await writeCampaigns(campaigns);
  
  return NextResponse.json(campaign, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const campaigns = await readCampaigns();
  const updatedCampaign = await request.json();
  
  const index = campaigns.findIndex((c: any) => c.id === updatedCampaign.id);
  if (index === -1) {
    return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
  }
  
  campaigns[index] = { ...campaigns[index], ...updatedCampaign };
  await writeCampaigns(campaigns);
  
  return NextResponse.json(campaigns[index]);
}
