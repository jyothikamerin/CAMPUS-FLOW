import api from './api';
import { Task } from '../types';

// Mock/Local Storage utility for tasks
const getLocalTasks = (): Task[] => {
  const tasks = localStorage.getItem('campusflow_tasks');
  if (tasks) return JSON.parse(tasks);
  
  // Return initial mock tasks for first-time use
  const initialTasks: Task[] = [
    {
      id: 'task-1',
      title: 'Database Assignment 3 (Normalization)',
      subject: 'Database Systems',
      deadline: '2026-06-28',
      reminderTime: '18:00',
      addToCalendar: true,
      description: 'Solve and submit the 3NF and BCNF normalization exercises on PDF.',
      priority: 'high',
      completed: false,
    },
    {
      id: 'task-2',
      title: 'Cloud Deployment Lab',
      subject: 'Cloud Computing',
      deadline: '2026-06-30',
      reminderTime: '10:00',
      addToCalendar: true,
      description: 'Deploy an Express app on AWS ECS and verify load balancer settings.',
      priority: 'medium',
      completed: true,
    },
    {
      id: 'task-3',
      title: 'AI Essay on NLP Models',
      subject: 'Artificial Intelligence',
      deadline: '2026-07-02',
      reminderTime: '09:00',
      addToCalendar: false,
      description: 'Write a 1500-word essay comparing GPT architectures and Gemini models.',
      priority: 'low',
      completed: false,
    }
  ];
  localStorage.setItem('campusflow_tasks', JSON.stringify(initialTasks));
  return initialTasks;
};

const saveLocalTasks = (tasks: Task[]) => {
  localStorage.setItem('campusflow_tasks', JSON.stringify(tasks));
};

export const taskService = {
  async getTasks(): Promise<Task[]> {
    try {
      const response = await api.get('/tasks');
      return response.data;
    } catch (error) {
      console.warn('Backend API not available, loading tasks from localStorage.', error);
      return getLocalTasks();
    }
  },

  async createTask(taskData: Omit<Task, 'id'>): Promise<Task> {
    try {
      const response = await api.post('/tasks', taskData);
      return response.data;
    } catch (error) {
      console.warn('Backend API not available, creating task in localStorage.', error);
      const localTasks = getLocalTasks();
      const newTask: Task = {
        ...taskData,
        id: `task-${Date.now()}`,
      };
      saveLocalTasks([...localTasks, newTask]);
      return newTask;
    }
  },

  async updateTask(id: string, taskData: Partial<Task>): Promise<Task> {
    try {
      const response = await api.put(`/tasks/${id}`, taskData);
      return response.data;
    } catch (error) {
      console.warn(`Backend API not available, updating task ${id} in localStorage.`, error);
      const localTasks = getLocalTasks();
      const updatedTasks = localTasks.map((t) => (t.id === id ? { ...t, ...taskData } : t));
      saveLocalTasks(updatedTasks);
      const updatedTask = updatedTasks.find((t) => t.id === id);
      if (!updatedTask) throw new Error('Task not found');
      return updatedTask;
    }
  },

  async deleteTask(id: string): Promise<boolean> {
    try {
      await api.delete(`/tasks/${id}`);
      return true;
    } catch (error) {
      console.warn(`Backend API not available, deleting task ${id} from localStorage.`, error);
      const localTasks = getLocalTasks();
      const filteredTasks = localTasks.filter((t) => t.id !== id);
      saveLocalTasks(filteredTasks);
      return true;
    }
  }
};
