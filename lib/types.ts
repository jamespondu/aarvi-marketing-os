export interface Campaign {
  id: string;
  name: string;
  description: string;
  status: 'ideation' | 'creative' | 'review' | 'live';
  startDate: string;
  endDate: string;
  budget: number;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: 'designer' | 'performance' | 'copywriter' | 'dop';
  campaignId: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  dueDate: string;
  createdAt: string;
}

export interface Asset {
  id: string;
  name: string;
  type: 'image' | 'video' | 'pdf';
  campaignId: string;
  url: string;
  createdAt: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  color: string;
  avatar: string;
}

export const AGENTS: Agent[] = [
  {
    id: 'designer',
    name: 'Priya Sharma',
    role: 'Designer',
    description: 'Visual design expert specializing in luxury brand aesthetics and campaign creatives.',
    color: '#8B5CF6',
    avatar: 'PS',
  },
  {
    id: 'performance',
    name: 'Rahul Verma',
    role: 'Performance Marketer',
    description: 'Data-driven marketer focused on ROI optimization and audience targeting.',
    color: '#F59E0B',
    avatar: 'RV',
  },
  {
    id: 'copywriter',
    name: 'Ananya Patel',
    role: 'Copywriter',
    description: 'Storyteller crafting compelling narratives that resonate with jewelry enthusiasts.',
    color: '#10B981',
    avatar: 'AP',
  },
  {
    id: 'dop',
    name: 'Vikram Malhotra',
    role: 'Director of Photography',
    description: 'Visual storyteller capturing the essence and sparkle of fine jewelry.',
    color: '#3B82F6',
    avatar: 'VM',
  },
];

export const CAMPAIGN_STATUSES = [
  { value: 'ideation', label: 'Ideation', color: '#6B7280' },
  { value: 'creative', label: 'Creative', color: '#D4AF37' },
  { value: 'review', label: 'Review', color: '#3B82F6' },
  { value: 'live', label: 'Live', color: '#10B981' },
];

export const TASK_STATUSES = [
  { value: 'todo', label: 'To Do', color: '#6B7280' },
  { value: 'in_progress', label: 'In Progress', color: '#D4AF37' },
  { value: 'review', label: 'Review', color: '#3B82F6' },
  { value: 'done', label: 'Done', color: '#10B981' },
];
