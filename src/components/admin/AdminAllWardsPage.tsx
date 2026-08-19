import React, { useState } from 'react';
import { ALL_WARD_STATS, type WardStats } from '../../context/MunicipalContext';
import { Building, ChevronUp, ChevronDown } from 'lucide-react';

type SortKey = 'score' | 'collectionCoverage' | 'complaints' | 'violations' | 'finesCollected';

const gradeColors: Record<WardStats['grade'], string> = {
  Excellent: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Good: 'bg-blue-100 text-blue-800 border-blue-200',
  'Needs Attention': 'bg-amber-100 text-amber-800 border-amber-200',
  Critical: 'bg-red-100 text-red-800 border-red-200',
};

export const AdminAllWardsPage: React.FC = () => {
  const [sortKey, setSortKey] = useState<SortKey>('score');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const wards = [...ALL_WARD_STATS].sort((a, b) => {
    const dir = sortDir === 'desc' ? -1 : 1;
    return (a[sortKey] - b[sortKey]) * dir;
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) { setSortDir(d => d === 'desc' ? 'asc' : 'desc'); }
    else { setSortKey(key); setSortDir('desc'); }
  };

  const SortBtn = ({ k, label }: { k: SortKey; label: string }) => (
    <button onClick={() => toggleSort(k)}
      className={`flex items-center space-x-1 text-left hover:text-indigo-700 transition ${sortKey === k ? 'text-indigo-700 font-extrabold' : 'text-slate-500'}`}>
      <span>{label}</span>
      {sortKey === k ? (sortDir === 'desc' ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />) : null}
    </button>
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-800 via-purple-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Building className="w-4 h-4" />
          <span>Municipality-Wide Ward Registry</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">All Wards</h1>
        <p className="text-indigo-100/90 text-sm mt-1">Sortable performance table for all {ALL_WARD_STATS.length} wards under the municipal corporation.</p>
      </div>

      {/* Summary Grade Strip */}
      <div className="grid grid-cols-4 gap-3">
        {(['Excellent', 'Good', 'Needs Attention', 'Critical'] as WardStats['grade'][]).map(g => (
          <div key={g} className={`p-3 rounded-2xl border text-center ${gradeColors[g]}`}>
            <div className="text-xl font-extrabold">{ALL_WARD_STATS.filter(w => w.grade === g).length}</div>
            <div className="text-[11px] font-bold mt-0.5">{g}</div>
          </div>
        ))}
      </div>

      {/* Sortable Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Ward Performance Table</h3>
          <span className="text-xs text-slate-500">Click column headers to sort</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3 text-slate-500 font-semibold">Ward</th>
                <th className="px-5 py-3 font-semibold text-slate-500">Houses</th>
                <th className="px-5 py-3 font-semibold text-slate-500">Shops</th>
                <th className="px-5 py-3 font-semibold"><SortBtn k="collectionCoverage" label="Collection %" /></th>
                <th className="px-5 py-3 font-semibold text-slate-500">Segregation %</th>
                <th className="px-5 py-3 font-semibold"><SortBtn k="complaints" label="Complaints" /></th>
                <th className="px-5 py-3 font-semibold"><SortBtn k="violations" label="Violations" /></th>
                <th className="px-5 py-3 font-semibold"><SortBtn k="finesCollected" label="Fine Coll." /></th>
                <th className="px-5 py-3 font-semibold"><SortBtn k="score" label="Score" /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {wards.map(w => (
                <tr key={w.wardNumber} className={`hover:bg-slate-50/80 transition ${w.grade === 'Critical' ? 'bg-red-50/40' : w.grade === 'Needs Attention' ? 'bg-amber-50/30' : ''}`}>
                  <td className="px-5 py-3">
                    <div className="font-bold text-slate-900">Ward {w.wardNumber}</div>
                    <div className="text-[11px] text-slate-500 truncate max-w-[130px]">{w.councillor}</div>
                  </td>
                  <td className="px-5 py-3 text-slate-700">{w.totalHouses.toLocaleString()}</td>
                  <td className="px-5 py-3 text-slate-700">{w.totalShops.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-14 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${w.collectionCoverage >= 90 ? 'bg-emerald-500' : w.collectionCoverage >= 80 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${w.collectionCoverage}%` }} />
                      </div>
                      <span className={`font-bold ${w.collectionCoverage < 80 ? 'text-red-700' : 'text-slate-900'}`}>{w.collectionCoverage}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`font-bold ${w.segregationCompliance < 70 ? 'text-red-700' : 'text-slate-900'}`}>{w.segregationCompliance}%</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`font-bold ${w.complaints > 15 ? 'text-red-700' : 'text-slate-700'}`}>{w.complaints}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`font-bold ${w.violations > 10 ? 'text-red-700' : 'text-slate-700'}`}>{w.violations}</span>
                  </td>
                  <td className="px-5 py-3 font-bold text-emerald-700">₹{w.finesCollected.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-extrabold text-slate-900">{w.score}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${gradeColors[w.grade]}`}>{w.grade}</span>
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
