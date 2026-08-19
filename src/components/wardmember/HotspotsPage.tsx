import React from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import type { SharedHotspot } from '../../context/MunicipalContext';
import { Flame, MapPin, MessageSquare, CheckCircle2, Clock } from 'lucide-react';

export const HotspotsPage: React.FC = () => {
  const { hotspots: allHotspots, updateHotspotStatus } = useMunicipal();
  const hotspots = allHotspots.filter(h => h.wardNumber === 12);

  const markResolved = (id: string) => {
    updateHotspotStatus(id, 'Resolved');
  };

  const markUnderAction = (id: string) => {
    updateHotspotStatus(id, 'Under Action');
  };

  const getSeverityColor = (s: SharedHotspot['severity']) => ({
    Low: 'bg-slate-100 text-slate-700 border-slate-200',
    Medium: 'bg-amber-100 text-amber-800 border-amber-200',
    High: 'bg-orange-100 text-orange-800 border-orange-200',
    Critical: 'bg-red-100 text-red-800 border-red-200',
  }[s]);

  const getSeverityDot = (s: SharedHotspot['severity']) => ({
    Low: 'bg-slate-400', Medium: 'bg-amber-500', High: 'bg-orange-500', Critical: 'bg-red-500',
  }[s]);

  const getStatusBadge = (s: SharedHotspot['status']) => {
    switch (s) {
      case 'Active': return <span className="px-2.5 py-1 bg-red-100 text-red-800 text-[11px] font-extrabold rounded-full flex items-center space-x-1 w-fit"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /><span>Active</span></span>;
      case 'Under Action': return <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-[11px] font-extrabold rounded-full flex items-center space-x-1 w-fit"><Clock className="w-3 h-3" /><span>Under Action</span></span>;
      case 'Resolved': return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-extrabold rounded-full flex items-center space-x-1 w-fit"><CheckCircle2 className="w-3 h-3" /><span>Resolved</span></span>;
    }
  };

  const getPriorityBadge = (p: SharedHotspot['priority']) => {
    const map: Record<string, string> = { P1: 'bg-red-200 text-red-900', P2: 'bg-orange-200 text-orange-900', P3: 'bg-amber-200 text-amber-900' };
    return <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${map[p]}`}>{p}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-700 via-red-800 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-orange-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Flame className="w-4 h-4" />
          <span>Ward 12 — Garbage Hotspot Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Garbage Hotspots</h1>
        <p className="text-orange-100/90 text-sm mt-1">
          Persistent illegal dumping zones and high-complaint density areas within Ward 12. Prioritised for enforcement action.
        </p>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Hotspots', value: hotspots.length, color: 'slate' },
          { label: 'Active / Critical', value: hotspots.filter(h => h.status === 'Active').length, color: 'red' },
          { label: 'Resolved', value: hotspots.filter(h => h.status === 'Resolved').length, color: 'emerald' },
        ].map((s, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs text-center">
            <div className="text-2xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-[11px] font-bold text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Hotspot Cards */}
      <div className="space-y-5">
        {hotspots.map(h => (
          <div key={h.id} className={`bg-white rounded-3xl border shadow-xs overflow-hidden transition ${h.status === 'Active' ? 'border-red-300' : 'border-slate-200/80'}`}>
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              {/* Photo */}
              <div className="md:col-span-3 bg-slate-100">
                <img src={h.imageUrl} alt={h.locationName} className="w-full h-full object-cover min-h-[140px]" />
              </div>

              {/* Content */}
              <div className="md:col-span-9 p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      {getPriorityBadge(h.priority)}
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${getSeverityColor(h.severity)}`}>
                        <span className={`w-2 h-2 rounded-full inline-block mr-1 ${getSeverityDot(h.severity)}`} />
                        {h.severity} Severity
                      </span>
                      {getStatusBadge(h.status)}
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">{h.locationName}</h3>
                    <div className="flex items-center space-x-1 text-[11px] text-slate-500 mt-0.5">
                      <MapPin className="w-3 h-3 text-red-500" />
                      <span>{h.address}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-red-50 border border-red-200 px-3 py-1.5 rounded-xl">
                    <MessageSquare className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-extrabold text-red-800">{h.complaintCount} complaints</span>
                  </div>
                </div>

                <p className="text-xs font-medium text-slate-600 leading-relaxed">Repeated instances of illegal garbage dumping verified by field crews.</p>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                  <span className="font-mono">Ward {h.wardNumber}</span>
                  <span>·</span>
                  <span>Last reported: {h.lastReported}</span>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {h.status === 'Active' && (
                    <>
                      <button onClick={() => markUnderAction(h.id)}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs shadow-sm transition">
                        Dispatch Field Crew
                      </button>
                      <button onClick={() => markResolved(h.id)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-sm transition">
                        Mark Resolved
                      </button>
                    </>
                  )}
                  {h.status === 'Under Action' && (
                    <button onClick={() => markResolved(h.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-sm transition flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /><span>Mark Resolved</span>
                    </button>
                  )}
                  {h.status === 'Resolved' && (
                    <span className="px-3 py-1.5 bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /><span>Resolved — No Action Needed</span>
                    </span>
                  )}
                  <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition">
                    View on Map
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
