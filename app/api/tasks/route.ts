import { NextRequest, NextResponse } from 'next/server';
import { Task } from '@/lib/types';

// In-memory storage for Vercel serverless (resets on redeploy)
let tasks: Task[] = [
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
    id: '6',
    title: 'Performance analysis Q1',
    description: 'Analyze campaign metrics and prepare report',
    assignedTo: 'performance',
    campaignId: '1',
    status: 'in_progress',
    dueDate: '2024-02-28',
    createdAt: '2024-02-15T10:00:00Z',
  },
];

export async function GET() {
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const newTask = await request.json();
  
  const task: Task = {
    id: Date.now().toString(),
    ...newTask,
    createdAt: new Date().toISOString(),
  };
  
  tasks.push(task);
  
  return NextResponse.json(task, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const updatedTask = await request.json();
  
  const index = tasks.findIndex((t) => t.id === updatedTask.id);
  if (index === -1) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  
  tasks[index] = { ...tasks[index], ...updatedTask };
  
  return NextResponse.json(tasks[index]);
}
