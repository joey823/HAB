import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, History, LogOut, Moon, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Layout() {
  const { currentUser, logout } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    return <Outlet />;
  }

  const navItems = [
    { name: '测评首页', path: '/', icon: Home },
    { name: '历史记录', path: '/history', icon: History },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar for desktop, Topbar for mobile */}
      <nav className="bg-white border-b md:border-b-0 md:border-r border-slate-200 w-full md:w-64 flex-shrink-0 flex flex-col">
        <div className="p-4 md:p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="bg-indigo-100 p-2 rounded-xl text-indigo-600">
            <Moon size={24} />
          </div>
          <div>
            <h1 className="font-semibold text-slate-800 text-lg leading-tight">心眠自评</h1>
            <p className="text-xs text-slate-500">睡眠与精神健康</p>
          </div>
        </div>

        <div className="flex-1 py-4 px-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
                  isActive 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <Icon size={18} className={isActive ? "text-indigo-600" : "text-slate-400"} />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-100 hidden md:block">
          <div className="flex items-center gap-3 mb-4">
            {currentUser.photoURL ? (
              <img src={currentUser.photoURL} alt="Avatar" className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-medium">
                {currentUser.displayName?.charAt(0) || 'U'}
              </div>
            )}
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-slate-800 truncate">{currentUser.displayName}</p>
              <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={16} />
            退出登录
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
