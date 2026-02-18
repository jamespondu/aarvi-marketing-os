import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

async function readData() {
  try {
    const campaignsData = await fs.readFile(path.join(process.cwd(), 'data', 'campaigns.json'), 'utf8');
    const tasksData = await fs.readFile(path.join(process.cwd(), 'data', 'tasks.json'), 'utf8');
    const assetsData = await fs.readFile(path.join(process.cwd(), 'data', 'assets.json'), 'utf8');
    
    return {
      campaigns: JSON.parse(campaignsData),
      tasks: JSON.parse(tasksData),
      assets: JSON.parse(assetsData),
    };
  } catch {
    return { campaigns: [], tasks: [], assets: [] };
  }
}

export async function GET() {
  const { campaigns, tasks, assets } = await readData();
  
  // Calculate stats
  const activeCampaigns = campaigns.filter((c: any) => c.status === 'live').length;
  const pendingTasks = tasks.filter((t: any) => t.status !== 'done').length;
  
  // Get recent tasks (last 5)
  const recentTasks = tasks
    .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);
  
  return NextResponse.json({
    stats: {
      totalCampaigns: campaigns.length,
      activeCampaigns,
      pendingTasks,
      totalAssets: assets.length,
    },
    recentTasks,
    campaigns,
    tasks,
  });
}
