import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  ChevronRight,
  LogOut,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export interface SidebarNavItem {
  label: string;
  to?: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}

interface DashboardLayoutProps {
  title: string;
  subtitle?: string;
  navItems: SidebarNavItem[];
  children: React.ReactNode;
}

export function DashboardLayout({
  title,
  subtitle,
  navItems,
  children,
}: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div
      className={`min-h-screen flex ${
        dark ? 'bg-[#0F263A] text-slate-100' : 'bg-[#F4F7FA] text-[#173C5A]'
      }`}
    >
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Fixed / Collapsible Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-68 bg-[#173C5A] text-white flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#246B9E] flex items-center justify-center text-[#D4AF70]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm leading-none">RCCSM ERP</p>
              <p className="text-[10px] text-slate-300 mt-1">Nayagarh, Odisha</p>
            </div>
          </Link>
          <button
            className="lg:hidden p-1 text-slate-300 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const cls = `w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition text-left ${
              item.active
                ? 'bg-[#246B9E] text-white shadow-sm'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`;

            if (item.onClick) {
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    item.onClick?.();
                    setSidebarOpen(false);
                  }}
                  className={cls}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.active && <ChevronRight className="w-4 h-4 text-[#D4AF70]" />}
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.to || '/'}
                onClick={() => setSidebarOpen(false)}
                className={cls}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  {item.label}
                </span>
                {item.active && <ChevronRight className="w-4 h-4 text-[#D4AF70]" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="mb-3 px-2">
            <p className="text-xs font-semibold text-white truncate">
              {user?.firstName || 'Dev'} {user?.lastName || 'User'}
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              {user?.email || 'dev@rccsm.local'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-red-500/20 text-slate-200 hover:text-red-200 text-xs font-semibold transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={`h-16 px-4 sm:px-6 border-b flex items-center justify-between ${
            dark ? 'bg-[#173C5A] border-white/10' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold leading-tight">{title}</h1>
              {subtitle && (
                <p className="text-xs text-slate-500 dark:text-slate-300">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Notification Dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                onBlur={() => setTimeout(() => setNotifOpen(false), 180)}
                className="p-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10 relative"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-[#218C8D] absolute top-1.5 right-1.5" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white dark:bg-[#173C5A] border border-slate-200 dark:border-white/15 shadow-xl p-3 z-50 text-xs space-y-2">
                  <p className="font-bold text-[#173C5A] dark:text-white">Recent Alerts</p>
                  <div className="p-2.5 rounded-lg bg-[#F4F7FA] dark:bg-white/5">
                    <p className="font-semibold">Internal Assessment Schedule Published</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-300">2 hours ago</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#F4F7FA] dark:bg-white/5">
                    <p className="font-semibold">3 New Admission Enquiries Received</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-300">Today</p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10 transition"
              title="Toggle theme"
            >
              {dark ? (
                <Sun className="w-4 h-4 text-[#D4AF70]" />
              ) : (
                <Moon className="w-4 h-4 text-[#273746]" />
              )}
            </button>

            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#218C8D]/15 text-[#218C8D] dark:bg-[#218C8D]/30 dark:text-teal-200">
              {user?.roles.join(', ') || 'DEV_PREVIEW'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
