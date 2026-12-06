import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Input, Select, Button } from '../components/ui';
import { User, Mail, Lock, Phone, BookOpen, GraduationCap, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export const Register: React.FC = () => {
  const { register: registerAuth } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [subjectInput, setSubjectInput] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      branch: 'Computer Science & Engineering',
      year: '3rd Year (Junior)',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
    },
  });

  const password = watch('password');

  const addSubject = () => {
    if (subjectInput.trim() && !selectedSubjects.includes(subjectInput.trim())) {
      setSelectedSubjects([...selectedSubjects, subjectInput.trim()]);
      setSubjectInput('');
    }
  };

  const removeSubject = (sub: string) => {
    setSelectedSubjects(selectedSubjects.filter((s) => s !== sub));
  };

  const onSubmit = async (data: any) => {
    if (selectedSubjects.length === 0) {
      toast.error('Subjects Required', {
        description: 'Please add at least one subject you are currently studying.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const success = await registerAuth(
        data.name,
        data.email,
        data.password,
        data.branch,
        data.year,
        selectedSubjects,
        data.phoneNumber
      );

      if (success) {
        toast.success('Account Created!', {
          description: `Welcome to CampusFlow, ${data.name}!`,
        });
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error('Registration Failed', {
        description: 'An unexpected error occurred during account creation.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const branchOptions = [
    { value: 'Computer Science & Engineering', label: 'Computer Science & Engineering' },
    { value: 'Electronics & Communication', label: 'Electronics & Communication' },
    { value: 'Electrical Engineering', label: 'Electrical Engineering' },
    { value: 'Mechanical Engineering', label: 'Mechanical Engineering' },
    { value: 'Civil Engineering', label: 'Civil Engineering' },
    { value: 'Information Technology', label: 'Information Technology' },
  ];

  const yearOptions = [
    { value: '1st Year (Freshman)', label: '1st Year (Freshman)' },
    { value: '2nd Year (Sophomore)', label: '2nd Year (Sophomore)' },
    { value: '3rd Year (Junior)', label: '3rd Year (Junior)' },
    { value: '4th Year (Senior)', label: '4th Year (Senior)' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50/50 dark:bg-slate-950/20 py-12">
      <div className="w-full max-w-2xl">
        {/* LOGO */}
        <div className="flex flex-col items-center gap-2 mb-6 text-center">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h1 className="font-display font-extrabold text-xl tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
            CampusFlow
          </h1>
        </div>

        {/* REGISTER CARD */}
        <div className="glass-card border border-white/40 dark:border-white/10 p-8 rounded-3xl shadow-xl">
          <div className="mb-6">
            <h2 className="font-display font-bold text-xl text-slate-800 dark:text-slate-100">
              Create your Student Account
            </h2>
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">
              Join CampusFlow to automate reminders, generate flashcards, and sync calendars.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <Input
                {...register('name', { required: 'Full Name is required' })}
                label="Full Name"
                placeholder="e.g., Jane Doe"
                leftIcon={<User className="w-4 h-4" />}
                error={errors.name?.message}
              />

              {/* Phone Number (WhatsApp) */}
              <Input
                {...register('phoneNumber', {
                  required: 'Phone Number is required',
                  pattern: {
                    value: /^\+?[1-9]\d{1,14}$/,
                    message: 'Include country code, e.g., +11234567890',
                  },
                })}
                label="Phone Number (WhatsApp with Country Code)"
                placeholder="e.g., +919876543210"
                leftIcon={<Phone className="w-4 h-4" />}
                error={errors.phoneNumber?.message}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Branch */}
              <Select
                {...register('branch', { required: 'Branch is required' })}
                label="Academic Branch / Major"
                options={branchOptions}
                error={errors.branch?.message}
              />

              {/* Academic Year */}
              <Select
                {...register('year', { required: 'Academic Year is required' })}
                label="Current Academic Year"
                options={yearOptions}
                error={errors.year?.message}
              />
            </div>

            {/* Google Email */}
            <Input
              {...register('email', {
                required: 'Google Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              label="Google Email Address"
              type="email"
              placeholder="e.g., janedoe@university.edu"
              leftIcon={<Mail className="w-4 h-4" />}
              error={errors.email?.message}
            />

            {/* Tagged Subjects Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
                Subjects / Courses Enrolled
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={subjectInput}
                  onChange={(e) => setSubjectInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSubject();
                    }
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/40 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 transition-all placeholder:text-slate-400"
                  placeholder="Type subject & press Enter or click Add"
                />
                <Button type="button" variant="outline" size="sm" onClick={addSubject}>
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {selectedSubjects.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-brand-100 dark:border-indigo-900/30"
                  >
                    {sub}
                    <button
                      type="button"
                      onClick={() => removeSubject(sub)}
                      className="text-brand-400 hover:text-brand-600 dark:hover:text-indigo-200 cursor-pointer text-xs"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
              {selectedSubjects.length === 0 && (
                <span className="text-xs text-amber-500 font-medium pl-0.5 mt-1">
                  * Add at least 1 course subject.
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Password */}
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

              {/* Confirm Password */}
              <Input
                {...register('confirmPassword', {
                  required: 'Confirm Password is required',
                  validate: (val) => val === password || 'Passwords do not match',
                })}
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4" />}
                error={errors.confirmPassword?.message}
              />
            </div>

            {/* Create Account Button */}
            <Button
              type="submit"
              className="w-full py-3 rounded-xl text-sm font-bold mt-4"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Create Account & Onboard
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-900 text-center">
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-brand-600 dark:text-indigo-400 hover:underline font-bold"
              >
                Sign in instead
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
