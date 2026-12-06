import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui';
import { HelpCircle, Home, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50/50 dark:bg-slate-950/20">
      <div className="w-full max-w-md text-center space-y-6 slide-up">
        {/* Visual Cue */}
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-rose-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/10 mx-auto">
          <HelpCircle className="w-10 h-10" />
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="font-display font-extrabold text-5xl text-slate-800 dark:text-slate-100 tracking-tight">
            404
          </h1>
          <h2 className="font-display font-bold text-xl text-slate-700 dark:text-slate-200">
            Navigation Lost in Orbit
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mx-auto leading-relaxed">
            The page path you are attempting to visit does not exist or has been shifted in our directory.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            Go Back
          </Button>
          <Button
            onClick={() => navigate('/dashboard')}
            leftIcon={<Home className="w-4 h-4" />}
          >
            Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};
