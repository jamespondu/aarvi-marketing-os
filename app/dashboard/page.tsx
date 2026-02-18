'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Campaign, Task, AGENTS, CAMPAIGN_STATUSES } from '@/lib/types';
import { Megaphone, CheckSquare, FolderOpen, Target, Calendar } from 'lucide-react';

interface DashboardData {
  stats: {
    totalCampaigns: number;
    activeCampaigns: number;
    pendingTasks: number;
    totalAssets: number;
  };
  recentTasks: Task[];
  campaigns: Campaign[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex h-full items-center justify-center">Loading...</div>;
  }

  const stats = [
    {
      title: 'Total Campaigns',
      value: data?.stats.totalCampaigns || 0,
      icon: Megaphone,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Active Campaigns',
      value: data?.stats.activeCampaigns || 0,
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Pending Tasks',
      value: data?.stats.pendingTasks || 0,
      icon: CheckSquare,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
    },
    {
      title: 'Total Assets',
      value: data?.stats.totalAssets || 0,
      icon: FolderOpen,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  const getStatusColor = (status: string) => {
    const statusConfig = CAMPAIGN_STATUSES.find((s) => s.value === status);
    return statusConfig?.color || '#6B7280';
  };

  const getAgentName = (agentId: string) => {
    return AGENTS.find((a) => a.id === agentId)?.name || agentId;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Welcome back to Aarvi Marketing Team</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`rounded-lg ${stat.bgColor} p-3`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Kanban Pipeline */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Campaign Pipeline</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {CAMPAIGN_STATUSES.map((status) => {
            const statusCampaigns = data?.campaigns.filter(
              (c) => c.status === status.value
            ) || [];

            return (
              <div key={status.value} className="rounded-lg bg-gray-100 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-medium" style={{ color: status.color }}>
                    {status.label}
                  </h3>
                  <Badge variant="secondary">{statusCampaigns.length}</Badge>
                </div>
                <div className="space-y-3">
                  {statusCampaigns.map((campaign) => (
                    <Card key={campaign.id} className="cursor-pointer hover:shadow-md">
                      <CardContent className="p-4">
                        <h4 className="font-medium text-gray-900">{campaign.name}</h4>
                        <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                          {campaign.description}
                        </p>
                        <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                          <Calendar className="h-3 w-3" />
                          {new Date(campaign.endDate).toLocaleDateString()}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data?.recentTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <h4 className="font-medium text-gray-900">{task.title}</h4>
                  <p className="text-sm text-gray-500">
                    Assigned to: {getAgentName(task.assignedTo)}
                  </p>
                </div>
                <Badge
                  style={{
                    backgroundColor:
                      task.status === 'done'
                        ? '#10B981'
                        : task.status === 'in_progress'
                        ? '#D4AF37'
                        : task.status === 'review'
                        ? '#3B82F6'
                        : '#6B7280',
                    color: 'white',
                  }}
                >
                  {task.status.replace('_', ' ')}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
