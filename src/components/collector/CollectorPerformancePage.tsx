import React from 'react';
import {
  BarChart3,
  CheckCircle2,
  AlertOctagon,
  Clock,
  ShieldAlert,
  TrendingUp,
  Award,
  Target
} from 'lucide-react';

export const CollectorPerformancePage: React.FC = () => {
  const stats = {
    totalAssigned: 210,
    completed: 142,
    pending: 65,
    missed: 3,
    violationsReported: 4,
    completionPercentage: 67.6,
    efficiencyGrade: 'B+ (Good)'
  };

  // Past month data for monthly view
  const monthlyData = [
    { date: '01 Aug', assigned: 210, completed: 196, missed: 2, violations: 1 },
    { date: '08 Aug', assigned: 210, completed: 202, missed: 1, violations: 0 },
    { date: '15 Aug', assigned: 210, completed: 185, missed: 4, violations: 2 },
    { date: '19 Aug', assigned: 210, completed: 142, missed: 3, violations: 4 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 via-indigo-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Collector Field Performance Analytics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">My Performance</h1>
          <p className="text-blue-100/90 text-sm mt-1">Route 4B — August 2026 Field Report</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 flex items-center space-x-3">
          <Award className="w-8 h-8 text-amber-300" />
          <div>
            <div className="text-xs text-blue-200 font-medium">Efficiency Grade</div>
            <div className="text-xl font-extrabold text-white">{stats.efficiencyGrade}</div>
          </div>
        </div>
      </div>

      {/* 5 Required Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Assigned</span>
            <Target className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{stats.totalAssigned}</div>
          <div className="text-[11px] text-slate-500">Properties Today</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-600">{stats.completed}</div>
          <div className="text-[11px] text-emerald-700 font-semibold">Door-to-door pickups</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pending</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-600">{stats.pending}</div>
          <div className="text-[11px] text-slate-500">Yet to be collected</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Missed</span>
            <AlertOctagon className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-extrabold text-red-600">{stats.missed}</div>
          <div className="text-[11px] text-slate-500">Unattended stops</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Violations</span>
            <ShieldAlert className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-extrabold text-rose-600">{stats.violationsReported}</div>
          <div className="text-[11px] text-slate-500">Filed for review</div>
        </div>
      </div>

      {/* Completion Progress Meter */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span>Today's Route Completion Progress</span>
          </h3>
          <span className="text-2xl font-extrabold text-blue-600">{stats.completionPercentage}%</span>
        </div>

        <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-all duration-700"
            style={{ width: `${stats.completionPercentage}%` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-4 text-xs pt-2">
          <div className="text-center p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
            <div className="font-extrabold text-emerald-700 text-base">{stats.completed}</div>
            <div className="text-emerald-800 font-medium">Completed</div>
          </div>
          <div className="text-center p-3 bg-amber-50 rounded-2xl border border-amber-100">
            <div className="font-extrabold text-amber-700 text-base">{stats.pending}</div>
            <div className="text-amber-800 font-medium">Remaining</div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-2xl border border-red-100">
            <div className="font-extrabold text-red-700 text-base">{stats.missed}</div>
            <div className="text-red-800 font-medium">Missed</div>
          </div>
        </div>
      </div>

      {/* Weekly Trend Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-base">August Weekly Performance Trend</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Week</th>
                <th className="px-6 py-3">Assigned</th>
                <th className="px-6 py-3">Completed</th>
                <th className="px-6 py-3">Missed</th>
                <th className="px-6 py-3">Violations</th>
                <th className="px-6 py-3">Completion %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {monthlyData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition font-medium">
                  <td className="px-6 py-3 font-bold text-slate-900">{row.date}</td>
                  <td className="px-6 py-3 text-slate-700">{row.assigned}</td>
                  <td className="px-6 py-3">
                    <span className="font-bold text-emerald-700">{row.completed}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`font-bold ${row.missed > 2 ? 'text-red-700' : 'text-slate-600'}`}>{row.missed}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`font-bold ${row.violations > 0 ? 'text-amber-700' : 'text-slate-400'}`}>{row.violations}</span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full rounded-full"
                          style={{ width: `${Math.round((row.completed / row.assigned) * 100)}%` }}
                        />
                      </div>
                      <span className="font-bold text-slate-800">{Math.round((row.completed / row.assigned) * 100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
