import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMunicipal, ALL_WARD_STATS } from '../../context/MunicipalContext';
import {
  Landmark, Building, Truck, ShieldAlert, Receipt,
  MessageSquare, Award, TrendingUp, AlertTriangle,
  Users, ChevronRight, Sparkles, Flame
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user, setActiveTab } = useAuth();
  const { violations, fines, complaints, hotspots } = useMunicipal();
  const wards = ALL_WARD_STATS;

  const totalHouses = wards.reduce((s, w) => s + w.totalHouses, 0);
  const totalShops = wards.reduce((s, w) => s + w.totalShops, 0);
  const avgCoverage = (wards.reduce((s, w) => s + w.collectionCoverage, 0) / wards.length).toFixed(1);
  const totalComplaints = complaints.length;
  const totalViolations = violations.length;
  const totalFinesImposed = fines.reduce((s, f) => s + f.fineAmount, 0);
  const totalFinesCollected = fines.filter(f => f.fineStatus === 'PAID').reduce((s, f) => s + f.fineAmount, 0);
  const avgScore = Math.round(wards.reduce((s, w) => s + w.score, 0) / wards.length);
  const totalCollections = wards.reduce((s, w) => s + Math.round((w.totalHouses + w.totalShops) * w.collectionCoverage / 100), 0);

  const criticalWards = wards.filter(w => w.grade === 'Critical' || w.grade === 'Needs Attention');
  const pendingViolations = violations.filter(v => v.status === 'PENDING REVIEW').length;
  const activeHotspots = hotspots.filter(h => h.status === 'Active').length;

  const topCards = [
    { label: 'Total Wards', value: wards.length, icon: <Landmark className="w-5 h-5" />, color: 'blue', tab: 'All Wards' },
    { label: 'Total Houses', value: totalHouses.toLocaleString(), icon: <Building className="w-5 h-5" />, color: 'indigo', tab: 'All Wards' },
    { label: 'Total Shops', value: totalShops.toLocaleString(), icon: <Building className="w-5 h-5" />, color: 'slate', tab: 'All Wards' },
    { label: 'Collections Today', value: totalCollections.toLocaleString(), icon: <Truck className="w-5 h-5" />, color: 'emerald', tab: 'Collections' },
    { label: 'Collection Coverage', value: `${avgCoverage}%`, icon: <TrendingUp className="w-5 h-5" />, color: 'teal', tab: 'Analytics' },
    { label: 'Total Complaints', value: totalComplaints, icon: <MessageSquare className="w-5 h-5" />, color: 'amber', tab: 'Complaints' },
    { label: 'Total Violations', value: totalViolations, icon: <ShieldAlert className="w-5 h-5" />, color: 'red', tab: 'Violations' },
    { label: 'Total Fines Imposed', value: `₹${(totalFinesImposed / 1000).toFixed(0)}K`, icon: <Receipt className="w-5 h-5" />, color: 'rose', tab: 'Fine Collection' },
    { label: 'Fines Collected', value: `₹${(totalFinesCollected / 1000).toFixed(0)}K`, icon: <Receipt className="w-5 h-5" />, color: 'emerald', tab: 'Fine Collection' },
    { label: 'Avg Ward Score', value: `${avgScore}/100`, icon: <Award className="w-5 h-5" />, color: 'amber', tab: 'Ward Comparison' },
  ];

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-700', indigo: 'bg-indigo-100 text-indigo-700',
    slate: 'bg-slate-100 text-slate-700', emerald: 'bg-emerald-100 text-emerald-700',
    teal: 'bg-teal-100 text-teal-700', amber: 'bg-amber-100 text-amber-700',
    red: 'bg-red-100 text-red-700', rose: 'bg-rose-100 text-rose-700',
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-800 via-purple-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <Landmark className="w-80 h-80 text-indigo-300" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>SmartWard — Municipal Command Centre</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Admin Dashboard</h1>
            <p className="text-indigo-100/90 text-sm mt-1 max-w-xl">
              {user?.name} — All {wards.length} Wards · Municipal Corporation
            </p>
          </div>
          <div className="flex gap-3">
            {pendingViolations > 0 && (
              <div className="bg-amber-500/20 border border-amber-400/30 p-3 rounded-2xl">
                <div className="text-xs text-amber-200 font-medium">Pending Violations</div>
                <div className="text-xl font-extrabold text-amber-300">{pendingViolations}</div>
              </div>
            )}
            {activeHotspots > 0 && (
              <div className="bg-red-500/20 border border-red-400/30 p-3 rounded-2xl">
                <div className="text-xs text-red-200 font-medium">Active Hotspots</div>
                <div className="text-xl font-extrabold text-red-300">{activeHotspots}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 10 Top Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {topCards.map((card, idx) => (
          <button key={idx} onClick={() => setActiveTab(card.tab)}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition text-left space-y-3 group">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-tight">{card.label}</span>
              <div className={`p-2 rounded-xl ${colorMap[card.color]}`}>{card.icon}</div>
            </div>
            <div className="text-2xl font-extrabold text-slate-900">{card.value}</div>
            <div className="text-[11px] text-slate-500 flex items-center space-x-1 group-hover:text-indigo-700 transition">
              <span>View</span><ChevronRight className="w-3 h-3" />
            </div>
          </button>
        ))}
      </div>

      {/* Smart Decision Support */}
      <div className="bg-slate-900 rounded-3xl p-6 space-y-4 text-white shadow-xl">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-white text-base">Smart Municipal Decision Support</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {criticalWards.map(w => (
            <div key={w.wardNumber} className={`p-4 rounded-2xl border space-y-2 ${w.grade === 'Critical' ? 'bg-red-900/30 border-red-700/40' : 'bg-amber-900/30 border-amber-700/40'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className={`w-4 h-4 ${w.grade === 'Critical' ? 'text-red-400' : 'text-amber-400'}`} />
                  <span className="text-sm font-bold text-white">{w.wardName}</span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${w.grade === 'Critical' ? 'bg-red-500/30 text-red-300' : 'bg-amber-500/30 text-amber-300'}`}>
                  {w.score}/100 — {w.grade}
                </span>
              </div>
              <div className="text-[11px] space-y-0.5 text-slate-300">
                <div>• Collection: {w.collectionCoverage}% &nbsp;• Segregation: {w.segregationCompliance}%</div>
                <div>• Complaints: {w.complaints} &nbsp;• Violations: {w.violations} &nbsp;• Hotspots: {w.activeHotspots}</div>
              </div>
              <p className={`text-[11px] font-semibold ${w.grade === 'Critical' ? 'text-red-300' : 'text-amber-300'}`}>
                → Recommended: Prioritise {w.wardName.split('—')[1]?.trim()} for additional monitoring and field deployment.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Ward Leaderboard Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-slate-900 text-base">Ward Leaderboard (Top 4)</h3>
          </div>
          <div className="space-y-2">
            {[...wards].sort((a, b) => b.score - a.score).slice(0, 4).map((w, i) => (
              <div key={w.wardNumber} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold ${i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-slate-200 text-slate-700' : i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-600'}`}>
                    {i + 1}
                  </span>
                  <span className="text-xs font-bold text-slate-900">Ward {w.wardNumber}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${w.score}%` }} />
                  </div>
                  <span className="text-xs font-extrabold text-emerald-700">{w.score}</span>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => setActiveTab('All Wards')} className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition">
            View All Wards →
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center space-x-2">
            <Flame className="w-5 h-5 text-red-500" />
            <h3 className="font-bold text-slate-900 text-base">Active Municipal Hotspots</h3>
          </div>
          <div className="space-y-2">
            {hotspots.filter(h => h.status === 'Active').slice(0, 3).map(h => (
              <div key={h.id} className="p-3 rounded-xl bg-red-50 border border-red-100 flex items-start justify-between">
                <div>
                  <div className="text-xs font-bold text-red-900">{h.locationName}</div>
                  <div className="text-[11px] text-red-700">Ward {h.wardNumber} · {h.complaintCount} complaints · {h.severity}</div>
                </div>
                <span className="px-2 py-0.5 bg-red-200 text-red-900 text-[10px] font-extrabold rounded-full">{h.priority}</span>
              </div>
            ))}
          </div>
          <button onClick={() => setActiveTab('Hotspots')} className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs transition">
            View All Hotspots →
          </button>
        </div>
      </div>

      {/* Quick Alerts Strip */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <h3 className="font-bold text-slate-900 text-base">System Alerts</h3>
        </div>
        <div className="space-y-2">
          {[
            { msg: `Ward 3 — Cleanliness score critical: 42/100. Immediate action needed.`, color: 'red' },
            { msg: `Ward 4 — Collection coverage at 79.3% — below 85% threshold.`, color: 'amber' },
            { msg: `${pendingViolations} violations await Ward Member review across all wards.`, color: 'amber' },
            { msg: `${activeHotspots} active garbage hotspots — P1 priority clearance required.`, color: 'red' },
            { msg: `Fine recovery rate: ${Math.round((totalFinesCollected / totalFinesImposed) * 100)}% — Target: 85%.`, color: fines.length > 0 && (totalFinesCollected / totalFinesImposed) < 0.85 ? 'amber' : 'green' },
          ].map((alert, i) => (
            <div key={i} className={`flex items-start space-x-2 p-3 rounded-xl text-xs font-medium ${alert.color === 'red' ? 'bg-red-50 text-red-800 border border-red-200' : alert.color === 'amber' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'}`}>
              <Users className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span>{alert.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
