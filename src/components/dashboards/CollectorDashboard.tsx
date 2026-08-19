import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Truck,
  CheckCircle2,
  Clock,
  AlertOctagon,
  ShieldAlert,
  Navigation,
  Play,
  Camera,
  Sparkles,
  TrendingUp,
  Target
} from 'lucide-react';


export const CollectorDashboard: React.FC = () => {
  const { user, setActiveTab } = useAuth();

  const stats = {
    assignedToday: 210,
    completed: 142,
    pending: 65,
    missed: 3,
    violationsReported: 4
  };

  const completionPct = Math.round((stats.completed / stats.assignedToday) * 100);

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <Truck className="w-80 h-80 text-blue-300" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Sanitation Field Operations</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Welcome, Collector</h1>
            <p className="text-blue-100/90 text-sm mt-1 max-w-xl">
              Hello <span className="font-semibold text-white">{user?.name}</span>! Managing <span className="underline font-semibold">{user?.assignedRoute || 'Route 4B — Sector 4'}</span> today.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500/30 flex items-center justify-center text-blue-300">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs text-blue-200 font-medium">Assigned Vehicle</div>
              <div className="text-xl font-bold text-white">KA-04-E-1029</div>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Required Collector Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">

        {/* Card 1: Assigned Today */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Assigned Today</span>
            <div className="p-1.5 bg-blue-100 rounded-lg"><Target className="w-4 h-4 text-blue-600" /></div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{stats.assignedToday}</div>
          <p className="text-[11px] text-slate-500 font-medium">Properties on Route 4B</p>
          <button onClick={() => setActiveTab("Today's Route")} className="text-[11px] text-blue-700 font-bold hover:underline">
            View Route →
          </button>
        </div>

        {/* Card 2: Completed */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Completed</span>
            <div className="p-1.5 bg-emerald-100 rounded-lg"><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
          </div>
          <div className="text-2xl font-extrabold text-emerald-600">{stats.completed}</div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${completionPct}%` }} />
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold">{completionPct}% completion rate</p>
        </div>

        {/* Card 3: Pending */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pending</span>
            <div className="p-1.5 bg-amber-100 rounded-lg"><Clock className="w-4 h-4 text-amber-600" /></div>
          </div>
          <div className="text-2xl font-extrabold text-amber-600">{stats.pending}</div>
          <p className="text-[11px] text-slate-500">Properties remaining</p>
          <button onClick={() => setActiveTab("Today's Route")} className="text-[11px] text-amber-700 font-bold hover:underline">
            Continue Route →
          </button>
        </div>

        {/* Card 4: Missed */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Missed</span>
            <div className="p-1.5 bg-red-100 rounded-lg"><AlertOctagon className="w-4 h-4 text-red-600" /></div>
          </div>
          <div className="text-2xl font-extrabold text-red-600">{stats.missed}</div>
          <p className="text-[11px] text-slate-500">Unattended stops</p>
          <button onClick={() => setActiveTab('History')} className="text-[11px] text-red-700 font-bold hover:underline">
            View Log →
          </button>
        </div>

        {/* Card 5: Violations Reported */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Violations</span>
            <div className="p-1.5 bg-rose-100 rounded-lg"><ShieldAlert className="w-4 h-4 text-rose-600" /></div>
          </div>
          <div className="text-2xl font-extrabold text-rose-600">{stats.violationsReported}</div>
          <p className="text-[11px] text-slate-500">Flagged today</p>
          <button onClick={() => setActiveTab('Violations')} className="text-[11px] text-rose-700 font-bold hover:underline">
            Review →
          </button>
        </div>

      </div>

      {/* Today's Route Progress & Quick Action Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Route Completion Overview */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-900 text-base">Route 4B Progress</h3>
            </div>
            <span className="text-2xl font-extrabold text-blue-700">{completionPct}%</span>
          </div>

          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-all"
              style={{ width: `${completionPct}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="text-center p-2.5 bg-emerald-50 rounded-xl border border-emerald-100">
              <div className="font-extrabold text-emerald-700 text-sm">{stats.completed}</div>
              <div className="text-emerald-800">Done</div>
            </div>
            <div className="text-center p-2.5 bg-amber-50 rounded-xl border border-amber-100">
              <div className="font-extrabold text-amber-700 text-sm">{stats.pending}</div>
              <div className="text-amber-800">Pending</div>
            </div>
            <div className="text-center p-2.5 bg-red-50 rounded-xl border border-red-100">
              <div className="font-extrabold text-red-700 text-sm">{stats.missed}</div>
              <div className="text-red-800">Missed</div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab("Today's Route")}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-sm transition"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Open Live Route Map</span>
          </button>
        </div>

        {/* Quick Field Actions */}
        <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xs space-y-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-white text-base">Field Quick Actions</h3>
          </div>

          <div className="space-y-2.5">
            <button
              onClick={() => setActiveTab("Today's Route")}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-blue-600/20 border border-blue-500/30 hover:bg-blue-600/30 transition text-left"
            >
              <div className="flex items-center space-x-3">
                <Navigation className="w-5 h-5 text-blue-400" />
                <div>
                  <div className="text-xs font-bold text-blue-100">Continue Route 4B</div>
                  <div className="text-[11px] text-blue-300">{stats.pending} properties remaining</div>
                </div>
              </div>
              <Play className="w-4 h-4 text-blue-400 fill-current" />
            </button>

            <button
              onClick={() => setActiveTab('Violations')}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-red-600/20 border border-red-500/30 hover:bg-red-600/30 transition text-left"
            >
              <div className="flex items-center space-x-3">
                <ShieldAlert className="w-5 h-5 text-red-400" />
                <div>
                  <div className="text-xs font-bold text-red-100">Review Violations</div>
                  <div className="text-[11px] text-red-300">{stats.violationsReported} pending ward review</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('Collections')}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 hover:bg-emerald-600/30 transition text-left"
            >
              <div className="flex items-center space-x-3">
                <Camera className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="text-xs font-bold text-emerald-100">Collection Log</div>
                  <div className="text-[11px] text-emerald-300">{stats.completed} pickups recorded today</div>
                </div>
              </div>
            </button>
          </div>

          {/* Shift timing */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Morning Shift: 07:00 — 13:00</span>
            <span className="flex items-center space-x-1 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Active</span>
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
