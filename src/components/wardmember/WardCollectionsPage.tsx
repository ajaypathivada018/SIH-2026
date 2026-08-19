import React from 'react';
import { WARD_INFO } from './wardData';
import { Truck, CheckCircle2, Clock, AlertOctagon, Users, TrendingUp } from 'lucide-react';

const collectors = [
  { name: 'Suresh V.', route: 'Route 4A', assigned: 245, completed: 228, missed: 2, violations: 1, efficiency: 93.1 },
  { name: 'Ramesh Kumar S.', route: 'Route 4B', assigned: 210, completed: 142, missed: 3, violations: 4, efficiency: 67.6 },
  { name: 'Mahesh D.', route: 'Route 4C', assigned: 185, completed: 181, missed: 0, violations: 0, efficiency: 97.8 },
  { name: 'Anand R.', route: 'Route 4D', assigned: 220, completed: 213, missed: 1, violations: 1, efficiency: 96.8 },
  { name: 'Kiran S.', route: 'Route 4E', assigned: 300, completed: 275, missed: 5, violations: 2, efficiency: 91.7 },
  { name: 'Pradeep M.', route: 'Route 4F', assigned: 290, completed: 281, missed: 2, violations: 0, efficiency: 96.9 },
];

export const WardCollectionsPage: React.FC = () => {
  const w = WARD_INFO;
  const totalAssigned = collectors.reduce((s, c) => s + c.assigned, 0);
  const totalCompleted = collectors.reduce((s, c) => s + c.completed, 0);
  const totalMissed = collectors.reduce((s, c) => s + c.missed, 0);
  const totalPending = totalAssigned - totalCompleted - totalMissed;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-700 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Truck className="w-4 h-4" />
          <span>Ward 12 — Field Collection Monitoring</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Today's Collections</h1>
        <p className="text-emerald-100/90 text-sm mt-1">Live ward-wide collection status — 19 Aug 2026, Morning Shift</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          { label: "Today's Properties", value: totalAssigned, icon: <Truck className="w-4 h-4 text-blue-600" />, color: 'bg-blue-100', text: 'text-blue-700' },
          { label: 'Completed', value: totalCompleted, icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />, color: 'bg-emerald-100', text: 'text-emerald-700' },
          { label: 'Pending', value: totalPending, icon: <Clock className="w-4 h-4 text-amber-600" />, color: 'bg-amber-100', text: 'text-amber-700' },
          { label: 'Missed', value: totalMissed, icon: <AlertOctagon className="w-4 h-4 text-red-600" />, color: 'bg-red-100', text: 'text-red-700' },
          { label: 'Coverage %', value: `${w.collectionCoveragePercent}%`, icon: <TrendingUp className="w-4 h-4 text-teal-600" />, color: 'bg-teal-100', text: 'text-teal-700' },
        ].map((card, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{card.label}</span>
              <div className={`p-1.5 rounded-lg ${card.color}`}>{card.icon}</div>
            </div>
            <div className={`text-2xl font-extrabold ${card.text}`}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Overall Progress */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <span>Ward-wide Collection Progress</span>
          </h3>
          <span className="text-2xl font-extrabold text-emerald-700">{w.collectionCoveragePercent}%</span>
        </div>
        <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full" style={{ width: `${w.collectionCoveragePercent}%` }} />
        </div>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="text-center p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
            <div className="font-extrabold text-emerald-700 text-sm">{totalCompleted.toLocaleString()}</div>
            <div className="text-emerald-800 font-medium">Completed</div>
          </div>
          <div className="text-center p-3 bg-amber-50 rounded-2xl border border-amber-100">
            <div className="font-extrabold text-amber-700 text-sm">{totalPending.toLocaleString()}</div>
            <div className="text-amber-800 font-medium">Pending</div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-2xl border border-red-100">
            <div className="font-extrabold text-red-700 text-sm">{totalMissed}</div>
            <div className="text-red-800 font-medium">Missed</div>
          </div>
        </div>
      </div>

      {/* Collector-wise Performance Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center space-x-2">
          <Users className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-base">Collector-Wise Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3">Collector</th>
                <th className="px-5 py-3">Route</th>
                <th className="px-5 py-3">Assigned</th>
                <th className="px-5 py-3">Completed</th>
                <th className="px-5 py-3">Missed</th>
                <th className="px-5 py-3">Violations Filed</th>
                <th className="px-5 py-3">Efficiency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {collectors.map((c, i) => (
                <tr key={i} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3 font-bold text-slate-900">{c.name}</td>
                  <td className="px-5 py-3 text-slate-700">{c.route}</td>
                  <td className="px-5 py-3 text-slate-700">{c.assigned}</td>
                  <td className="px-5 py-3 font-bold text-emerald-700">{c.completed}</td>
                  <td className="px-5 py-3 font-bold text-red-700">{c.missed}</td>
                  <td className="px-5 py-3">
                    {c.violations > 0
                      ? <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-[11px] font-extrabold">{c.violations}</span>
                      : <span className="text-slate-400">—</span>}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${c.efficiency >= 90 ? 'bg-emerald-500' : c.efficiency >= 70 ? 'bg-amber-500' : 'bg-red-500'}`}
                          style={{ width: `${c.efficiency}%` }} />
                      </div>
                      <span className={`font-extrabold ${c.efficiency >= 90 ? 'text-emerald-700' : c.efficiency >= 70 ? 'text-amber-700' : 'text-red-700'}`}>
                        {c.efficiency}%
                      </span>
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
