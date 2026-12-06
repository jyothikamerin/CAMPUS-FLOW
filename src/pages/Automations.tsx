import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button, Badge } from '../components/ui';
import {
  Zap,
  Play,
  CheckCircle,
  XCircle,
  Loader2,
  Calendar,
  MessageSquare,
  Clock,
  ExternalLink,
  Sliders,
  Terminal,
  Server
} from 'lucide-react';
import { toast } from 'sonner';

interface WorkflowLog {
  id: string;
  name: string;
  trigger: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  time: string;
  logMessage: string;
  type: 'calendar' | 'whatsapp' | 'system';
}

export const Automations: React.FC = () => {
  const { user } = useAuth();
  
  // Active settings state
  const [remindersOn, setRemindersOn] = useState(true);
  const [calendarSyncOn, setCalendarSyncOn] = useState(true);
  const [noticeBroadcasterOn, setNoticeBroadcasterOn] = useState(false);

  // Simulated live execution logs
  const [logs, setLogs] = useState<WorkflowLog[]>([
    {
      id: 'log-1',
      name: 'Google Calendar Event Sync',
      trigger: 'Task deadline created',
      status: 'success',
      time: '10 mins ago',
      logMessage: 'Successfully created Google Calendar entry for "Database Assignment 3" due 2026-06-28.',
      type: 'calendar',
    },
    {
      id: 'log-2',
      name: 'WhatsApp Dispatcher',
      trigger: 'WhatsApp schedule trigger',
      status: 'success',
      time: '1 hour ago',
      logMessage: 'Dispatched automated reminder text alert to student WhatsApp number.',
      type: 'whatsapp',
    },
    {
      id: 'log-3',
      name: 'Notice Broadcast Router',
      trigger: 'Notice Summarizer broadcast button',
      status: 'success',
      time: '3 hours ago',
      logMessage: 'Summarized circular successfully published as Markdown to class group.',
      type: 'whatsapp',
    },
    {
      id: 'log-4',
      name: 'Google Workspace Token Auth',
      trigger: 'Hourly connection check',
      status: 'failed',
      time: 'Yesterday',
      logMessage: 'Auth check failed: Refresh token expired. Recovered automatically using cached credentials.',
      type: 'system',
    },
  ]);

  const [isExecuting, setIsExecuting] = useState(false);
  const [executionConsole, setExecutionConsole] = useState<string[]>([]);

  const handleTriggerWorkflow = async () => {
    setIsExecuting(true);
    setExecutionConsole([
      'Initializing n8n webhook listener...',
      'POST /webhook/sync-campusflow [PENDING]',
      'Fetching pending database tasks...',
    ]);

    await new Promise((resolve) => setTimeout(resolve, 800));
    setExecutionConsole((prev) => [
      ...prev,
      'Found 3 active tasks inside client state.',
      'Connecting to Google Calendar v3 API...',
      'Injecting calendars: [Database Assignment 3, Cloud Deployment Lab]',
    ]);

    await new Promise((resolve) => setTimeout(resolve, 1000));
    setExecutionConsole((prev) => [
      ...prev,
      'Syncing WhatsApp Reminder queues...',
      'Dispatched test ping to +91 98765 43210',
      'Webhook completed: 200 OK.',
    ]);

    setIsExecuting(false);
    toast.success('n8n Workflow Synced', {
      description: 'Your workspace items are fully synchronized.',
    });

    // Append new success log
    const newLog: WorkflowLog = {
      id: `log-${Date.now()}`,
      name: 'Manual Workspace Force-Sync',
      trigger: 'Manual dashboard action',
      status: 'success',
      time: 'Just now',
      logMessage: 'Full calendar database re-index completed. Sync triggers fired for WhatsApp.',
      type: 'calendar',
    };
    setLogs([newLog, ...logs]);
  };

  const statusColors = {
    pending: 'bg-amber-50 text-amber-700 border-amber-200/50 dark:bg-amber-950/20 dark:text-amber-400',
    running: 'bg-blue-50 text-blue-700 border-blue-200/50 dark:bg-blue-950/20 dark:text-blue-400 animate-pulse',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200/50 dark:bg-emerald-950/20 dark:text-emerald-400',
    failed: 'bg-red-50 text-red-700 border-red-200/50 dark:bg-red-950/20 dark:text-red-400',
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
          n8n Workflow Automations
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          Monitor your background integrations. Connect your calendar and WhatsApp number directly with local triggers and Webhook loops.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* TIMELINE UI & RUN - SPAN 8 */}
        <div className="lg:col-span-8 space-y-6">
          {/* LOGS TABLE / FEED */}
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm">
            <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-5">
              Live Automation Execution Feed
            </h3>

            <div className="space-y-6 relative before:absolute before:inset-y-1 before:left-[17px] before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
              {logs.map((log) => (
                <div key={log.id} className="flex gap-4 relative">
                  {/* Timeline Badge icon */}
                  <div className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 z-10 ${
                    log.status === 'success'
                      ? 'bg-emerald-50 border-emerald-100 text-emerald-500 dark:bg-emerald-950/50 dark:border-emerald-900/30'
                      : log.status === 'failed'
                      ? 'bg-rose-50 border-rose-100 text-rose-500 dark:bg-rose-950/50 dark:border-rose-900/30'
                      : 'bg-amber-50 border-amber-100 text-amber-500 dark:bg-amber-950/50 dark:border-amber-900/30'
                  }`}>
                    {log.type === 'calendar' ? (
                      <Calendar className="w-4 h-4" />
                    ) : log.type === 'whatsapp' ? (
                      <MessageSquare className="w-4 h-4" />
                    ) : (
                      <Server className="w-4 h-4" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 bg-white/30 dark:bg-slate-900/10 p-4 rounded-2xl border border-slate-100/50 dark:border-slate-800/50">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {log.name}
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColors[log.status]}`}>
                          {log.status}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {log.time}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-2">
                      {log.logMessage}
                    </p>
                    <div className="text-[10px] font-semibold text-slate-400 mt-2 flex items-center gap-1.5">
                      <Clock className="w-3 h-3" /> Trigger source: {log.trigger}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CONTROLS & TESTER - SPAN 4 */}
        <div className="lg:col-span-4 space-y-6">
          {/* AUTOMATION ACTIVE TOGGLES */}
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/50">
              <Sliders className="w-5 h-5 text-brand-600 dark:text-indigo-400" />
              <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                Trigger Settings
              </h3>
            </div>

            <div className="space-y-4">
              {/* WhatsApp reminders */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">WhatsApp Reminders</p>
                  <p className="text-[10px] text-slate-400 leading-snug mt-0.5">Send alerts to {user?.phoneNumber || '+91 98765 43210'}</p>
                </div>
                <input
                  type="checkbox"
                  checked={remindersOn}
                  onChange={() => setRemindersOn(!remindersOn)}
                  className="w-9 h-5 rounded-full bg-slate-200 checked:bg-brand-500 appearance-none relative cursor-pointer outline-none transition-all after:w-4 after:h-4 after:rounded-full after:bg-white after:absolute after:top-0.5 after:left-0.5 after:transition-all checked:after:translate-x-4"
                />
              </div>

              {/* Google calendar sync */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Google Calendar Sync</p>
                  <p className="text-[10px] text-slate-400 leading-snug mt-0.5">Sync deadlines to {user?.email || 'student@college.edu'}</p>
                </div>
                <input
                  type="checkbox"
                  checked={calendarSyncOn}
                  onChange={() => setCalendarSyncOn(!calendarSyncOn)}
                  className="w-9 h-5 rounded-full bg-slate-200 checked:bg-brand-500 appearance-none relative cursor-pointer outline-none transition-all after:w-4 after:h-4 after:rounded-full after:bg-white after:absolute after:top-0.5 after:left-0.5 after:transition-all checked:after:translate-x-4"
                />
              </div>

              {/* Auto Notice Summarizer */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Notice Auto-Broadcaster</p>
                  <p className="text-[10px] text-slate-400 leading-snug mt-0.5">Automate broadcasts without approval locks</p>
                </div>
                <input
                  type="checkbox"
                  checked={noticeBroadcasterOn}
                  onChange={() => setNoticeBroadcasterOn(!noticeBroadcasterOn)}
                  className="w-9 h-5 rounded-full bg-slate-200 checked:bg-brand-500 appearance-none relative cursor-pointer outline-none transition-all after:w-4 after:h-4 after:rounded-full after:bg-white after:absolute after:top-0.5 after:left-0.5 after:transition-all checked:after:translate-x-4"
                />
              </div>
            </div>
          </div>

          {/* SIMULATE WORKFLOW EXECUTION */}
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm space-y-4 bg-slate-950 border-slate-800/80 text-white">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <Terminal className="w-5 h-5 text-indigo-400" />
              <h3 className="font-display font-bold text-sm text-slate-100">
                Trigger Live n8n Loop
              </h3>
            </div>

            <p className="text-xs font-semibold text-slate-400 leading-relaxed">
              Dispatch a mock payload to the n8n webhook listener URL configured in your environment to verify sync paths manually.
            </p>

            {/* Simulated Console Screen */}
            {executionConsole.length > 0 && (
              <div className="p-3 rounded-2xl bg-black border border-slate-800 font-mono text-[10px] text-emerald-400 space-y-1 max-h-40 overflow-y-auto">
                {executionConsole.map((line, lidx) => (
                  <p key={lidx} className="leading-snug">{line}</p>
                ))}
              </div>
            )}

            <Button
              disabled={isExecuting}
              onClick={handleTriggerWorkflow}
              className="w-full text-xs font-bold"
              leftIcon={isExecuting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            >
              {isExecuting ? 'Dispatching Payload...' : 'Trigger Webhook Run'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
