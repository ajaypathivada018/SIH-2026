import React, { useState } from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import { AlertTriangle, MapPin, Clock, MessageSquare, CheckCircle2, Filter } from 'lucide-react';
import type { ComplaintStatus, ComplaintPriority } from '../../context/MunicipalContext';

const priorityColors: Record<ComplaintPriority, string> = {
  Low: 'bg-slate-100 text-slate-800 border-slate-200',
  Medium: 'bg-amber-100 text-amber-800 border-amber-200',
  High: 'bg-orange-100 text-orange-800 border-orange-200',
  Critical: 'bg-red-100 text-red-800 border-red-200',
};

const statusColors: Record<ComplaintStatus, string> = {
  NEW: 'bg-rose-100 text-rose-800',
  ASSIGNED: 'bg-indigo-100 text-indigo-800',
  'IN PROGRESS': 'bg-amber-100 text-amber-800',
  RESOLVED: 'bg-emerald-100 text-emerald-800',
};

export const AdminComplaintsPage: React.FC = () => {
  const { complaints } = useMunicipal();
  const [filterWard, setFilterWard] = useState<string>('All');

  const wardNumbers = [...new Set(complaints.map(c => c.wardNumber))].sort((a, b) => a - b);
  const filtered = complaints.filter(c => filterWard === 'All' || c.wardNumber === Number(filterWard));

  const newCount = complaints.filter(c => c.status === 'NEW').length;
  const inProgressCount = complaints.filter(c => c.status === 'ASSIGNED' || c.status === 'IN PROGRESS').length;
  const resolvedCount = complaints.filter(c => c.status === 'RESOLVED').length;
  const criticalCount = complaints.filter(c => c.priority === 'Critical').length;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-700 via-orange-800 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
          <MessageSquare className="w-4 h-4" />
          <span>Municipality-Wide Grievance Redressal</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Citizen Complaints</h1>
        <p className="text-amber-100/90 text-sm mt-1">Track and monitor grievance resolution progress across all wards.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total', value: complaints.length },
          { label: 'New', value: newCount },
          { label: 'In Progress', value: inProgressCount },
          { label: 'Resolved', value: resolvedCount },
        ].map((s, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs text-center">
            <div className="text-2xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-[11px] font-bold text-slate-500 mt-0.5 uppercase">{s.label}</div>
          </div>
        ))}
      </div>

      {criticalCount > 0 && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-2xl flex items-start space-x-3 text-red-800">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold">Critical Complaints Pending</h4>
            <p className="text-xs font-medium text-red-700 mt-1">There are {criticalCount} complaints marked as CRITICAL priority. Please ensure ward members have assigned field crews.</p>
          </div>
        </div>
      )}

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center gap-2">
        <Filter className="w-4 h-4 text-slate-400" />
        <span className="text-xs font-bold text-slate-500">Filter by Ward:</span>
        {['All', ...wardNumbers.map(String)].map(w => (
          <button key={w} onClick={() => setFilterWard(w)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${filterWard === w ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {w === 'All' ? 'All Wards' : `Ward ${w}`}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(c => (
          <div key={c.id} className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 hover:shadow-md transition">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full border border-slate-200">Ward {c.wardNumber}</span>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full">{c.ticketNumber}</span>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${priorityColors[c.priority]}`}>{c.priority} Priority</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider ${statusColors[c.status]}`}>{c.status}</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{c.type}</h3>
                <div className="flex items-center space-x-1 text-[11px] text-slate-500">
                  <MapPin className="w-3 h-3 text-red-500" /><span>{c.location}</span>
                </div>
                <p className="text-sm text-slate-600 mt-2 font-medium bg-slate-50 p-3 rounded-xl border border-slate-100">
                  "{c.description}"
                </p>
                <div className="text-[11px] text-slate-500 flex items-center space-x-4 pt-2">
                  <span>Reported by: {c.reportedBy}</span>
                  <span className="flex items-center space-x-1"><Clock className="w-3 h-3" /><span>{c.createdAt}</span></span>
                </div>
              </div>

              {/* Status / Assignment Info */}
              <div className="w-full md:w-64 flex-shrink-0 bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Resolution Status</div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600">Officer:</span>
                    <span className={c.assignedOfficer ? 'text-slate-900' : 'text-slate-400 italic'}>{c.assignedOfficer || 'Unassigned'}</span>
                  </div>
                  {c.status === 'RESOLVED' ? (
                    <div className="flex items-center space-x-1.5 text-emerald-700 bg-emerald-100 px-3 py-2 rounded-xl text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4" /><span>Resolved</span>
                    </div>
                  ) : (
                    <div className="text-xs text-amber-700 bg-amber-50 px-3 py-2 rounded-xl font-bold border border-amber-200">
                      Pending Action at Ward Level
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
