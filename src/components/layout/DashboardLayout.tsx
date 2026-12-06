import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import {
  LayoutDashboard,
  CheckSquare,
  FileText,
  BookOpen,
  Zap,
  User,
  LogOut,
  Menu,
  X,
  Bell,
  Sun,
  Moon,
  ChevronRight,
  GraduationCap
} from 'lucide-react';
import { Button } from '../ui';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Demo notifications matching other pages
  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: 'Calendar Sync Succeeded',
      description: 'Exam preparation calendar events synced to Google Calendar.',
      time: '5m ago',
      unread: true,
    },
    {
      id: 'n-2',
      title: 'WhatsApp Reminder Sent',
      description: 'Auto-reminder sent for "Database Assignment 3".',
      time: '1h ago',
      unread: true,
    },
    {
      id: 'n-3',
      title: 'New Notice Summarized',
      description: '"CampusFlow Coding Hackathon 2026" notice parsed.',
      time: '2h ago',
      unread: false,
    },
  ]);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
    { name: 'Notice Summarizer', path: '/notice-summarizer', icon: FileText },
    { name: 'Study Buddy', path: '/study-buddy', icon: BookOpen },
    { name: 'My Automations', path: '/automations', icon: Zap },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const currentRouteName = navItems.find((item) => item.path === location.pathname)?.name || 'CampusFlow';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, unread: false })));
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans transition-colors duration-200">
      {/* SIDEBAR FOR DESKTOP */}
      <aside className="hidden md:flex flex-col w-64 glass-card border-r border-slate-200/50 dark:border-slate-800/50 h-screen sticky top-0 z-30">
        {/* LOGO AREA */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-200/30 dark:border-slate-800/30">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg leading-tight tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
              CampusFlow
            </h1>
            <span className="text-[10px] font-mono font-medium text-slate-400 tracking-wider uppercase">
              Student OS
            </span>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide transition-all duration-200 group relative cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500/10 to-indigo-500/10 text-brand-600 dark:text-indigo-400 border border-brand-500/10'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 hover:text-slate-950 dark:hover:text-slate-200 border border-transparent'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? 'text-brand-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                {item.name}
                {isActive && (
                  <span className="absolute right-4 w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-indigo-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* USER PROFILE INFO */}
        <div className="p-4 border-t border-slate-200/30 dark:border-slate-800/30 bg-slate-50/20 dark:bg-slate-950/10">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div 
              onClick={() => navigate('/profile')} 
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 dark:from-slate-800 dark:to-slate-700 border border-indigo-200/30 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold font-display cursor-pointer overflow-hidden text-sm"
            >
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'ST'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate leading-snug">
                {user?.name || 'Academic Student'}
              </p>
              <p className="text-[10px] font-medium text-slate-400 truncate tracking-wide leading-none">
                {user?.branch ? user.branch.split(' ')[0] : 'CSE'} • {user?.year?.split(' ')[0] || '3rd Year'}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50/50 dark:hover:bg-red-950/10 hover:text-red-600 transition-colors cursor-pointer border border-transparent hover:border-red-500/10"
          >
            <LogOut className="w-4 h-4" />
            Logout Account
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 glass-card border-b border-slate-200/50 dark:border-slate-800/50 sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
            <GraduationCap className="w-4.5 h-4.5" />
          </div>
          <h1 className="font-display font-bold text-md leading-tight tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
            CampusFlow
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all cursor-pointer border border-transparent"
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-indigo-500" />}
          </button>

          {/* Hamburger menu */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative w-72 max-w-[80vw] bg-white dark:bg-slate-950 h-full flex flex-col p-6 shadow-2xl slide-up border-r border-slate-200/50 dark:border-slate-800/50 z-10">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-900 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                  <GraduationCap className="w-4.5 h-4.5" />
                </div>
                <h1 className="font-display font-bold text-md bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                  CampusFlow
                </h1>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation links */}
            <nav className="flex-1 flex flex-col gap-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      navigate(item.path);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-blue-50 dark:bg-slate-900 text-brand-600 dark:text-indigo-400'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </button>
                );
              })}
            </nav>

            {/* Bottom user profile */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-900 mt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-slate-800 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold font-display text-sm">
                  {user?.name ? user.name.slice(0, 2).toUpperCase() : 'ST'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{user?.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/10 rounded-xl"
              >
                <LogOut className="w-4 h-4" />
                Logout Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* DESKTOP TOP BAR */}
        <header className="hidden md:flex items-center justify-between px-8 py-5 border-b border-slate-200/20 dark:border-slate-800/20 glass-card sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-bold text-xl text-slate-800 dark:text-slate-100 tracking-tight">
              {currentRouteName}
            </h2>
          </div>

          <div className="flex items-center gap-5">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:shadow-sm transition-all cursor-pointer"
              title="Toggle Light/Dark Theme"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-400 animate-pulse" /> : <Moon className="w-4.5 h-4.5 text-indigo-600" />}
            </button>

            {/* Notifications panel toggle */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:shadow-sm transition-all relative cursor-pointer"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[9px] font-bold text-white flex items-center justify-center border border-white dark:border-slate-900">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown Panel */}
              {isNotificationsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
                  <div className="absolute right-0 mt-3 w-80 rounded-2xl glass-card border border-white/20 dark:border-slate-800 shadow-2xl p-4 z-50 slide-up">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800/50">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                        Recent Logs
                      </p>
                      {unreadCount > 0 && (
                        <button
                          onClick={handleMarkAllRead}
                          className="text-[10px] font-semibold text-brand-600 dark:text-indigo-400 hover:underline cursor-pointer"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="text-xs text-slate-400 text-center py-4">No new notifications</p>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-2.5 rounded-xl transition-all border ${
                              n.unread
                                ? 'bg-blue-50/35 dark:bg-indigo-950/20 border-blue-100/30 dark:border-indigo-900/20'
                                : 'border-transparent'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-1">
                              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                                {n.title}
                              </h4>
                              <span className="text-[9px] font-medium text-slate-400 whitespace-nowrap">
                                {n.time}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-snug">
                              {n.description}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile pill */}
            <div 
              onClick={() => navigate('/profile')} 
              className="flex items-center gap-2.5 pl-2.5 py-1 pr-1.5 rounded-2xl border border-slate-200/30 dark:border-slate-800/30 hover:border-brand-500/20 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-pointer group"
            >
              <div className="text-right">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-brand-600 dark:group-hover:text-indigo-400 transition-colors">
                  {user?.name ? user.name.split(' ')[0] : 'Academic Student'}
                </p>
                <p className="text-[9px] font-mono text-slate-400 leading-none mt-0.5">
                  {user?.branch ? user.branch.slice(0, 10) + '...' : 'CSE Dept'}
                </p>
              </div>
              <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-tr from-blue-100 to-indigo-100 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold font-display text-xs">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'ST'}
              </div>
            </div>
          </div>
        </header>

        {/* PAGES AREA */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
