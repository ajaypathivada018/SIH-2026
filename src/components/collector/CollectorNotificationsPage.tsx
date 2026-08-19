import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Bell,
  CheckCircle2,
  AlertOctagon,
  ShieldAlert,
  Clock,
  CheckCheck,
  Navigation
} from 'lucide-react';

interface CollectorNotif {
  id: string;
  type: 'collection_done' | 'missed' | 'violation_review' | 'route_update';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionTab?: string;
}

export const CollectorNotificationsPage: React.FC = () => {
  const { setActiveTab } = useAuth();

  const [notifications, setNotifications] = useState<CollectorNotif[]>([
    {
      id: 'n-1',
      type: 'route_update',
      title: 'Route 4B Activated — Morning Shift',
      message: '210 properties assigned in Sector 4 & Green Ridge Enclave. GPS route activated at 07:00 AM.',
      timestamp: 'Today, 07:00 AM',
      read: false,
      actionTab: "Today's Route"
    },
    {
      id: 'n-2',
      type: 'violation_review',
      title: 'Violation VIO-2026-9301 Under Review',
      message: 'Violation filed for PROP-12-8098 (Vikram Singh) is being reviewed by Ward 12 Officer K. Verma.',
      timestamp: 'Today, 09:15 AM',
      read: false,
      actionTab: 'Violations'
    },
    {
      id: 'n-3',
      type: 'collection_done',
      title: 'Daily Route Progress Update',
      message: 'You have completed 142 of 210 assigned properties. Current completion rate: 67.6%. Keep going!',
      timestamp: 'Today, 11:00 AM',
      read: true,
      actionTab: 'Collections'
    },
    {
      id: 'n-4',
      type: 'violation_review',
      title: 'Violation VIO-2026-9102 — Fine Issued',
      message: 'Ward Member has issued a ₹500 fine to Arjun Patel (Shop #5) for illegal commercial dumping.',
      timestamp: 'Yesterday, 03:00 PM',
      read: true,
      actionTab: 'Violations'
    },
    {
      id: 'n-5',
      type: 'missed',
      title: 'Missed Stop Flagged: PROP-12-8097',
      message: 'Sunil Mehta (Villa 14, Eco Green Enclave) was not covered during morning shift. Please resolve.',
      timestamp: 'Yesterday, 01:00 PM',
      read: true,
      actionTab: "Today's Route"
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  const getIcon = (type: CollectorNotif['type']) => {
    switch (type) {
      case 'collection_done': return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'missed': return <AlertOctagon className="w-5 h-5 text-red-600" />;
      case 'violation_review': return <ShieldAlert className="w-5 h-5 text-amber-600" />;
      case 'route_update': return <Navigation className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-800 via-indigo-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Bell className="w-4 h-4" />
            <span>Field Operations Alerts</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Notifications</h1>
          <p className="text-blue-100/90 text-sm mt-1">Route updates, violation review statuses, and collection alerts.</p>
        </div>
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

      <div className="space-y-3">
        {notifications.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, read: true } : n));
              if (item.actionTab) setActiveTab(item.actionTab);
            }}
            className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-start space-x-4 ${
              !item.read
                ? 'bg-blue-50/50 border-blue-200 shadow-xs hover:border-blue-300'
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
                  {!item.read && <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />}
                </h4>
                <span className="text-[11px] text-slate-400 font-medium flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{item.timestamp}</span>
                </span>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">{item.message}</p>
              {item.actionTab && (
                <div className="pt-1 text-[11px] font-bold text-blue-700">Open {item.actionTab} →</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
