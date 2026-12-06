import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { taskService } from '../services/taskService';
import { Task } from '../types';
import { Badge, Loader, Skeleton } from '../components/ui';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
import {
  BookOpen,
  Calendar,
  CheckCircle,
  CheckSquare,
  Clock,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Zap,
  Activity,
  ArrowUpRight,
  BellRing
} from 'lucide-react';
import { toast } from 'sonner';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic state for mock automation triggering
  const [automationActive, setAutomationActive] = useState(true);

  // AI Tip pool
  const aiTips = [
    "Your brain is for having ideas, not holding them. Capture 'Normalization Assignment' into Tasks immediately to clear mental bandwidth.",
    "Scheduling a study buddy block for Database Systems on Thursday is 40% more effective than reviewing solo on Friday night.",
    "Pro Tip: n8n automatically checks your Google Workspace Classroom for new notices at 8:00 AM and triggers your WhatsApp broadcast.",
    "Studying in 25-minute Pomodoro intervals followed by 5-minute active stretching resets your cognitive fatigue index by 15%.",
  ];
  
  const [currentTip, setCurrentTip] = useState(aiTips[0]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const fetchedTasks = await taskService.getTasks();
        setTasks(fetchedTasks);
        // Set dynamic tip based on tasks
        if (fetchedTasks.some(t => t.priority === 'high' && !t.completed)) {
          setCurrentTip(aiTips[0]);
        } else {
          setCurrentTip(aiTips[2]);
        }
      } catch (err) {
        console.error('Error fetching dashboard tasks:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // Today's schedule based on branches
  const demoSchedules: Record<string, { time: string; course: string; room: string; type: string }[]> = {
    'Computer Science & Engineering': [
      { time: '09:00 AM - 10:30 AM', course: 'Database Systems (Lecture)', room: 'Seminar Hall 3', type: 'lecture' },
      { time: '11:00 AM - 12:30 PM', course: 'Artificial Intelligence (Lecture)', room: 'Lab 4', type: 'lab' },
      { time: '02:00 PM - 03:30 PM', course: 'Cloud Computing (Practical)', room: 'AWS Virtual Sandbox', type: 'practical' },
    ],
    'Electronics & Communication': [
      { time: '09:30 AM - 11:00 AM', course: 'Digital Signal Processing', room: 'Block B Room 102', type: 'lecture' },
      { time: '11:30 AM - 01:00 PM', course: 'Embedded Systems Lab', room: 'Lab 2', type: 'lab' },
    ],
  };

  const todaySchedule = demoSchedules[user?.branch || 'Computer Science & Engineering'] || demoSchedules['Computer Science & Engineering'];

  // Calculate task statistics
  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const chartData = [
    { name: 'Completed', value: completedTasks.length, color: '#10b981' },
    { name: 'Pending', value: pendingTasks.length, color: '#6366f1' },
  ];

  const barChartData = [
    { name: 'DB Systems', Pending: tasks.filter(t => t.subject === 'Database Systems' && !t.completed).length, Completed: tasks.filter(t => t.subject === 'Database Systems' && t.completed).length },
    { name: 'Cloud Comp', Pending: tasks.filter(t => t.subject === 'Cloud Computing' && !t.completed).length, Completed: tasks.filter(t => t.subject === 'Cloud Computing' && t.completed).length },
    { name: 'AI Topics', Pending: tasks.filter(t => t.subject === 'Artificial Intelligence' && !t.completed).length, Completed: tasks.filter(t => t.subject === 'Artificial Intelligence' && t.completed).length },
  ];

  // Automation Logs
  const recentWorkflows = [
    { id: 'wf-1', name: 'Google Calendar Event Sync', status: 'success', time: '10 mins ago', desc: 'Synced Database Assignment 3 deadline' },
    { id: 'wf-2', name: 'WhatsApp Broadcast', status: 'success', time: '1 hour ago', desc: 'Alert dispatched to study group' },
    { id: 'wf-3', name: 'Classroom Notice Watcher', status: 'running', time: 'Just now', desc: 'Polling college portal for new announcements' },
  ];

  const handleTriggerSync = () => {
    toast.success('n8n Webhook Dispatched', {
      description: 'Manually triggered full workspace sync to Google Calendar.',
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* HEADER SECTION WITH HERO BANNER */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600/90 to-indigo-700/90 p-6 md:p-8 text-white shadow-xl shadow-indigo-500/10 border border-indigo-500/10">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-blue-100 text-xs font-semibold backdrop-blur-md border border-white/5">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Student Workspace
            </div>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl tracking-tight">
              Hello, {user?.name || 'Academic Student'}!
            </h2>
            <p className="text-sm text-blue-100 font-medium max-w-xl">
              Your automated workspace is online. You have <strong className="text-white underline">{pendingTasks.length} pending assignments</strong> due this week.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-wider text-blue-200 uppercase font-mono">
              Workspace Profile
            </span>
            <div className="text-sm font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              {user?.branch}
            </div>
          </div>
        </div>
        {/* Visual shapes */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* CARD 1: PENDING */}
        <div className="glass-card p-5 rounded-3xl border border-white/20 dark:border-slate-800/80 shadow-sm flex items-center gap-4 group hover:scale-[1.01] transition-transform duration-200">
          <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
            <CheckSquare className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
              Pending Tasks
            </span>
            <span className="text-2xl font-display font-bold text-slate-800 dark:text-slate-100">
              {isLoading ? '...' : pendingTasks.length}
            </span>
          </div>
        </div>

        {/* CARD 2: NEXT DEADLINE */}
        <div className="glass-card p-5 rounded-3xl border border-white/20 dark:border-slate-800/80 shadow-sm flex items-center gap-4 group hover:scale-[1.01] transition-transform duration-200">
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 dark:text-rose-400">
            <Clock className="w-5.5 h-5.5" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
              Next Deadline
            </span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200 block truncate">
              {isLoading ? '...' : pendingTasks[0]?.title || 'All Clear! 🚀'}
            </span>
            {pendingTasks[0] && (
              <span className="text-[10px] font-semibold text-rose-500 dark:text-rose-400 mt-0.5 block">
                {pendingTasks[0].deadline}
              </span>
            )}
          </div>
        </div>

        {/* CARD 3: AUTOMATIONS RUNS */}
        <div className="glass-card p-5 rounded-3xl border border-white/20 dark:border-slate-800/80 shadow-sm flex items-center gap-4 group hover:scale-[1.01] transition-transform duration-200">
          <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 dark:text-amber-400">
            <Zap className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
              Automations Status
            </span>
            <span className="text-2xl font-display font-bold text-slate-800 dark:text-slate-100">
              Active
            </span>
            <span className="text-[9px] font-semibold text-emerald-500 dark:text-emerald-400 block mt-0.5">
              n8n Host Live
            </span>
          </div>
        </div>

        {/* CARD 4: CALENDAR SYNC */}
        <div className="glass-card p-5 rounded-3xl border border-white/20 dark:border-slate-800/80 shadow-sm flex items-center gap-4 group hover:scale-[1.01] transition-transform duration-200">
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 dark:text-emerald-400">
            <Calendar className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
              Google Calendar
            </span>
            <span className="text-2xl font-display font-bold text-slate-800 dark:text-slate-100">
              Synced
            </span>
            <span className="text-[9px] font-semibold text-slate-400 block mt-0.5">
              3 active alerts
            </span>
          </div>
        </div>
      </div>

      {/* MAIN TWO-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN: SCHEDULE & CHART */}
        <div className="lg:col-span-2 space-y-6">
          {/* TODAY'S SCHEDULE */}
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
                  Today's Lectures & Agenda
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  Dynamic class agenda mapped to {user?.branch || 'CSE department'}.
                </p>
              </div>
              <Badge variant="info">Live Schedule</Badge>
            </div>

            <div className="space-y-4">
              {todaySchedule.map((session, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:border-brand-500/20 transition-all duration-200"
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`p-2.5 rounded-xl mt-0.5 ${
                      session.type === 'lecture'
                        ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-600'
                        : session.type === 'lab'
                        ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600'
                        : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600'
                    }`}>
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        {session.course}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {session.room}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700 text-xs">•</span>
                        <span className="text-[10px] font-mono font-medium text-slate-400 uppercase">
                          {session.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <Clock className="w-4 h-4 text-slate-400" />
                    {session.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TASK STATISTICS CHART */}
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
                  Task Completion Ratio & Course Load
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  Visual summary of coursework completion status.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                92% sync uptime
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Pie Chart */}
              <div className="md:col-span-5 h-48 flex items-center justify-center">
                {isLoading ? (
                  <Skeleton className="w-36 h-36 rounded-full" />
                ) : tasks.length === 0 ? (
                  <div className="text-center text-xs text-slate-400">No task data available</div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Legends & text stats */}
              <div className="md:col-span-7 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-500/10">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block">
                      Completed Assignments
                    </span>
                    <span className="text-xl font-display font-bold text-emerald-600 dark:text-emerald-400">
                      {completedTasks.length} tasks
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-indigo-50/40 dark:bg-indigo-950/10 border border-indigo-500/10">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block">
                      Active Deadlines
                    </span>
                    <span className="text-xl font-display font-bold text-indigo-600 dark:text-indigo-400">
                      {pendingTasks.length} tasks
                    </span>
                  </div>
                </div>

                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50/50 dark:bg-slate-900/40 p-3 rounded-2xl">
                  {completedTasks.length >= pendingTasks.length ? (
                    <span>🌟 Awesome job! You have conquered the majority of your weekly load. Keep up the high flow rate.</span>
                  ) : (
                    <span>⏳ Attention: You have some high priority items on your queue. Consider activating the Study Buddy helper.</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: AI TIP, AUTOMATIONS, AND ACTIVITIES */}
        <div className="space-y-6">
          {/* AI TIP OF THE DAY */}
          <div className="relative rounded-3xl p-5 overflow-hidden bg-gradient-to-tr from-indigo-900/10 to-blue-900/10 dark:from-indigo-950/50 dark:to-blue-950/50 border border-indigo-500/20 shadow-md">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-brand-600 dark:text-indigo-400 mb-2">
                <Sparkles className="w-4.5 h-4.5" />
                <h4 className="text-xs font-bold uppercase tracking-widest font-display">
                  AI Flow Tip
                </h4>
              </div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed italic">
                "{currentTip}"
              </p>
              <button
                onClick={() => setCurrentTip(aiTips[Math.floor(Math.random() * aiTips.length)])}
                className="text-[10px] font-bold text-brand-600 dark:text-indigo-400 hover:underline mt-2.5 cursor-pointer block"
              >
                Generate Next Tip &rarr;
              </button>
            </div>
            {/* Ambient decorative glow */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl" />
          </div>

          {/* n8n STATUS CARD */}
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800/50">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-indigo-500" />
                <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                  n8n Automations Host
                </h3>
              </div>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>

            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              Connects Google Calendar syncs and sends automated WhatsApp alerts to <strong className="text-slate-700 dark:text-slate-200">{user?.phoneNumber}</strong>.
            </p>

            <div className="space-y-3">
              {recentWorkflows.map((wf) => (
                <div key={wf.id} className="flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-700 dark:text-slate-200 truncate">{wf.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{wf.desc}</p>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      wf.status === 'success'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400'
                        : 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400'
                    }`}>
                      {wf.status}
                    </span>
                    <span className="text-[9px] text-slate-400 block mt-1">{wf.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleTriggerSync}
              className="w-full text-center text-xs font-bold py-2.5 mt-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer border border-transparent hover:border-slate-200/50"
            >
              Force Sync Workspaces
            </button>
          </div>

          {/* RECENT ACTIONS LOG */}
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-slate-400" />
              <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                Workspace Activity Log
              </h3>
            </div>

            <div className="space-y-4 relative before:absolute before:inset-y-1 before:left-[17px] before:w-0.5 before:bg-slate-100 dark:before:bg-slate-900">
              <div className="flex gap-3 text-xs items-start relative">
                <div className="w-9 h-9 rounded-full bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-500 border border-emerald-100 dark:border-emerald-900/20 z-10">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-700 dark:text-slate-200 leading-snug">Completed Lab Deployment</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">2 hours ago in Cloud Computing</p>
                </div>
              </div>

              <div className="flex gap-3 text-xs items-start relative">
                <div className="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-500 border border-blue-100 dark:border-blue-900/20 z-10">
                  <BellRing className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-700 dark:text-slate-200 leading-snug">Notice summarized successfully</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">4 hours ago by AI Engine</p>
                </div>
              </div>

              <div className="flex gap-3 text-xs items-start relative">
                <div className="w-9 h-9 rounded-full bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-500 border border-indigo-100 dark:border-indigo-900/20 z-10">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-700 dark:text-slate-200 leading-snug">Generated MCQ study deck</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Yesterday • 15 Cards Generated</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
