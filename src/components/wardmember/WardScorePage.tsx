import React from 'react';
import { WARD_INFO } from './wardData';
import { Award, TrendingUp, CheckCircle2, Truck, ShieldAlert, Flame, AlertOctagon } from 'lucide-react';

interface ScoreComponent {
  label: string;
  weight: number;
  rawValue: number;
  weightedScore: number;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

export const WardScorePage: React.FC = () => {
  const w = WARD_INFO;

  const components: ScoreComponent[] = [
    {
      label: 'Collection Coverage',
      weight: 30,
      rawValue: w.collectionCoveragePercent,
      weightedScore: Math.round((w.collectionCoveragePercent / 100) * 30),
      description: 'Percentage of properties where waste was collected today.',
      icon: <Truck className="w-5 h-5" />, color: 'text-emerald-700', bgColor: 'bg-emerald-50 border-emerald-200',
    },
    {
      label: 'Segregation Compliance',
      weight: 25,
      rawValue: w.segregationCompliancePercent,
      weightedScore: Math.round((w.segregationCompliancePercent / 100) * 25),
      description: 'Proportion of households properly segregating wet & dry waste.',
      icon: <CheckCircle2 className="w-5 h-5" />, color: 'text-teal-700', bgColor: 'bg-teal-50 border-teal-200',
    },
    {
      label: 'Garbage Complaint Rate',
      weight: 20,
      rawValue: Math.round(((w.resolvedComplaints / w.totalComplaints) * 100)),
      weightedScore: Math.round(((w.resolvedComplaints / w.totalComplaints)) * 20),
      description: 'Ratio of resolved vs. total complaints filed in the ward.',
      icon: <ShieldAlert className="w-5 h-5" />, color: 'text-blue-700', bgColor: 'bg-blue-50 border-blue-200',
    },
    {
      label: 'Missed Collection Penalty',
      weight: 15,
      rawValue: Math.round(100 - ((3 / w.totalProperties) * 100 * 100)),
      weightedScore: 13,
      description: 'Deduction based on missed pickups relative to total assigned.',
      icon: <AlertOctagon className="w-5 h-5" />, color: 'text-amber-700', bgColor: 'bg-amber-50 border-amber-200',
    },
    {
      label: 'Hotspot Resolution',
      weight: 10,
      rawValue: 50,
      weightedScore: 5,
      description: 'Percentage of identified garbage hotspots resolved this month.',
      icon: <Flame className="w-5 h-5" />, color: 'text-orange-700', bgColor: 'bg-orange-50 border-orange-200',
    },
  ];

  const totalScore = components.reduce((s, c) => s + c.weightedScore, 0);

  const getGrade = (score: number) => {
    if (score >= 90) return { label: 'Excellent', color: 'text-emerald-600', ring: 'stroke-emerald-500', bg: 'bg-emerald-50 border-emerald-200' };
    if (score >= 70) return { label: 'Good', color: 'text-blue-600', ring: 'stroke-blue-500', bg: 'bg-blue-50 border-blue-200' };
    if (score >= 50) return { label: 'Needs Attention', color: 'text-amber-600', ring: 'stroke-amber-500', bg: 'bg-amber-50 border-amber-200' };
    return { label: 'Critical', color: 'text-red-600', ring: 'stroke-red-500', bg: 'bg-red-50 border-red-200' };
  };

  const grade = getGrade(totalScore);

  // SVG donut chart values
  const RADIUS = 80;
  const CIRC = 2 * Math.PI * RADIUS;
  const offset = CIRC - (totalScore / 100) * CIRC;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-700 via-orange-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Award className="w-4 h-4" />
          <span>Ward 12 — Municipal Performance Index</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Ward Cleanliness Score</h1>
        <p className="text-amber-100/90 text-sm mt-1">A composite index of collection, segregation, complaints, missed pickups, and hotspot resolution.</p>
      </div>

      {/* Big Score Donut */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs flex flex-col items-center space-y-6">
        <div className="relative w-52 h-52">
          <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
            {/* Background ring */}
            <circle cx="100" cy="100" r={RADIUS} fill="none" stroke="#e2e8f0" strokeWidth="18" />
            {/* Score arc */}
            <circle
              cx="100" cy="100" r={RADIUS}
              fill="none"
              className={grade.ring}
              strokeWidth="18"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-extrabold text-slate-900">{totalScore}</span>
            <span className="text-sm font-bold text-slate-400">/ 100</span>
          </div>
        </div>

        {/* Grade Badge */}
        <div className={`px-8 py-3 rounded-2xl border text-center ${grade.bg}`}>
          <div className={`text-2xl font-extrabold ${grade.color}`}>{grade.label}</div>
          <div className="text-xs font-semibold text-slate-500 mt-0.5">Ward 12 — Rank #3 of 24 Wards</div>
        </div>

        {/* Scale Legend */}
        <div className="flex flex-wrap justify-center gap-3 text-[11px] font-bold">
          {[
            { range: '90–100', label: 'Excellent', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
            { range: '70–89', label: 'Good', color: 'bg-blue-100 text-blue-800 border-blue-200' },
            { range: '50–69', label: 'Needs Attention', color: 'bg-amber-100 text-amber-800 border-amber-200' },
            { range: '0–49', label: 'Critical', color: 'bg-red-100 text-red-800 border-red-200' },
          ].map((s, i) => (
            <span key={i} className={`px-3 py-1.5 rounded-full border ${s.color}`}>{s.range} — {s.label}</span>
          ))}
        </div>
      </div>

      {/* Component Breakdown */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-amber-600" />
          <h3 className="font-bold text-slate-900 text-base">Score Component Breakdown</h3>
        </div>

        <div className="space-y-4">
          {components.map((comp, i) => (
            <div key={i} className={`p-4 rounded-2xl border space-y-3 ${comp.bgColor}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center space-x-3">
                  <div className={comp.color}>{comp.icon}</div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">{comp.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{comp.description}</div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className={`text-xl font-extrabold ${comp.color}`}>{comp.weightedScore}<span className="text-sm font-bold text-slate-400">/{comp.weight}</span></div>
                  <div className="text-[11px] text-slate-400">Weight: {comp.weight}%</div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold">
                  <span className="text-slate-600">Raw Score: {comp.rawValue}%</span>
                  <span className="text-slate-600">Weighted: {comp.weightedScore}/{comp.weight}</span>
                </div>
                <div className="w-full bg-white/60 h-2.5 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${
                    comp.label.includes('Collection Coverage') ? 'bg-emerald-500' :
                    comp.label.includes('Segregation') ? 'bg-teal-500' :
                    comp.label.includes('Complaint') ? 'bg-blue-500' :
                    comp.label.includes('Missed') ? 'bg-amber-500' : 'bg-orange-500'
                  }`}
                    style={{ width: `${(comp.weightedScore / comp.weight) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className={`p-4 rounded-2xl border-2 ${grade.bg} flex items-center justify-between`}>
          <div className="font-extrabold text-slate-900">Total Cleanliness Score</div>
          <div className={`text-3xl font-extrabold ${grade.color}`}>{totalScore} / 100</div>
        </div>
      </div>
    </div>
  );
};
