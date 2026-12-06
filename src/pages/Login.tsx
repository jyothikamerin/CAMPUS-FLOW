import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Input, Button } from '../components/ui';
import { Mail, Lock, CheckCircle, GraduationCap, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: 'student@campusflow.edu',
      password: 'password123',
      rememberMe: true,
    },
  });

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      const success = await login(data.email, data.password);
      if (success) {
        toast.success('Login Successful!', {
          description: `Welcome back, student!`,
        });
        
        // Check if user has completed onboarding
        const onboardedStatus = localStorage.getItem('campusflow_onboarded');
        if (onboardedStatus === 'false') {
          navigate('/onboarding');
        } else {
          navigate('/dashboard');
        }
      } else {
        toast.error('Authentication Failed', {
          description: 'Please verify your email and password.',
        });
      }
    } catch (err) {
      toast.error('Error Logging In', {
        description: 'An unexpected error occurred during login.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50/50 dark:bg-slate-950/20">
      <div className="w-full max-w-md">
        {/* LOGO */}
        <div className="flex flex-col items-center gap-2 mb-8 text-center animate-fade-in">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-500/20">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-2xl tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
              CampusFlow
            </h1>
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">
              Automated Student Productivity
            </p>
          </div>
        </div>

        {/* LOGIN CARD */}
        <div className="glass-card border border-white/40 dark:border-white/10 p-8 rounded-3xl shadow-xl glow-indigo">
          <div className="mb-6">
            <h2 className="font-display font-bold text-xl text-slate-800 dark:text-slate-100">
              Welcome back
            </h2>
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">
              Sign in to manage your tasks, notices, and smart study buddy.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              label="Google Email"
              type="email"
              placeholder="e.g., student@college.edu"
              leftIcon={<Mail className="w-4 h-4" />}
              error={errors.email?.message}
            />

            <Input
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              label="Password"
              type="password"
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              error={errors.password?.message}
            />

            {/* REMEMBER ME & FORGOT PASSWORD */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 text-slate-500 cursor-pointer select-none font-semibold">
                <input
                  {...register('rememberMe')}
                  type="checkbox"
                  className="rounded border-slate-300 dark:border-slate-800 text-brand-600 focus:ring-brand-500/30 w-4 h-4 cursor-pointer"
                />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => toast.info('Forgot Password Triggered', { description: 'Password reset link sent to registered email.' })}
                className="font-bold text-brand-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            {/* SUBMIT BUTTON */}
            <Button
              type="submit"
              className="w-full py-3 mt-2 rounded-xl text-sm font-bold"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-900 text-center">
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              New to CampusFlow?{' '}
              <Link
                to="/register"
                className="text-brand-600 dark:text-indigo-400 hover:underline font-bold"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>

        {/* DEMO ACCOUNTS HELPER */}
        <div className="mt-4 text-center p-3.5 rounded-2xl border border-slate-200/40 dark:border-slate-800/20 bg-white/40 dark:bg-slate-950/20 backdrop-blur-sm">
          <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Hackathon Review Mode: Click Sign In to log in with preset dummy credentials.
          </p>
        </div>
      </div>
    </div>
  );
};
