import React, { useState } from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import { Flame, MapPin, MessageSquare, CheckCircle2, Clock } from 'lucide-react';
import type { HotspotSeverity, HotspotStatus } from '../../context/MunicipalContext';

const severityColors: Record<HotspotSeverity, string> = {
  Low: 'bg-slate-100 text-slate-700 border-slate-200',
  Medium: 'bg-amber-100 text-amber-800 border-amber-200',
  High: 'bg-orange-100 text-orange-800 border-orange-200',
  Critical: 'bg-red-100 text-red-800 border-red-200',
};

export const AdminHotspotsPage: React.FC = () => {
  const { hotspots, updateHotspotStatus } = useMunicipal();
  const [filterWard, setFilterWard] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const wardNumbers = [...new Set(hotspots.map(h => h.wardNumber))].sort((a, b) => a - b);
  const filtered = hotspots.filter(h => {
    return (filterWard === 'All' || h.wardNumber === Number(filterWard)) &&
           (filterStatus === 'All' || h.status === filterStatus);
  });

  const getStatusBadge = (s: HotspotStatus) => {
    switch (s) {
      case 'Active': return <span className="flex items-center space-x-1 px-2.5 py-1 bg-red-100 text-red-800 rounded-full text-[11px] font-extrabold"><span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /><span>Active</span></span>;
      case 'Under Action': return <span className="flex items-center space-x-1 px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-[11px] font-extrabold"><Clock className="w-3 h-3" /><span>Under Action</span></span>;
      case 'Resolved': return <span className="flex items-center space-x-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-extrabold"><CheckCircle2 className="w-3 h-3" /><span>Resolved</span></span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-700 via-red-800 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-orange-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Flame className="w-4 h-4" />
          <span>Municipality-Wide Hotspot Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Garbage Hotspots — All Wards</h1>
        <p className="text-orange-100/90 text-sm mt-1">Persistent illegal dumping zones and high-complaint clusters across all {[...new Set(hotspots.map(h => h.wardNumber))].length} affected wards.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total', value: hotspots.length },
          { label: 'Active', value: hotspots.filter(h => h.status === 'Active').length },
          { label: 'Under Action', value: hotspots.filter(h => h.status === 'Under Action').length },
          { label: 'Resolved', value: hotspots.filter(h => h.status === 'Resolved').length },
        ].map((s, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs text-center">
            <div className="text-2xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-[11px] font-bold text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-500">Ward:</span>
        {['All', ...wardNumbers.map(String)].map(w => (
          <button key={w} onClick={() => setFilterWard(w)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${filterWard === w ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {w === 'All' ? 'All Wards' : `Ward ${w}`}
          </button>
        ))}
        <span className="text-xs font-bold text-slate-500 ml-2">Status:</span>
        {['All', 'Active', 'Under Action', 'Resolved'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${filterStatus === s ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {s}
          </button>
        ))}
      </div>

      {/* Hotspot Cards */}
      <div className="space-y-4">
        {filtered.sort((a, b) => b.priorityScore - a.priorityScore).map(h => (
          <div key={h.id} className={`bg-white rounded-3xl border shadow-xs overflow-hidden ${h.status === 'Active' ? 'border-red-300' : 'border-slate-200/80'}`}>
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-3 bg-slate-100 min-h-[120px]">
                <img src={h.imageUrl} alt={h.locationName} className="w-full h-full object-cover" />
              </div>
              <div className="md:col-span-9 p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full border ${h.priority === 'P1' ? 'bg-red-200 text-red-900 border-red-300' : h.priority === 'P2' ? 'bg-orange-200 text-orange-900 border-orange-300' : 'bg-amber-200 text-amber-900 border-amber-300'}`}>{h.priority}</span>
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${severityColors[h.severity]}`}>{h.severity}</span>
                      {getStatusBadge(h.status)}
                      <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded-full text-[10px] font-extrabold">Ward {h.wardNumber}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">{h.locationName}</h3>
                    <div className="flex items-center space-x-1 text-[11px] text-slate-500 mt-0.5">
                      <MapPin className="w-3 h-3 text-red-500" /><span>{h.address}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 bg-red-50 border border-red-100 px-3 py-2 rounded-xl">
                    <MessageSquare className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-extrabold text-red-800">{h.complaintCount}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${h.priorityScore >= 70 ? 'bg-red-500' : h.priorityScore >= 40 ? 'bg-amber-500' : 'bg-slate-400'}`} style={{ width: `${h.priorityScore}%` }} />
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">Priority Score: {h.priorityScore}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {h.status === 'Active' && (
                    <button onClick={() => updateHotspotStatus(h.id, 'Under Action')} className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs shadow-sm transition">
                      Dispatch Crew
                    </button>
                  )}
                  {h.status !== 'Resolved' && (
                    <button onClick={() => updateHotspotStatus(h.id, 'Resolved')} className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-sm transition">
                      Mark Resolved
                    </button>
                  )}
                  {h.status === 'Resolved' && <span className="px-3 py-1.5 bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs">Resolved ✓</span>}
                </div>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400 font-medium text-sm">No hotspots match the selected filters.</div>
        )}
      </div>
    </div>
  );
};
