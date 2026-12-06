import React, { useState } from 'react';
import { aiService } from '../services/aiService';
import { Notice } from '../types';
import { Button, Textarea, Input, Badge, Loader } from '../components/ui';
import { FileText, Sparkles, Send, Copy, AlertTriangle, Calendar, MessageSquare, Info } from 'lucide-react';
import { toast } from 'sonner';

export const NoticeSummarizer: React.FC = () => {
  const [rawText, setRawText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [summaryResult, setSummaryResult] = useState<Omit<Notice, 'id'> | null>(null);

  // Editable fields for fine-tuning
  const [editTitle, setEditTitle] = useState('');
  const [editDate, setEditDate] = useState('');
  const [bullet1, setBullet1] = useState('');
  const [bullet2, setBullet2] = useState('');
  const [bullet3, setBullet3] = useState('');

  const sampleNotices = {
    exams: `IMPORTANT EXAM ANNOUNCEMENT: Please note that the End Semester Examinations for all 3rd Year (Junior) CSE students will commence on July 5th, 2026. Students are required to clear all outstanding fees at the finance bureau and collect their exam admit cards from the Dean's registrar office before June 30th. No student will be allowed inside the examination hall without their physical admit card and college ID badge. The exam sessions will be held from 10:00 AM to 01:00 PM and 02:00 PM to 05:00 PM. Good luck to all candidates.`,
    hackathon: `CAMPUS CODING HACKATHON 2026: The Computer Science Department is proud to present 'CampusFlow Prototype Hackathon' on July 12th, 2026! Bring your best full-stack React or mobile architectures. Teams of 2 to 4 can register. Over $5,000 in cash prizes will be awarded to top prototypes, plus direct interview slots for summer internships with our cloud sponsors. Register at hackathon.college.edu by July 3rd. Free food, stickers, and continuous server support provided.`,
    holiday: `MEMORANDUM: The Office of the Registrar hereby announces that the entire college campus, including computer laboratories and the general study library, will be strictly closed on July 4th, 2026, in recognition of the National Holiday. There will be no online lectures, and normal office activities are fully suspended. Campus facilities, dining refectories, and residential services will resume on July 5th, 2026, at 07:00 AM.`
  };

  const handleLoadSample = (key: keyof typeof sampleNotices) => {
    setRawText(sampleNotices[key]);
  };

  const handleSummarize = async () => {
    if (!rawText.trim()) {
      toast.error('Notice Content Required', {
        description: 'Please paste or type notice text to summarize.',
      });
      return;
    }

    setIsLoading(true);
    setSummaryResult(null);

    try {
      const result = await aiService.summarizeNotice(rawText);
      setSummaryResult(result);
      
      // Seed editable states
      setEditTitle(result.title);
      setEditDate(result.date);
      setBullet1(result.summary[0] || '');
      setBullet2(result.summary[1] || '');
      setBullet3(result.summary[2] || '');

      toast.success('Notice Summarized!', {
        description: 'AI successfully extracted the event title, date, and core bullets.',
      });
    } catch (err) {
      toast.error('Failed to summarize notice');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBroadcast = () => {
    if (!editTitle) return;

    toast.success('Notice Broadcast Triggered! 📢', {
      description: `Sent via n8n WhatsApp trigger to CSE group: "${editTitle}"`,
    });
    
    if (summaryResult) {
      setSummaryResult({
        ...summaryResult,
        broadcasted: true
      });
    }
  };

  const handleCopySummary = () => {
    const textToCopy = `📢 *${editTitle}* (${editDate})\n\n• ${bullet1}\n• ${bullet2}\n• ${bullet3}`;
    navigator.clipboard.writeText(textToCopy);
    toast.info('Copied to Clipboard', {
      description: 'Formatted notice summary copied to your clipboard.',
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
          AI Notice Summarizer & Broadcast
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          Paste complex PDF announcements, email newsletters, or website posts. Automatically extract dates, core objectives, and broadcast to student WhatsApp chats.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* INPUT PANEL - SPAN 7 */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3.5">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <FileText className="w-4.5 h-4.5 text-brand-600 dark:text-indigo-400" />
                Paste Raw Announcement Text
              </label>
              
              {/* Quick sample loading tags */}
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-semibold text-slate-400">Samples:</span>
                <button
                  onClick={() => handleLoadSample('exams')}
                  className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  Exams
                </button>
                <button
                  onClick={() => handleLoadSample('hackathon')}
                  className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  Hackathon
                </button>
                <button
                  onClick={() => handleLoadSample('holiday')}
                  className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  Holiday
                </button>
              </div>
            </div>

            <Textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste college newsletters, semester circulars, or lengthy WhatsApp forward paragraphs here..."
              className="min-h-[220px] font-sans text-xs tracking-wide leading-relaxed"
            />

            <Button
              onClick={handleSummarize}
              className="w-full mt-4"
              isLoading={isLoading}
              leftIcon={<Sparkles className="w-4.5 h-4.5" />}
            >
              Summarize Announcement
            </Button>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200/40 dark:border-slate-800/20 bg-white/40 dark:bg-slate-950/20 flex gap-3.5 text-xs">
            <Info className="w-5 h-5 text-indigo-500 shrink-0" />
            <p className="font-semibold text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong>n8n Channel Integration:</strong> Broadcasters automatically format the final summary with bullet marks and include an auto-generated calendar event creation link for other students.
            </p>
          </div>
        </div>

        {/* SUMMARY CARD RESULT - SPAN 5 */}
        <div className="lg:col-span-5">
          {isLoading ? (
            <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-8 shadow-sm h-full flex items-center justify-center">
              <Loader label="AI Summarizing notice text..." />
            </div>
          ) : !summaryResult ? (
            /* EMPTY STATE */
            <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-8 shadow-sm h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
              <div className="w-14 h-14 rounded-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-400">
                <Sparkles className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-display font-bold text-md text-slate-700 dark:text-slate-300">
                  Ready for AI Analysis
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mt-1">
                  Once you trigger a summary, the parsed bullet points, event title, and dates will populate here for review before broadcasting.
                </p>
              </div>
            </div>
          ) : (
            /* ANALYSIS CARD */
            <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm space-y-5 slide-up">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-amber-500" />
                  <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                    AI Analysis Result
                  </h3>
                </div>
                <Badge variant={summaryResult.broadcasted ? 'success' : 'info'}>
                  {summaryResult.broadcasted ? 'Broadcasted 📢' : 'Ready'}
                </Badge>
              </div>

              {/* Editable form fields */}
              <div className="space-y-3.5">
                <Input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  label="Extracted Event/Title"
                  placeholder="e.g., Semester Exams Schedule"
                />

                <Input
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  label="Associated Date"
                  placeholder="e.g., 2026-07-05"
                  leftIcon={<Calendar className="w-4 h-4 text-slate-400" />}
                />

                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400 block">
                    AI Core Points (3 Bullets)
                  </label>
                  
                  <div className="relative flex items-start gap-2">
                    <span className="text-brand-500 font-bold mt-2.5 text-xs">•</span>
                    <textarea
                      value={bullet1}
                      onChange={(e) => setBullet1(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/30 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-500/30"
                      rows={2}
                    />
                  </div>

                  <div className="relative flex items-start gap-2">
                    <span className="text-brand-500 font-bold mt-2.5 text-xs">•</span>
                    <textarea
                      value={bullet2}
                      onChange={(e) => setBullet2(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/30 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-500/30"
                      rows={2}
                    />
                  </div>

                  <div className="relative flex items-start gap-2">
                    <span className="text-brand-500 font-bold mt-2.5 text-xs">•</span>
                    <textarea
                      value={bullet3}
                      onChange={(e) => setBullet3(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/30 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-500/30"
                      rows={2}
                    />
                  </div>
                </div>
              </div>

              {/* ACTION TRIGGER BUTTONS */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800/50">
                <Button
                  variant="outline"
                  onClick={handleCopySummary}
                  leftIcon={<Copy className="w-4 h-4" />}
                >
                  Copy Summary
                </Button>
                <Button
                  onClick={handleBroadcast}
                  leftIcon={<Send className="w-4 h-4" />}
                >
                  Broadcast Notice
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
