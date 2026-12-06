import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { taskService } from '../services/taskService';
import { Task, Priority } from '../types';
import { Button, Input, Textarea, Select, Badge, Modal, Loader } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import {
  Search,
  Filter,
  ArrowUpDown,
  Plus,
  Trash2,
  Edit2,
  Calendar,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  Circle,
  HelpCircle,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

export const Tasks: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Search, Filter & Sort states
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'deadline' | 'priority'>('deadline');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 4;

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      subject: '',
      deadline: '',
      reminderTime: '09:00',
      addToCalendar: true,
      description: '',
      priority: 'medium' as Priority,
    },
  });

  const fetchTasks = async () => {
    setIsLoading(true);
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      toast.error('Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const openAddModal = () => {
    setEditingTask(null);
    reset({
      title: '',
      subject: user?.subjects[0] || 'Database Systems',
      deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days from now
      reminderTime: '09:00',
      addToCalendar: true,
      description: '',
      priority: 'medium',
    });
    setIsFormOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    reset({
      title: task.title,
      subject: task.subject,
      deadline: task.deadline,
      reminderTime: task.reminderTime,
      addToCalendar: task.addToCalendar,
      description: task.description,
      priority: task.priority,
    });
    setIsFormOpen(true);
  };

  const onSubmit = async (data: any) => {
    try {
      if (editingTask) {
        // Update
        const updated = await taskService.updateTask(editingTask.id, {
          ...data,
          completed: editingTask.completed,
        });
        setTasks(tasks.map((t) => (t.id === editingTask.id ? updated : t)));
        toast.success('Task updated successfully', {
          description: `"${data.title}" has been modified.`,
        });
      } else {
        // Create
        const created = await taskService.createTask({
          ...data,
          completed: false,
        });
        setTasks([...tasks, created]);
        toast.success('Task created successfully', {
          description: `"${data.title}" is added to your list.`,
        });
      }
      setIsFormOpen(false);
    } catch (err) {
      toast.error('Failed to save task');
    }
  };

  const handleToggleComplete = async (task: Task) => {
    const updatedStatus = !task.completed;
    try {
      const updated = await taskService.updateTask(task.id, { completed: updatedStatus });
      setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
      
      if (updatedStatus) {
        toast.success('Task Completed! 🎉', {
          description: `"${task.title}" was marked as done.`,
        });
      } else {
        toast.info('Task Reopened', {
          description: `"${task.title}" is active again.`,
        });
      }
    } catch (err) {
      toast.error('Failed to update task status');
    }
  };

  const handleDeleteTask = async (id: string, title: string) => {
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
      toast.success('Task deleted', {
        description: `"${title}" has been removed.`,
      });
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  // Filter & Sort logic
  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());
      const matchesSubject = subjectFilter === 'all' || task.subject === subjectFilter;
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && task.completed) ||
        (statusFilter === 'pending' && !task.completed);

      return matchesSearch && matchesSubject && matchesPriority && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'deadline') {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      } else {
        const priorities: Record<Priority, number> = { high: 3, medium: 2, low: 1 };
        return priorities[b.priority] - priorities[a.priority];
      }
    });

  // Pagination logic
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = filteredTasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  const subjectOptions = [
    { value: 'all', label: 'All Course Subjects' },
    ...(user?.subjects.map((sub) => ({ value: sub, label: sub })) || [
      { value: 'Database Systems', label: 'Database Systems' },
      { value: 'Cloud Computing', label: 'Cloud Computing' },
      { value: 'Artificial Intelligence', label: 'Artificial Intelligence' },
    ]),
  ];

  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'low', label: 'Low Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'high', label: 'High Priority' },
  ];

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'pending', label: 'Pending / Active' },
    { value: 'completed', label: 'Completed' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
            Academic Tasks & Reminders
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            Track and modify pending assignments. Auto-sync calendar events and dispatch WhatsApp alerts.
          </p>
        </div>
        <Button onClick={openAddModal} leftIcon={<Plus className="w-4.5 h-4.5" />} className="cursor-pointer">
          Add New Task
        </Button>
      </div>

      {/* FILTER & SEARCH TOOLBAR */}
      <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 placeholder:text-slate-400"
              placeholder="Search assignments..."
            />
          </div>

          {/* Subject Filter */}
          <select
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-sm focus:outline-none text-slate-600 dark:text-slate-300"
          >
            {subjectOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-sm focus:outline-none text-slate-600 dark:text-slate-300"
          >
            {priorityOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Completion Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-sm focus:outline-none text-slate-600 dark:text-slate-300"
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* SORT TOGGLE */}
        <div className="flex items-center gap-3.5 pt-3.5 border-t border-slate-100 dark:border-slate-800/50 text-xs">
          <span className="font-semibold text-slate-400 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" /> Filter Stats: {filteredTasks.length} tasks matched
          </span>
          <div className="ml-auto flex items-center gap-2">
            <span className="font-semibold text-slate-400">Sort By:</span>
            <button
              onClick={() => setSortBy('deadline')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                sortBy === 'deadline'
                  ? 'bg-brand-50 text-brand-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-brand-100/30'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              Deadline Date
            </button>
            <button
              onClick={() => setSortBy('priority')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                sortBy === 'priority'
                  ? 'bg-brand-50 text-brand-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-brand-100/30'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              Priority Rank
            </button>
          </div>
        </div>
      </div>

      {/* TASKS LIST */}
      {isLoading ? (
        <div className="py-12">
          <Loader label="Loading task database..." />
        </div>
      ) : filteredTasks.length === 0 ? (
        /* EMPTY STATE */
        <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center mx-auto text-slate-400">
            <HelpCircle className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-200">
              No tasks match your criteria
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-xs mx-auto">
              Try adjusting your search queries or adding a new custom deadline.
            </p>
          </div>
          <Button size="sm" onClick={openAddModal}>
            Create First Task
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {currentTasks.map((task) => {
            const priorityColors = {
              high: 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30',
              medium: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30',
              low: 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30',
            };

            return (
              <div
                key={task.id}
                className={`glass-card rounded-3xl border p-5 shadow-sm transition-all duration-300 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-5 group ${
                  task.completed
                    ? 'border-slate-200/50 dark:border-slate-800/30 opacity-70 bg-slate-50/10'
                    : 'border-white/20 dark:border-slate-800 hover:border-brand-500/20'
                }`}
              >
                {/* Visual completion stripe */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                  task.completed ? 'bg-slate-300 dark:bg-slate-800' : task.priority === 'high' ? 'bg-rose-500' : task.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                }`} />

                {/* Left Side Info */}
                <div className="flex items-start gap-4 flex-1 min-w-0 pl-1.5">
                  <button
                    onClick={() => handleToggleComplete(task)}
                    className="p-1 rounded-lg text-slate-400 hover:text-brand-600 dark:hover:text-indigo-400 transition-colors mt-0.5 cursor-pointer"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5.5 h-5.5 text-emerald-500" />
                    ) : (
                      <Circle className="w-5.5 h-5.5" />
                    )}
                  </button>

                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className={`text-sm font-bold truncate leading-snug ${
                        task.completed ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'
                      }`}>
                        {task.title}
                      </h4>
                      <Badge variant="secondary" className="text-[10px]">
                        {task.subject}
                      </Badge>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${priorityColors[task.priority]}`}>
                        {task.priority}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {task.description || 'No detailed description.'}
                    </p>

                    <div className="flex flex-wrap items-center gap-3.5 pt-2 text-[11px] font-semibold text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {task.deadline}
                      </span>
                      {task.reminderTime && (
                        <span className="flex items-center gap-1 text-indigo-500 dark:text-indigo-400">
                          <MessageSquare className="w-3.5 h-3.5" /> WhatsApp {task.reminderTime}
                        </span>
                      )}
                      {task.addToCalendar && (
                        <span className="text-emerald-500 font-bold uppercase tracking-wider text-[9px] bg-emerald-50 dark:bg-emerald-950/20 px-1.5 py-0.5 rounded">
                          GCal Synced
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    onClick={() => openEditModal(task)}
                    className="p-2.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 cursor-pointer"
                    title="Edit Task"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task.id, task.title)}
                    className="p-2.5 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50/50 dark:hover:bg-red-950/20 cursor-pointer"
                    title="Delete Task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/50">
              <span className="text-xs font-semibold text-slate-400">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                  className="cursor-pointer"
                >
                  Prev
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  className="cursor-pointer"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* FORM MODAL (ADD / EDIT) */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingTask ? 'Edit Task Assignment' : 'Add New Task Assignment'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            {...register('title', { required: 'Assignment Title is required' })}
            label="Assignment Title"
            placeholder="e.g., Database Assignment 3"
            error={errors.title?.message}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              {...register('subject', { required: 'Subject is required' })}
              label="Subject Course"
              options={user?.subjects.map(s => ({ value: s, label: s })) || [
                { value: 'Database Systems', label: 'Database Systems' },
              ]}
              error={errors.subject?.message}
            />

            <Select
              {...register('priority', { required: 'Priority is required' })}
              label="Task Priority Level"
              options={[
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' },
              ]}
              error={errors.priority?.message}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              {...register('deadline', { required: 'Deadline is required' })}
              label="Submission Deadline Date"
              type="date"
              error={errors.deadline?.message}
            />

            <Input
              {...register('reminderTime', { required: 'Reminder Time is required' })}
              label="WhatsApp Reminder Time"
              type="time"
              error={errors.reminderTime?.message}
            />
          </div>

          {/* Add to Calendar Toggle */}
          <div className="p-3.5 rounded-2xl bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/30 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Sync with Google Calendar</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Automate deadline alert injection on your calendar.</p>
            </div>
            <input
              {...register('addToCalendar')}
              type="checkbox"
              className="w-5 h-5 rounded border-slate-300 dark:border-slate-800 text-brand-600 focus:ring-brand-500/30 cursor-pointer"
            />
          </div>

          <Textarea
            {...register('description')}
            label="Assignment Details / Guidelines"
            placeholder="e.g., Solve normalization exercises 1-5 and submit as PDF."
            error={errors.description?.message}
          />

          <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-800/50">
            <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingTask ? 'Update Assignment' : 'Create Assignment'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
