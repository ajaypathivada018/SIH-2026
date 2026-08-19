import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { WARD_INFO } from '../wardmember/wardData';

import {
  Building, ShieldAlert, MessageSquare, Receipt,
  Award, CheckCircle2, TrendingUp, Truck,
  Home, Store, AlertTriangle, Users, Sparkles, ChevronRight
} from 'lucide-react';

export const WardMemberDashboard: React.FC = () => {
  const { user, setActiveTab } = useAuth();
  const w = WARD_INFO;

  const cards = [
    { label: 'Total Houses', value: w.totalHouses.toLocaleString(), icon: <Home className="w-5 h-5" />, color: 'blue', tab: 'Properties' },
    { label: 'Total Shops', value: w.totalShops.toLocaleString(), icon: <Store className="w-5 h-5" />, color: 'indigo', tab: 'Properties' },
    { label: 'Total Properties', value: w.totalProperties.toLocaleString(), icon: <Building className="w-5 h-5" />, color: 'slate', tab: 'Properties' },
    { label: 'Collections Today', value: `${Math.round(w.totalProperties * w.collectionCoveragePercent / 100)} / ${w.totalProperties}`, icon: <Truck className="w-5 h-5" />, color: 'emerald', tab: 'Collections' },
    { label: 'Collection Coverage', value: `${w.collectionCoveragePercent}%`, icon: <CheckCircle2 className="w-5 h-5" />, color: 'teal', tab: 'Collections' },
    { label: 'Segregation Compliance', value: `${w.segregationCompliancePercent}%`, icon: <TrendingUp className="w-5 h-5" />, color: 'green', tab: 'Analytics' },
    { label: 'Total Complaints', value: w.totalComplaints, icon: <MessageSquare className="w-5 h-5" />, color: 'amber', tab: 'Complaints' },
    { label: 'Resolved Complaints', value: w.resolvedComplaints, icon: <CheckCircle2 className="w-5 h-5" />, color: 'emerald', tab: 'Complaints' },
    { label: 'Total Violations', value: w.totalViolations, icon: <ShieldAlert className="w-5 h-5" />, color: 'red', tab: 'Violations' },
    { label: 'Total Fines Imposed', value: `₹${(w.totalFinesImposed / 1000).toFixed(0)}K`, icon: <Receipt className="w-5 h-5" />, color: 'rose', tab: 'Fine Management' },
    { label: 'Fines Collected', value: `₹${(w.totalFinesCollected / 1000).toFixed(0)}K`, icon: <Receipt className="w-5 h-5" />, color: 'emerald', tab: 'Fine Management' },
    { label: 'Ward Cleanliness Score', value: `${w.cleanlinessScore}/100`, icon: <Award className="w-5 h-5" />, color: 'amber', tab: 'Ward Score' },
  ];

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-700 border-blue-200',
    indigo: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
    emerald: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    teal: 'bg-teal-100 text-teal-700 border-teal-200',
    green: 'bg-green-100 text-green-700 border-green-200',
    amber: 'bg-amber-100 text-amber-700 border-amber-200',
    red: 'bg-red-100 text-red-700 border-red-200',
    rose: 'bg-rose-100 text-rose-700 border-rose-200',
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-amber-700 via-orange-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <Award className="w-80 h-80 text-amber-300" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Ward Councillor Governance Centre</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Welcome, Ward Member</h1>
            <p className="text-amber-100/90 text-sm mt-1 max-w-xl">
              Councillor <span className="font-semibold text-white">{user?.name}</span> — {w.wardName}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl">
            <div className="text-xs text-amber-200 font-medium">Ward Cleanliness Rank</div>
            <div className="text-2xl font-extrabold text-white">#3 of 24 Wards</div>
            <div className="text-xs text-amber-300 mt-0.5">Score: {w.cleanlinessScore}/100 (Good)</div>
          </div>
        </div>
      </div>

      {/* 12 Dashboard Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(card.tab)}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition text-left space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-tight">{card.label}</span>
              <div className={`p-2 rounded-xl border ${colorMap[card.color]}`}>
                {card.icon}
              </div>
            </div>
            <div className="text-2xl font-extrabold text-slate-900">{card.value}</div>
            <div className="text-[11px] text-slate-500 flex items-center space-x-1 group-hover:text-amber-700 transition">
              <span>View details</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </button>
        ))}
      </div>

      {/* Quick Actions Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center space-x-2 text-amber-700">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-bold text-slate-900 text-base">Pending Complaints</h3>
          </div>
          <p className="text-xs text-slate-500">4 complaints awaiting review — 1 critical priority hotspot issue at Sector 4.</p>
          <button onClick={() => setActiveTab('Complaints')} className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs transition shadow-sm">
            Open Complaints Desk →
          </button>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center space-x-2 text-red-700">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="font-bold text-slate-900 text-base">Violations Awaiting Review</h3>
          </div>
          <p className="text-xs text-slate-500">1 new violation flagged by collector Suresh V. — PROP-12-8098 (Vikram Singh).</p>
          <button onClick={() => setActiveTab('Violations')} className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs transition shadow-sm">
            Review Violations →
          </button>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center space-x-2 text-blue-700">
            <Users className="w-5 h-5" />
            <h3 className="font-bold text-slate-900 text-base">Collection Fleet Status</h3>
          </div>
          <p className="text-xs text-slate-500">6 collectors active today — 91.2% route completion across Ward 12 routes.</p>
          <button onClick={() => setActiveTab('Collections')} className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-sm">
            Monitor Collections →
          </button>
        </div>
      </div>
    </div>
  );
};
