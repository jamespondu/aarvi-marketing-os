import { NextResponse } from 'next/server';

// Sample data (in-memory for Vercel)
const campaigns = [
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

const tasks = [
  {
    id: '6',
    title: 'Performance analysis Q1',
    description: 'Analyze campaign metrics and prepare report',
    assignedTo: 'performance',
    campaignId: '1',
    status: 'in_progress',
    dueDate: '2024-02-28',
    createdAt: '2024-02-15T10:00:00Z',
  },
  {
    id: '5',
    title: 'Create Diwali concept board',
    description: 'Design mood board and initial concepts',
    assignedTo: 'designer',
    campaignId: '4',
    status: 'todo',
    dueDate: '2024-03-01',
    createdAt: '2024-02-10T11:00:00Z',
  },
  {
    id: '3',
    title: 'Photoshoot for summer collection',
    description: 'Organize and conduct product photography',
    assignedTo: 'dop',
    campaignId: '3',
    status: 'in_progress',
    dueDate: '2024-03-15',
    createdAt: '2024-02-01T09:00:00Z',
  },
  {
    id: '4',
    title: 'Set up Facebook ad campaigns',
    description: 'Configure targeting and budgets for wedding campaign',
    assignedTo: 'performance',
    campaignId: '2',
    status: 'todo',
    dueDate: '2024-02-20',
    createdAt: '2024-01-22T16:00:00Z',
  },
  {
    id: '2',
    title: 'Write copy for wedding campaign',
    description: 'Create compelling copy for bridal collection',
    assignedTo: 'copywriter',
    campaignId: '2',
    status: 'review',
    dueDate: '2024-02-05',
    createdAt: '2024-01-20T14:30:00Z',
  },
  {
    id: '1',
    title: 'Design campaign visuals for Valentine\'s Day',
    description: 'Create social media posts and banner designs',
    assignedTo: 'designer',
    campaignId: '1',
    status: 'done',
    dueDate: '2024-01-25',
    createdAt: '2024-01-15T10:00:00Z',
  },
];

const assets = [
  { id: '1', name: 'Valentine Hero Image', type: 'image', campaignId: '1', url: '/assets/valentine-hero.jpg', createdAt: '2024-01-15T10:00:00Z' },
  { id: '2', name: 'Wedding Collection Video', type: 'video', campaignId: '2', url: '/assets/wedding-video.mp4', createdAt: '2024-01-20T14:30:00Z' },
  { id: '3', name: 'Summer Lookbook', type: 'pdf', campaignId: '3', url: '/assets/summer-lookbook.pdf', createdAt: '2024-02-01T09:00:00Z' },
  { id: '4', name: 'Diwali Campaign Assets', type: 'image', campaignId: '4', url: '/assets/diwali-assets.zip', createdAt: '2024-02-10T11:00:00Z' },
];

export async function GET() {
  const stats = {
    totalCampaigns: campaigns.length,
    activeCampaigns: campaigns.filter((c) => ['creative', 'review', 'live'].includes(c.status)).length,
    pendingTasks: tasks.filter((t) => ['todo', 'in_progress'].includes(t.status)).length,
    totalAssets: assets.length,
  };

  return NextResponse.json({
    stats,
    campaigns,
    tasks,
    recentTasks: tasks.slice(0, 5),
  });
}
