import React, { useState } from 'react';
import type { CitizenNotification } from '../../types/citizen';
import { useAuth } from '../../context/AuthContext';
import {
  Bell,
  CheckCircle2,
  AlertOctagon,
  AlertTriangle,
  ShieldAlert,
  CheckCheck,
  Clock
} from 'lucide-react';


export const NotificationsPage: React.FC = () => {
  const { setActiveTab } = useAuth();
  
  const [notifications, setNotifications] = useState<CitizenNotification[]>([
    {
      id: 'notif-1',
      type: 'collection_completed',
      title: 'Morning Collection Completed',
      message: 'Door-to-door wet waste pickup completed for Green Ridge Flat 402 at 08:30 AM.',
      timestamp: 'Today, 08:30 AM',
      read: false,
      actionTab: 'Collection'
    },
    {
      id: 'notif-2',
      type: 'complaint_update',
      title: 'Complaint TKT-2026-8901 Resolved',
      message: 'Ward 12 Officer K. Verma dispatches special vehicle and marked your ticket as RESOLVED.',
      timestamp: 'Yesterday, 02:30 PM',
      read: false,
      actionTab: 'Complaints'
    },
    {
      id: 'notif-3',
      type: 'fine_imposed',
      title: 'Municipal Violation Notice Issued',
      message: 'Violation #VIO-2026-8901 logged for unsegregated wet/dry waste. Fine of ₹250 generated.',
      timestamp: '10 Aug 2026',
      read: true,
      actionTab: 'Violations & Fines'
    },
    {
      id: 'notif-4',
      type: 'missed_collection',
      title: 'Collection Delay Advisory',
      message: 'Route 4B pickup was delayed due to heavy rain in Ward 12. Backup vehicle dispatched.',
      timestamp: '15 Aug 2026',
      read: true,
      actionTab: 'Collection'
    }
  ]);

  const [filterRead, setFilterRead] = useState<'all' | 'unread'>('all');

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const getIcon = (type: CitizenNotification['type']) => {
    switch (type) {
      case 'collection_completed':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'missed_collection':
        return <AlertOctagon className="w-5 h-5 text-amber-600" />;
      case 'complaint_update':
        return <AlertTriangle className="w-5 h-5 text-blue-600" />;
      case 'violation':
      case 'fine_imposed':
        return <ShieldAlert className="w-5 h-5 text-red-600" />;
    }
  };

  const filteredNotifs = notifications.filter((n) => {
    if (filterRead === 'unread') return !n.read;
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Bell className="w-4 h-4" />
            <span>Citizen Updates Feed</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Notifications
          </h1>
          <p className="text-emerald-100/90 text-sm mt-1">
            Real-time alerts for collection status, complaint tickets, and municipal fine notices.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 backdrop-blur-md transition"
            >
              <CheckCheck className="w-4 h-4 text-emerald-400" />
              <span>Mark All Read</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setFilterRead('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              filterRead === 'all'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Alerts ({notifications.length})
          </button>
          <button
            onClick={() => setFilterRead('unread')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              filterRead === 'unread'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>

        <span className="text-xs text-slate-400 font-medium hidden sm:inline">
          Auto-synced with Ward 12 Control Desk
        </span>
      </div>

      {/* Notification Items List */}
      <div className="space-y-3">
        {filteredNotifs.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 text-center text-slate-400 text-xs">
            No notifications matching criteria.
          </div>
        ) : (
          filteredNotifs.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                // mark as read
                setNotifications((prev) =>
                  prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
                );
                if (item.actionTab) {
                  setActiveTab(item.actionTab);
                }
              }}
              className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-start space-x-4 ${
                !item.read
                  ? 'bg-emerald-50/50 border-emerald-200 shadow-xs hover:border-emerald-300'
                  : 'bg-white border-slate-200/80 hover:bg-slate-50'
              }`}
            >
              <div className="p-3 bg-white rounded-2xl shadow-xs border border-slate-100 flex-shrink-0">
                {getIcon(item.type)}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                    <span>{item.title}</span>
                    {!item.read && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    )}
                  </h4>
                  <span className="text-[11px] text-slate-400 font-medium flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{item.timestamp}</span>
                  </span>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed">
                  {item.message}
                </p>

                {item.actionTab && (
                  <div className="pt-2 text-[11px] font-bold text-emerald-700 hover:underline">
                    Open {item.actionTab} Desk →
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
