import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'tasks.json');

async function readTasks() {
  try {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeTasks(tasks: any[]) {
  await fs.writeFile(dataFilePath, JSON.stringify(tasks, null, 2));
}

export async function GET() {
  const tasks = await readTasks();
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const tasks = await readTasks();
  const newTask = await request.json();
  
  const task = {
    id: Date.now().toString(),
    ...newTask,
    createdAt: new Date().toISOString(),
  };
  
  tasks.push(task);
  await writeTasks(tasks);
  
  return NextResponse.json(task, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const tasks = await readTasks();
  const updatedTask = await request.json();
  
  const index = tasks.findIndex((t: any) => t.id === updatedTask.id);
  if (index === -1) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  
  tasks[index] = { ...tasks[index], ...updatedTask };
  await writeTasks(tasks);
  
  return NextResponse.json(tasks[index]);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  if (!id) {
    return NextResponse.json({ error: 'ID required' }, { status: 400 });
  }
  
  const tasks = await readTasks();
  const filteredTasks = tasks.filter((t: any) => t.id !== id);
  await writeTasks(filteredTasks);
  
  return NextResponse.json({ success: true });
}
