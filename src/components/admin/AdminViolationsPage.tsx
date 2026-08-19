import React, { useState } from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import { ShieldAlert, Receipt, CheckCircle2, MapPin, Camera, AlertTriangle } from 'lucide-react';
import type { ViolationStatus } from '../../context/MunicipalContext';

const statusColors: Record<ViolationStatus, string> = {
  'PENDING REVIEW': 'bg-amber-100 text-amber-800 border-amber-200',
  'APPROVED': 'bg-blue-100 text-blue-800 border-blue-200',
  'REJECTED': 'bg-slate-100 text-slate-800 border-slate-200',
  'FINE IMPOSED': 'bg-rose-100 text-rose-800 border-rose-200',
  'RESOLVED': 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export const AdminViolationsPage: React.FC = () => {
  const { violations } = useMunicipal();
  const [filterWard, setFilterWard] = useState<string>('All');

  const wardNumbers = [...new Set(violations.map(v => v.wardNumber))].sort((a, b) => a - b);
  const filtered = violations.filter(v => filterWard === 'All' || v.wardNumber === Number(filterWard));

  const getFineCountBadge = (count: number) => {
    if (count >= 3) return <span className="px-2 py-0.5 bg-red-100 text-red-800 text-[10px] font-extrabold rounded-full">{count}rd+ offence — ₹500</span>;
    if (count === 2) return <span className="px-2 py-0.5 bg-orange-100 text-orange-800 text-[10px] font-extrabold rounded-full">2nd offence — ₹250</span>;
    if (count === 1) return <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-extrabold rounded-full">1st offence — ₹100</span>;
    return <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold rounded-full">No prev. offences</span>;
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-red-800 via-rose-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-red-300 text-xs font-bold uppercase tracking-wider mb-1">
          <ShieldAlert className="w-4 h-4" />
          <span>Municipality-Wide Enforcement</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Segregation Violations</h1>
        <p className="text-red-100/90 text-sm mt-1">Monitor violations flagged by collectors and review fine impositions across all wards.</p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        {[
          { label: 'Total', value: violations.length },
          { label: 'Pending', value: violations.filter(v => v.status === 'PENDING REVIEW').length },
          { label: 'Fines Imposed', value: violations.filter(v => v.status === 'FINE IMPOSED').length },
          { label: 'Resolved', value: violations.filter(v => v.status === 'RESOLVED').length },
          { label: 'Rejected', value: violations.filter(v => v.status === 'REJECTED').length },
        ].map((s, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs text-center">
            <div className="text-xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-[10px] font-bold text-slate-500 mt-0.5 uppercase">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-500">Filter by Ward:</span>
        {['All', ...wardNumbers.map(String)].map(w => (
          <button key={w} onClick={() => setFilterWard(w)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${filterWard === w ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {w === 'All' ? 'All Wards' : `Ward ${w}`}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(v => (
          <div key={v.id} className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-3 bg-slate-100 min-h-[140px] relative group">
                <img src={v.evidencePhotoUrl} alt="Evidence" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="md:col-span-9 p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full border border-slate-200">Ward {v.wardNumber}</span>
                      <span className="font-mono text-xs font-bold px-2 py-0.5 bg-red-50 text-red-800 rounded-full">{v.violationNumber}</span>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border uppercase tracking-wider ${statusColors[v.status]}`}>{v.status}</span>
                    </div>
                    {getFineCountBadge(v.previousViolationCount + 1)}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{v.violationType}</h3>
                  <div className="flex items-center space-x-1 text-[11px] text-slate-500 mt-1">
                    <MapPin className="w-3 h-3 text-red-500" /><span>{v.address} — {v.ownerName} (<span className="font-mono">{v.propertyId}</span>)</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-2 font-medium bg-slate-50 p-3 rounded-xl border border-slate-100">
                    "{v.description}"
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="text-[11px] text-slate-500 font-medium">
                    Reported by: <span className="text-slate-800">{v.collectorName}</span> on {v.date} at {v.time}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {v.status === 'FINE IMPOSED' && (
                      <span className="px-3 py-1.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-bold flex items-center space-x-1.5">
                        <Receipt className="w-3.5 h-3.5" /><span>Fine: ₹{v.recommendedFine}</span>
                      </span>
                    )}
                    {v.status === 'RESOLVED' && (
                      <span className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /><span>Fine Paid</span>
                      </span>
                    )}
                    {v.status === 'PENDING REVIEW' && (
                      <span className="px-3 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 rounded-xl text-xs font-bold flex items-center space-x-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" /><span>Awaiting Ward Member</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
