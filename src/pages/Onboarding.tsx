import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Input, Select, Button } from '../components/ui';
import { User, Phone, Mail, GraduationCap, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export const Onboarding: React.FC = () => {
  const { user, onboard } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(user?.subjects || []);
  const [subjectInput, setSubjectInput] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      branch: user?.branch || 'Computer Science & Engineering',
      year: user?.year || '3rd Year (Junior)',
      phoneNumber: user?.phoneNumber || '',
    },
  });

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
      toast.error('Add Enrolled Courses', {
        description: 'Please add at least one subject you are studying this semester.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const onboardedUser = {
        name: data.name,
        email: data.email,
        branch: data.branch,
        year: data.year,
        subjects: selectedSubjects,
        phoneNumber: data.phoneNumber,
      };

      const success = await onboard(onboardedUser);
      if (success) {
        toast.success('Onboarding Complete!', {
          description: 'Welcome to your CampusFlow workspace!',
        });
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error('Onboarding Failed', {
        description: 'An error occurred while saving your onboarding details.',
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
      <div className="w-full max-w-xl">
        {/* PROGRESS */}
        <div className="flex justify-center mb-8 gap-2.5 items-center">
          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-slate-800 text-brand-600 dark:text-indigo-400 font-bold flex items-center justify-center text-xs">
            1
          </div>
          <div className="w-16 h-1 rounded bg-gradient-to-r from-blue-500 to-indigo-500" />
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center text-xs">
            2
          </div>
        </div>

        {/* ONBOARD CARD */}
        <div className="glass-card border border-white/40 dark:border-white/10 p-8 rounded-3xl shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-brand-50 dark:bg-indigo-950/30 text-brand-600 dark:text-indigo-400 rounded-2xl border border-brand-100/30">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-slate-800 dark:text-slate-100 leading-tight">
                Academic Profile Onboarding
              </h2>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
                Customize your automated experience.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              {...register('name', { required: 'Full Name is required' })}
              label="Full Name"
              placeholder="e.g., Alex Johnson"
              leftIcon={<User className="w-4 h-4" />}
              error={errors.name?.message}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                {...register('branch', { required: 'Branch is required' })}
                label="Department Branch"
                options={branchOptions}
                error={errors.branch?.message}
              />

              <Select
                {...register('year', { required: 'Academic Year is required' })}
                label="Academic Year"
                options={yearOptions}
                error={errors.year?.message}
              />
            </div>

            <Input
              {...register('phoneNumber', {
                required: 'WhatsApp Phone Number is required',
                pattern: {
                  value: /^\+?[1-9]\d{1,14}$/,
                  message: 'Enter full country code, e.g., +11234567890',
                },
              })}
              label="WhatsApp Phone Number"
              placeholder="e.g., +919876543210"
              leftIcon={<Phone className="w-4 h-4" />}
              error={errors.phoneNumber?.message}
            />

            <Input
              {...register('email', {
                required: 'Google Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              label="Google Workspace Email (for Calendar sync)"
              type="email"
              placeholder="e.g., alex.johnson@college.edu"
              leftIcon={<Mail className="w-4 h-4" />}
              error={errors.email?.message}
            />

            {/* Courses / Subjects tagging */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
                Subjects / Semesters Courses Enrolled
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
                  placeholder="e.g., Artificial Intelligence"
                />
                <Button type="button" variant="outline" size="sm" onClick={addSubject}>
                  Add Course
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {selectedSubjects.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-brand-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-blue-100 dark:border-indigo-900/30 animate-fade-in"
                  >
                    {sub}
                    <button
                      type="button"
                      onClick={() => removeSubject(sub)}
                      className="text-brand-400 hover:text-brand-600 cursor-pointer"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
              {selectedSubjects.length === 0 && (
                <span className="text-[11px] text-amber-500 font-semibold pl-0.5">
                  * Add at least 1 course subject.
                </span>
              )}
            </div>

            <Button
              type="submit"
              className="w-full py-3 mt-4 rounded-xl text-sm font-bold"
              isLoading={isLoading}
              rightIcon={<CheckCircle className="w-4.5 h-4.5" />}
            >
              Complete Workspace Setup
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
