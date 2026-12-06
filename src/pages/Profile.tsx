import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { Student } from '../types';
import { Button, Input, Select, Badge } from '../components/ui';
import { User, Phone, Mail, GraduationCap, Edit3, Save, X, BookOpen, CheckCircle, Shield } from 'lucide-react';
import { toast } from 'sonner';

export const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  
  // Tag subject states
  const [editedSubjects, setEditedSubjects] = useState<string[]>(user?.subjects || []);
  const [subjectInput, setSubjectInput] = useState('');

  const {
    register,
    handleSubmit,
    reset,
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

  const handleStartEdit = () => {
    reset({
      name: user?.name || '',
      email: user?.email || '',
      branch: user?.branch || '',
      year: user?.year || '',
      phoneNumber: user?.phoneNumber || '',
    });
    setEditedSubjects(user?.subjects || []);
    setIsEditing(true);
  };

  const addSubject = () => {
    if (subjectInput.trim() && !editedSubjects.includes(subjectInput.trim())) {
      setEditedSubjects([...editedSubjects, subjectInput.trim()]);
      setSubjectInput('');
    }
  };

  const removeSubject = (sub: string) => {
    setEditedSubjects(editedSubjects.filter((s) => s !== sub));
  };

  const onSubmit = async (data: any) => {
    if (editedSubjects.length === 0) {
      toast.error('Subjects Required', {
        description: 'Please add at least one subject you are currently studying.',
      });
      return;
    }

    try {
      const updatedUser: Student = {
        name: data.name,
        email: data.email,
        branch: data.branch,
        year: data.year,
        subjects: editedSubjects,
        phoneNumber: data.phoneNumber,
      };

      const success = await updateProfile(updatedUser);
      if (success) {
        toast.success('Profile Updated! 💾', {
          description: 'Your new details have been registered inside localStorage.',
        });
        setIsEditing(false);
      }
    } catch (err) {
      toast.error('Failed to update details');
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
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div>
        <h2 className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
          Student Workspace Profile
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          Review and update your contact info, enrolled branch, and registered subjects. This triggers automatic changes inside n8n workflow queues.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* PROFILE OVERVIEW CARD - SPAN 5 */}
        <div className="md:col-span-5 space-y-6">
          <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm text-center relative overflow-hidden">
            {/* Colored top band */}
            <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-r from-blue-600 to-indigo-600" />

            {/* Profile Avatar */}
            <div className="relative mt-8 mb-4 inline-block">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 dark:from-slate-800 dark:to-slate-700 border-4 border-white dark:border-slate-900 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-extrabold font-display text-2xl shadow-md mx-auto">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'ST'}
              </div>
              <Badge variant="success" className="absolute bottom-0 right-1 border-2 border-white dark:border-slate-900">
                Online
              </Badge>
            </div>

            <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
              {user?.name || 'Academic Student'}
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 font-medium">
              {user?.branch}
            </p>

            <div className="flex justify-center gap-1.5 mt-3 flex-wrap">
              <Badge variant="info">{user?.year}</Badge>
              <Badge variant="primary">CSE Member</Badge>
            </div>

            {/* QUICK INFOS */}
            <div className="space-y-3.5 pt-5 border-t border-slate-100 dark:border-slate-800/50 mt-5 text-left text-xs">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block">WHATSAPP REMINDERS RECIPIENT</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{user?.phoneNumber || 'None configured'}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block">GOOGLE CALENDAR SYNC EMAIL</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{user?.email || 'None configured'}</span>
                </div>
              </div>
            </div>

            {/* EDIT PROFILE TRIGGERS */}
            {!isEditing && (
              <Button
                onClick={handleStartEdit}
                className="w-full mt-6"
                variant="outline"
                leftIcon={<Edit3 className="w-4 h-4" />}
              >
                Edit Profile Details
              </Button>
            )}
          </div>

          <div className="p-5 rounded-3xl border border-slate-200/40 dark:border-slate-800/20 bg-white/40 dark:bg-slate-950/20 text-xs space-y-3">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <Shield className="w-4 h-4 text-brand-600 dark:text-indigo-400" /> Security & Sync Access
            </h4>
            <p className="font-semibold text-slate-500 dark:text-slate-400 leading-relaxed">
              Your Google token sync has been verified. Calendar synchronization uses secure OAuth protocol scopes without caching your raw password.
            </p>
          </div>
        </div>

        {/* ACTIVE COURSES OR EDIT FORM PANEL - SPAN 7 */}
        <div className="md:col-span-7">
          {isEditing ? (
            /* EDIT DETAILS FORM PANEL */
            <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm space-y-5 slide-up">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/50">
                <h3 className="font-display font-bold text-md text-slate-800 dark:text-slate-100">
                  Update Workspace Metadata
                </h3>
                <button
                  onClick={() => setIsEditing(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  {...register('name', { required: 'Full Name is required' })}
                  label="Full Name"
                  placeholder="e.g., Jane Doe"
                  leftIcon={<User className="w-4 h-4" />}
                  error={errors.name?.message}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    {...register('branch', { required: 'Branch is required' })}
                    label="Academic Branch"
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
                  label="Google Workspace Sync Email"
                  type="email"
                  placeholder="e.g., jane@college.edu"
                  leftIcon={<Mail className="w-4 h-4" />}
                  error={errors.email?.message}
                />

                {/* Tagged subjects editing */}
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
                      className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/40 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-brand-500/30 transition-all placeholder:text-slate-400"
                      placeholder="Type subject & press Enter"
                    />
                    <Button type="button" variant="outline" size="sm" onClick={addSubject}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {editedSubjects.map((sub) => (
                      <span
                        key={sub}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-brand-100 dark:border-indigo-900/30"
                      >
                        {sub}
                        <button
                          type="button"
                          onClick={() => removeSubject(sub)}
                          className="text-brand-400 hover:text-brand-600 cursor-pointer text-xs"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-3 border-t border-slate-100 dark:border-slate-800/50">
                  <Button type="button" variant="ghost" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" leftIcon={<Save className="w-4.5 h-4.5" />}>
                    Save Changes
                  </Button>
                </div>
              </form>
            </div>
          ) : (
            /* COMPREHENSIVE VIEW METADATA PANELS (ENROLLED COURSES) */
            <div className="glass-card border border-white/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm space-y-6 h-full">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
                  Academic Curriculum Details
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  These subjects shape the options inside task schedulers and the study buddy decks.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user?.subjects.map((sub, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/30 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40 flex items-center gap-3"
                  >
                    <div className="p-2 bg-brand-50 dark:bg-indigo-950/30 text-brand-600 dark:text-indigo-400 rounded-xl">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                        {sub}
                      </p>
                      <span className="text-[10px] text-slate-400">Core Course</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* INTEGRATIONS SYNC STATUS */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800/50">
                <h4 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
                  Connected Platforms
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3.5 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800/30 rounded-2xl text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <strong className="text-slate-700 dark:text-slate-300">n8n Host Engine</strong>
                    </div>
                    <Badge variant="success">Connected</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800/30 rounded-2xl text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <strong className="text-slate-700 dark:text-slate-300">Google Calendar Auth API</strong>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
