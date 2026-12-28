import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck, Award, BookOpen, Megaphone, Sparkles, Circle } from 'lucide-react';
import { useSocket } from '../context/SocketContext';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

export const NotificationBell: React.FC = () => {
  const { notifications, unreadCount, isConnected, markRead, markAllRead } = useSocket();
  const { navigate } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const renderIcon = (type: string) => {
    switch (type) {
      case 'CERTIFICATE_ISSUED':
        return <Award size={15} className="text-amber-600 shrink-0" />;
      case 'ANNOUNCEMENT':
        return <Megaphone size={15} className="text-rose-600 shrink-0" />;
      case 'ENROLLMENT':
      case 'ASSESSMENT_GRADED':
        return <BookOpen size={15} className="text-blue-600 shrink-0" />;
      default:
        return <Sparkles size={15} className="text-slate-600 shrink-0" />;
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        aria-label="Open notifications"
        aria-expanded={open}
        className="relative p-2 rounded-xl text-slate-600 dark:text-slate-200 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50/80 dark:hover:bg-orange-500/15 transition-colors duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span
            data-testid="notification-badge"
            className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center shadow-sm"
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications panel"
          className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl z-50 overflow-hidden"
        >
          <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-white">Notifications</span>
              <span
                className={cn(
                  'inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full',
                  isConnected ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'
                )}
              >
                <Circle size={6} className={isConnected ? 'fill-emerald-500 text-emerald-500' : 'fill-slate-400 text-slate-400'} />
                {isConnected ? 'Live' : 'Synced'}
              </span>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => void markAllRead()}
                className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <CheckCheck size={14} /> Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {notifications.length === 0 ? (
              <div className="py-10 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
                No notifications yet. Live enrollment, grading, certificate, and announcement alerts appear here.
              </div>
            ) : (
              notifications.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    void markRead(item.id);
                    if (item.actionUrl) {
                      navigate(item.actionUrl);
                      setOpen(false);
                    }
                  }}
                  className={cn(
                    'w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-orange-50/70 dark:hover:bg-orange-500/10 transition-colors duration-200 cursor-pointer',
                    !item.read && 'bg-orange-50/40 dark:bg-orange-500/10'
                  )}
                >
                  <div className="mt-0.5">{renderIcon(item.type)}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.title}</p>
                      {!item.read && <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">{item.message}</p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
