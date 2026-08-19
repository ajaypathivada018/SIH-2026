import React, { useState } from 'react';
import { ALL_WARD_STATS, type WardStats } from '../../context/MunicipalContext';
import { BarChart3, Award } from 'lucide-react';

type Metric = 'score' | 'collectionCoverage' | 'segregationCompliance' | 'complaints' | 'violations' | 'finesCollected';

const metricConfig: Record<Metric, { label: string; max: number; high: string; low: string; unit: string; reverse?: boolean }> = {
  score: { label: 'Cleanliness Score', max: 100, high: 'bg-emerald-500', low: 'bg-red-500', unit: '/100' },
  collectionCoverage: { label: 'Collection Coverage', max: 100, high: 'bg-blue-500', low: 'bg-amber-500', unit: '%' },
  segregationCompliance: { label: 'Segregation Compliance', max: 100, high: 'bg-teal-500', low: 'bg-red-500', unit: '%' },
  complaints: { label: 'Total Complaints', max: 30, high: 'bg-red-500', low: 'bg-slate-400', unit: '', reverse: true },
  violations: { label: 'Total Violations', max: 25, high: 'bg-rose-600', low: 'bg-slate-400', unit: '', reverse: true },
  finesCollected: { label: 'Fine Collection (₹)', max: 10000, high: 'bg-emerald-600', low: 'bg-amber-500', unit: '₹' },
};

const gradeColors: Record<WardStats['grade'], string> = {
  Excellent: 'bg-emerald-100 text-emerald-800', Good: 'bg-blue-100 text-blue-800',
  'Needs Attention': 'bg-amber-100 text-amber-800', Critical: 'bg-red-100 text-red-800',
};

export const AdminWardComparisonPage: React.FC = () => {
  const [metric, setMetric] = useState<Metric>('score');
  const cfg = metricConfig[metric];

  const sorted = [...ALL_WARD_STATS].sort((a, b) =>
    cfg.reverse ? a[metric] - b[metric] : b[metric] - (a[metric])
  );

  const getValue = (w: WardStats) => w[metric] as number;
  const maxVal = Math.max(...ALL_WARD_STATS.map(w => getValue(w)));

  const getBarColor = (val: number) => {
    if (cfg.reverse) return val > cfg.max * 0.6 ? cfg.high : cfg.low;
    return val >= cfg.max * 0.8 ? cfg.high : val >= cfg.max * 0.6 ? 'bg-amber-500' : cfg.low;
  };

  const formatValue = (val: number) => {
    if (metric === 'finesCollected') return `₹${val.toLocaleString()}`;
    return `${val}${cfg.unit}`;
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-800 via-purple-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
          <BarChart3 className="w-4 h-4" />
          <span>Municipality-Wide Benchmarking</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Ward Comparison</h1>
        <p className="text-indigo-100/90 text-sm mt-1">Compare all wards across key performance metrics. Poor performers highlighted in red.</p>
      </div>

      {/* Metric Selector */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap gap-2">
        {(Object.keys(metricConfig) as Metric[]).map(m => (
          <button key={m} onClick={() => setMetric(m)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${metric === m ? 'bg-indigo-700 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {metricConfig[m].label}
          </button>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-base">{cfg.label} — All Wards</h3>
        <div className="space-y-3">
          {sorted.map(w => {
            const val = getValue(w);
            const barPct = (val / Math.max(maxVal, 1)) * 100;
            return (
              <div key={w.wardNumber} className="flex items-center space-x-3">
                <div className="w-20 flex-shrink-0 text-right">
                  <span className="text-[11px] font-bold text-slate-700">Ward {w.wardNumber}</span>
                </div>
                <div className="flex-1 bg-slate-100 h-7 rounded-xl overflow-hidden relative">
                  <div className={`${getBarColor(val)} h-full rounded-xl transition-all`} style={{ width: `${Math.max(barPct, 2)}%` }} />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-extrabold text-slate-800">
                    {formatValue(val)}
                  </span>
                </div>
                <div className="w-24 flex-shrink-0">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${gradeColors[w.grade]}`}>{w.grade}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Score Table with Grade */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center space-x-2">
          <Award className="w-5 h-5 text-amber-500" />
          <h3 className="font-bold text-slate-900 text-base">Ward Cleanliness Score Ranking</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[...ALL_WARD_STATS].sort((a, b) => b.score - a.score).map((w, i) => (
            <div key={w.wardNumber} className={`flex items-center justify-between p-4 rounded-2xl border ${
              w.grade === 'Critical' ? 'bg-red-50 border-red-200' : w.grade === 'Needs Attention' ? 'bg-amber-50 border-amber-200' : w.grade === 'Good' ? 'bg-blue-50 border-blue-100' : 'bg-emerald-50 border-emerald-100'}`}>
              <div className="flex items-center space-x-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold ${i === 0 ? 'bg-amber-200 text-amber-900' : i === 1 ? 'bg-slate-200 text-slate-800' : i === 2 ? 'bg-orange-200 text-orange-900' : 'bg-white text-slate-700 border border-slate-200'}`}>{i + 1}</span>
                <div>
                  <div className="text-sm font-bold text-slate-900">Ward {w.wardNumber}</div>
                  <div className="text-[11px] text-slate-500">{w.councillor}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-extrabold text-slate-900">{w.score}<span className="text-xs text-slate-400">/100</span></div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${gradeColors[w.grade]}`}>{w.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
