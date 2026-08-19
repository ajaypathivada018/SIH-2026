import React from 'react';
import { WARD_INFO } from './wardData';
import {
  Building, Truck, ShieldAlert, Receipt, Award,
  CheckCircle2, TrendingUp, Users, MapPin, Home, Store
} from 'lucide-react';

export const WardOverviewPage: React.FC = () => {
  const w = WARD_INFO;
  const fineCollectionPct = Math.round((w.totalFinesCollected / w.totalFinesImposed) * 100);
  const complaintResolutionPct = Math.round((w.resolvedComplaints / w.totalComplaints) * 100);

  const metricRows = [
    { label: 'Ward Number', value: `Ward ${w.wardNumber}`, icon: <Building className="w-4 h-4 text-blue-600" /> },
    { label: 'Ward Name / Constituency', value: w.wardName, icon: <MapPin className="w-4 h-4 text-red-500" /> },
    { label: 'Ward Councillor', value: w.councillor, icon: <Users className="w-4 h-4 text-amber-600" /> },
    { label: 'Total Houses', value: w.totalHouses.toLocaleString(), icon: <Home className="w-4 h-4 text-blue-600" /> },
    { label: 'Total Commercial Shops', value: w.totalShops.toLocaleString(), icon: <Store className="w-4 h-4 text-indigo-600" /> },
    { label: 'Total Registered Properties', value: w.totalProperties.toLocaleString(), icon: <Building className="w-4 h-4 text-slate-600" /> },
    { label: 'Collection Coverage (Today)', value: `${w.collectionCoveragePercent}%`, icon: <Truck className="w-4 h-4 text-emerald-600" /> },
    { label: 'Segregation Compliance Rate', value: `${w.segregationCompliancePercent}%`, icon: <CheckCircle2 className="w-4 h-4 text-teal-600" /> },
    { label: 'Total Complaints (Aug 2026)', value: `${w.totalComplaints} (${w.resolvedComplaints} Resolved — ${complaintResolutionPct}%)`, icon: <ShieldAlert className="w-4 h-4 text-amber-600" /> },
    { label: 'Total Violations Recorded', value: `${w.totalViolations} Violations`, icon: <ShieldAlert className="w-4 h-4 text-red-600" /> },
    { label: 'Total Fines Imposed', value: `₹${w.totalFinesImposed.toLocaleString()}`, icon: <Receipt className="w-4 h-4 text-rose-600" /> },
    { label: 'Fines Collected', value: `₹${w.totalFinesCollected.toLocaleString()} (${fineCollectionPct}%)`, icon: <Receipt className="w-4 h-4 text-emerald-600" /> },
    { label: 'Ward Cleanliness Score', value: `${w.cleanlinessScore} / 100 (Good)`, icon: <Award className="w-4 h-4 text-amber-500" /> },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-700 via-orange-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Building className="w-4 h-4" />
          <span>Municipal Ward Summary</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Ward Overview — Ward 12</h1>
        <p className="text-amber-100/90 text-sm mt-1">Complete municipal administrative summary for {w.wardName}</p>
      </div>

      {/* Key Performance Indicators Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Cleanliness Score', value: `${w.cleanlinessScore}/100`, color: 'amber', sub: 'Rank #3 of 24' },
          { label: 'Collection Coverage', value: `${w.collectionCoveragePercent}%`, color: 'emerald', sub: 'Above city avg' },
          { label: 'Segregation Rate', value: `${w.segregationCompliancePercent}%`, color: 'teal', sub: 'Target: 90%' },
          { label: 'Fine Recovery', value: `${Math.round((w.totalFinesCollected / w.totalFinesImposed) * 100)}%`, color: 'blue', sub: `₹${(w.totalFinesCollected / 1000).toFixed(0)}K collected` },
        ].map((kpi, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs text-center space-y-1">
            <div className="text-2xl font-extrabold text-slate-900">{kpi.value}</div>
            <div className="text-xs font-bold text-slate-700">{kpi.label}</div>
            <div className="text-[11px] text-slate-400">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Detailed Ward Metrics Table Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-base">Ward 12 — Full Administrative Report</h3>
          <p className="text-xs text-slate-500 mt-0.5">Official municipal statistics for August 2026</p>
        </div>
        <div className="divide-y divide-slate-100">
          {metricRows.map((row, idx) => (
            <div key={idx} className="flex items-center justify-between px-6 py-3.5 hover:bg-slate-50/80 transition">
              <div className="flex items-center space-x-3 text-xs font-medium text-slate-600">
                {row.icon}
                <span>{row.label}</span>
              </div>
              <span className="text-sm font-bold text-slate-900 text-right">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Bars Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
        <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-amber-600" />
          <span>Ward Performance Indicators</span>
        </h3>
        {[
          { label: 'Collection Coverage', value: w.collectionCoveragePercent, color: 'bg-emerald-500', target: 95 },
          { label: 'Segregation Compliance', value: w.segregationCompliancePercent, color: 'bg-teal-500', target: 90 },
          { label: 'Complaint Resolution Rate', value: complaintResolutionPct, color: 'bg-blue-500', target: 90 },
          { label: 'Fine Collection Rate', value: fineCollectionPct, color: 'bg-amber-500', target: 85 },
        ].map((bar, i) => (
          <div key={i} className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{bar.label}</span>
              <div className="flex items-center space-x-2">
                <span className="text-slate-400">Target: {bar.target}%</span>
                <span className="font-bold text-slate-900">{bar.value}%</span>
              </div>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden relative">
              <div className={`${bar.color} h-full rounded-full transition-all`} style={{ width: `${bar.value}%` }} />
              <div className="absolute top-0 h-full border-l-2 border-dashed border-slate-400 opacity-50" style={{ left: `${bar.target}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
