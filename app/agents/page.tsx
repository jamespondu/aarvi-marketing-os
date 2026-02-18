'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Agent, Task, Campaign, AGENTS, TASK_STATUSES } from '@/lib/types';
import { User, CheckSquare, Calendar } from 'lucide-react';

export default function AgentsPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [open, setOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    campaignId: '',
    status: 'todo',
    dueDate: '',
  });

  useEffect(() => {
    fetchTasks();
    fetchCampaigns();
  }, []);

  const fetchTasks = () => {
    fetch('/api/tasks')
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const fetchCampaigns = () => {
    fetch('/api/campaigns')
      .then((res) => res.json())
      .then((data) => {
        setCampaigns(data);
      });
  };

  const handleDelegate = (agent: Agent) => {
    setSelectedAgent(agent);
    setNewTask({
      title: '',
      description: '',
      assignedTo: agent.id,
      campaignId: '',
      status: 'todo',
      dueDate: '',
    });
    setOpen(true);
  };

  const handleCreate = async () => {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask),
    });

    if (response.ok) {
      setOpen(false);
      setNewTask({
        title: '',
        description: '',
        assignedTo: '',
        campaignId: '',
        status: 'todo',
        dueDate: '',
      });
      fetchTasks();
    }
  };

  const getAgentTasks = (agentId: string) => {
    return tasks.filter((t) => t.assignedTo === agentId && t.status !== 'done');
  };

  const getStatusColor = (status: string) => {
    const statusConfig = TASK_STATUSES.find((s) => s.value === status);
    return statusConfig?.color || '#6B7280';
  };

  const getStatusLabel = (status: string) => {
    const statusConfig = TASK_STATUSES.find((s) => s.value === status);
    return statusConfig?.label || status;
  };

  const getCampaignName = (campaignId: string) => {
    return campaigns.find((c) => c.id === campaignId)?.name || 'Unknown';
  };

  if (loading) {
    return <div className="flex h-full items-center justify-center">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Team Agents</h1>
        <p className="text-gray-500">Meet your marketing team</p>
      </div>

      {/* Agents Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {AGENTS.map((agent) => {
          const agentTasks = getAgentTasks(agent.id);
          
          return (
            <Card key={agent.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-14 w-14" style={{ backgroundColor: agent.color }}>
                      <AvatarFallback className="text-white text-lg font-semibold">
                        {agent.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{agent.name}</CardTitle>
                      <p className="text-sm text-gray-500">{agent.role}</p>
                    </div>
                  </div>
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: agent.color }}
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">{agent.description}</p>
                
                {/* Active Tasks */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="text-sm font-medium flex items-center gap-2">
                      <CheckSquare className="h-4 w-4" />
                      Active Tasks ({agentTasks.length})
                    </h4>
                  </div>
                  <div className="space-y-2">
                    {agentTasks.slice(0, 3).map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center justify-between rounded-lg bg-gray-50 p-2 text-sm"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="truncate font-medium">{task.title}</p>
                          <p className="text-xs text-gray-500 truncate">
                            {getCampaignName(task.campaignId)}
                          </p>
                        </div>
                        <Badge
                          className="ml-2 text-xs"
                          style={{
                            backgroundColor: getStatusColor(task.status),
                            color: 'white',
                          }}
                        >
                          {getStatusLabel(task.status)}
                        </Badge>
                      </div>
                    ))}
                    {agentTasks.length === 0 && (
                      <p className="text-sm text-gray-400 italic">No active tasks</p>
                    )}
                    {agentTasks.length > 3 && (
                      <p className="text-xs text-gray-400 text-center">
                        +{agentTasks.length - 3} more tasks
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => handleDelegate(agent)}
                  className="w-full"
                  style={{ backgroundColor: agent.color }}
                >
                  <User className="mr-2 h-4 w-4" />
                  Delegate Task
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Delegate Task Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              Delegate Task to {selectedAgent?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Task Title</label>
              <Input
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task title"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <Textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Enter task description"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Campaign</label>
              <Select
                value={newTask.campaignId}
                onValueChange={(value) => setNewTask({ ...newTask, campaignId: value })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select campaign" />
                </SelectTrigger>
                <SelectContent>
                  {campaigns.map((campaign) => (
                    <SelectItem key={campaign.id} value={campaign.id}>
                      {campaign.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Due Date</label>
              <Input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                className="mt-1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              className="text-white"
              style={{ backgroundColor: selectedAgent?.color }}
              disabled={!newTask.title || !newTask.campaignId}
            >
              Delegate Task
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
