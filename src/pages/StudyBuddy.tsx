import React, { useState } from 'react';
import { aiService } from '../services/aiService';
import { Flashcard, QuizQuestion } from '../types';
import { Button, Textarea, Skeleton, Badge } from '../components/ui';
import { BookOpen, Sparkles, RefreshCw, CheckCircle2, XCircle, ArrowLeftRight, HelpCircle, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';

export const StudyBuddy: React.FC = () => {
  const [notesText, setNotesText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'flashcards' | 'quiz'>('flashcards');

  // Generated lists
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);

  // Flip state for flashcards (map of id -> boolean)
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  // Selected quiz choices (map of questionId -> optionIndex)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const sampleNotes = {
    react: `React 19 introduces several major upgrades. First, Server Actions allow client components to invoke asynchronous server operations seamlessly. Second, the useActionState hook simplifies managing transitions and pending states during database writes. Third, the long-awaited React Compiler compiles JSX into optimized, memoized JavaScript structures under the hood, completely eliminating the need for useMemo and useCallback hooks in most codebases. Finally, the new use() hook lets you read promises and contexts conditionally, even inside loops.`,
    db: `A database schema must be normalized to prevent insert, update, and delete anomalies. Second Normal Form (2NF) is achieved if a relation is in 1NF and contains no partial dependencies, meaning every non-prime attribute depends fully on the complete primary key. Third Normal Form (3NF) requires 2NF compliance and the elimination of transitive dependencies. Boyce-Codd Normal Form (BCNF) is a stricter upgrade of 3NF where every determinant in a functional dependency must be a super key.`,
    cloud: `Cloud containerization allows developers to package software applications with all of their code, runtime, system tools, and libraries in a lightweight virtual container. Unlike traditional virtual machines (VMs) which require booting an entire Guest Operating System, Docker containers share the host computer's operating system kernel. This makes containers exponentially faster to boot (milliseconds vs minutes), highly portable, and extremely dense, allowing thousands of containers to run on a single host server.`
  };

  const handleLoadSample = (key: keyof typeof sampleNotes) => {
    setNotesText(sampleNotes[key]);
  };

  const handleGenerateFlashcards = async () => {
    if (!notesText.trim()) {
      toast.error('Lecture Notes Required', {
        description: 'Please paste lecture notes first to extract study decks.',
      });
      return;
    }

    setIsLoading(true);
    setFlashcards([]);
    setQuizQuestions([]);
    setFlippedCards({});
    setQuizAnswers({});
    setActiveTab('flashcards');

    try {
      const cards = await aiService.generateFlashcards(notesText);
      setFlashcards(cards);
      toast.success('Study Deck Extracted! 🌸', {
        description: `Generated ${cards.length} smart study flashcards.`,
      });
    } catch (err) {
      toast.error('Failed to generate study deck');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateQuiz = async () => {
    if (!notesText.trim()) {
      toast.error('Lecture Notes Required', {
        description: 'Please paste lecture notes first to draft an interactive quiz.',
      });
      return;
    }

    setIsLoading(true);
    setFlashcards([]);
    setQuizQuestions([]);
    setFlippedCards({});
    setQuizAnswers({});
    setActiveTab('quiz');

    try {
      const quiz = await aiService.generateQuiz(notesText);
      setQuizQuestions(quiz);
      toast.success('Quiz Drafted Successfully! 📝', {
        description: `Created ${quiz.length} multiple choice challenges.`,
      });
    } catch (err) {
      toast.error('Failed to compile quiz');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (quizAnswers[questionId] !== undefined) return; // Answered already
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));

    const question = quizQuestions.find((q) => q.id === questionId);
    if (question) {
      if (optionIdx === question.correctOptionIndex) {
        toast.success('Correct Answer! 🎉');
      } else {
        toast.error('Incorrect Choice');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* HEADER TITLE */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2">
            AI Study Buddy & Deck Generator
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            Transform lengthy lecture paragraphs or textbook notes into smart flashcards or interactive quizzes. Perfect for active recall revision.
          </p>
        </div>
        <Badge variant="primary" className="h-fit">Active Recall Engine</Badge>
      </div>

      {/* LECTURE NOTES INPUT AREA */}
      <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-3.5">
          <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
            <BookOpen className="w-4.5 h-4.5 text-brand-600 dark:text-indigo-400" />
            Paste Lecture Notes / PDF Texts
          </label>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-semibold text-slate-400">Presets:</span>
            <button
              onClick={() => handleLoadSample('react')}
              className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              React 19
            </button>
            <button
              onClick={() => handleLoadSample('db')}
              className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              Databases
            </button>
            <button
              onClick={() => handleLoadSample('cloud')}
              className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              Cloud Containers
            </button>
          </div>
        </div>

        <Textarea
          value={notesText}
          onChange={(e) => setNotesText(e.target.value)}
          placeholder="Paste paragraphs from study slides, book chapters, research papers, or syllabus definitions..."
          className="min-h-[160px] text-xs font-sans tracking-wide leading-relaxed"
        />

        {/* DOUBLE TRIGGER BUTTONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
          <Button
            onClick={handleGenerateFlashcards}
            className="w-full"
            isLoading={isLoading && activeTab === 'flashcards'}
            variant="outline"
            leftIcon={<ArrowLeftRight className="w-4.5 h-4.5" />}
          >
            Extract Study Flashcards
          </Button>
          <Button
            onClick={handleGenerateQuiz}
            className="w-full"
            isLoading={isLoading && activeTab === 'quiz'}
            leftIcon={<Sparkles className="w-4.5 h-4.5" />}
          >
            Draft Interactive MCQ Quiz
          </Button>
        </div>
      </div>

      {/* RENDER AREA */}
      {isLoading ? (
        /* SKELETON LOADER PANEL */
        <div className="space-y-4">
          <div className="flex gap-4">
            <Skeleton className="w-24 h-8" />
            <Skeleton className="w-24 h-8" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-44 rounded-3xl" />
            <Skeleton className="h-44 rounded-3xl" />
            <Skeleton className="h-44 rounded-3xl" />
          </div>
        </div>
      ) : flashcards.length === 0 && quizQuestions.length === 0 ? (
        /* INITIAL/EMPTY STATE */
        <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center mx-auto text-slate-400">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-200">
              Your study dashboard is empty
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-xs mx-auto">
              Paste standard lecture notes above and hit generate to draft flashcards or mock MCQ exams.
            </p>
          </div>
        </div>
      ) : (
        /* DATA DECK TABS */
        <div className="space-y-6">
          <div className="flex border-b border-slate-200/50 dark:border-slate-800/50">
            <button
              onClick={() => setActiveTab('flashcards')}
              className={`pb-3.5 px-6 font-display font-bold text-sm tracking-wide border-b-2 transition-colors cursor-pointer ${
                activeTab === 'flashcards'
                  ? 'border-brand-500 text-brand-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              Flashcards Deck ({flashcards.length})
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`pb-3.5 px-6 font-display font-bold text-sm tracking-wide border-b-2 transition-colors cursor-pointer ${
                activeTab === 'quiz'
                  ? 'border-brand-500 text-brand-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              Interactive Quiz ({quizQuestions.length})
            </button>
          </div>

          {/* FLASHCARDS INTERFACE */}
          {activeTab === 'flashcards' && flashcards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {flashcards.map((card, index) => {
                const isFlipped = !!flippedCards[card.id];
                return (
                  <div
                    key={card.id}
                    onClick={() => toggleFlip(card.id)}
                    className="h-48 cursor-pointer group perspective"
                  >
                    <div className={`relative w-full h-full duration-500 transform-style preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                      {/* FRONT OF THE CARD (QUESTION) */}
                      <div className="absolute inset-0 w-full h-full rounded-3xl glass-card border border-white/30 dark:border-slate-800/80 p-5 flex flex-col justify-between shadow-sm hover:border-brand-500/30 transition-all backface-hidden">
                        <div className="flex justify-between items-start">
                          <Badge variant="primary" className="text-[9px]">Card #{index + 1}</Badge>
                          <span className="text-[10px] font-mono font-semibold text-slate-400">QUESTION</span>
                        </div>
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-100 tracking-tight text-center leading-relaxed flex-1 flex items-center justify-center px-2">
                          {card.question}
                        </p>
                        <span className="text-[10px] font-bold text-slate-400 text-center animate-pulse block">
                          Click card to flip & reveal
                        </span>
                      </div>

                      {/* BACK OF THE CARD (ANSWER) */}
                      <div className="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-tr from-slate-900 to-indigo-950 p-5 flex flex-col justify-between shadow-lg text-white rotate-y-180 backface-hidden border border-indigo-500/20">
                        <div className="flex justify-between items-start">
                          <Badge variant="success" className="text-[9px]">Evaluated</Badge>
                          <span className="text-[10px] font-mono font-semibold text-indigo-300">EXPLANATION</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-200 leading-relaxed text-center flex-1 flex items-center justify-center px-2 overflow-y-auto">
                          {card.answer}
                        </p>
                        <span className="text-[10px] font-bold text-indigo-400 text-center block">
                          Click card to flip back
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* QUIZ INTERFACE */}
          {activeTab === 'quiz' && quizQuestions.length > 0 && (
            <div className="space-y-6 max-w-2xl mx-auto">
              {quizQuestions.map((q, qIdx) => {
                const selectedOption = quizAnswers[q.id];
                const isAnswered = selectedOption !== undefined;

                return (
                  <div
                    key={q.id}
                    className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm space-y-4"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex gap-2">
                        <span className="text-brand-600 dark:text-indigo-400 font-mono">Q{qIdx + 1}.</span>
                        {q.question}
                      </h4>
                      <Badge variant="info" className="shrink-0 text-[9px]">Single Choice</Badge>
                    </div>

                    <div className="space-y-2 pt-2">
                      {q.options.map((opt, oIdx) => {
                        let btnStyle = 'border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-slate-900/30 hover:bg-slate-50 dark:hover:bg-slate-900/80';
                        let icon = null;

                        if (isAnswered) {
                          if (oIdx === q.correctOptionIndex) {
                            // Correct option style (always highlight green)
                            btnStyle = 'border-emerald-500 bg-emerald-50/10 text-emerald-800 dark:text-emerald-400 font-bold';
                            icon = <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />;
                          } else if (selectedOption === oIdx) {
                            // User selected WRONG option style
                            btnStyle = 'border-rose-500 bg-rose-50/10 text-rose-800 dark:text-rose-400';
                            icon = <XCircle className="w-4 h-4 text-rose-500 shrink-0" />;
                          } else {
                            // Unselected choices when answered
                            btnStyle = 'border-slate-200 dark:border-slate-800 bg-white/10 dark:bg-slate-900/10 opacity-50 cursor-not-allowed';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={isAnswered}
                            onClick={() => handleSelectOption(q.id, oIdx)}
                            className={`w-full text-left text-xs font-semibold px-4 py-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {icon}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Box shown only after answering */}
                    {isAnswered && (
                      <div className="p-4 rounded-2xl bg-indigo-50/30 dark:bg-indigo-950/20 border border-indigo-100/40 dark:border-indigo-900/20 text-xs leading-relaxed slide-up flex items-start gap-3">
                        <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-800 dark:text-slate-200">AI Explanation:</strong>{' '}
                          <span className="text-slate-600 dark:text-slate-400 font-semibold">{q.explanation}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
