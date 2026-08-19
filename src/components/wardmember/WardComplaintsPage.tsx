import React, { useState } from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import {
  MessageSquare, Search, MapPin, Clock, CheckCircle2,
  Filter, ChevronDown, Camera, UserCheck
} from 'lucide-react';

const OFFICERS = ['Ward Supervisor — K. Verma', 'Field Crew A (Arjun N.)', 'Field Crew B (Suresh V.)', 'Inspector R. Pillai'];

export const WardComplaintsPage: React.FC = () => {
  const { complaints: allComplaints, updateComplaintStatus } = useMunicipal();
  const complaints = allComplaints.filter(c => c.wardNumber === 12);
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = complaints.filter(c => {
    const matchSearch = c.ticketNumber.toLowerCase().includes(search.toLowerCase()) || c.type.toLowerCase().includes(search.toLowerCase());
    const matchPriority = filterPriority === 'All' || c.priority === filterPriority;
    const matchStatus = filterStatus === 'All' || c.status === filterStatus;
    return matchSearch && matchPriority && matchStatus;
  });

  const advanceStatus = (id: string) => {
    const c = complaints.find(x => x.id === id);
    if (!c) return;
    const flow: string[] = ['NEW', 'ASSIGNED', 'IN PROGRESS', 'RESOLVED'];
    const curr = flow.indexOf(c.status);
    const next = Math.min(curr + 1, flow.length - 1);
    const newOfficer = c.assignedOfficer || OFFICERS[0];
    updateComplaintStatus(id, flow[next] as any, newOfficer);
  };

  const getStatusBadge = (s: string) => {
    const map: Record<string, string> = {
      'NEW': 'bg-blue-100 text-blue-800', 'ASSIGNED': 'bg-indigo-100 text-indigo-800',
      'IN PROGRESS': 'bg-amber-100 text-amber-800', 'RESOLVED': 'bg-emerald-100 text-emerald-800'
    };
    return <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${map[s]}`}>{s}</span>;
  };

  const getPriorityDot = (p: string) => {
    const map: Record<string, string> = { Low: 'bg-slate-400', Medium: 'bg-amber-500', High: 'bg-orange-500', Critical: 'bg-red-500' };
    return <span className={`w-2.5 h-2.5 rounded-full inline-block ${map[p] ?? 'bg-slate-400'} ${p === 'Critical' ? 'animate-pulse' : ''}`} />;
  };

  const nextStatusLabel = (s: string) => {
    const map: Record<string, string> = {
      'NEW': 'Assign', 'ASSIGNED': 'Start Work', 'IN PROGRESS': 'Mark Resolved', 'RESOLVED': 'Resolved'
    };
    return map[s] ?? 'Update';
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-700 via-orange-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
          <MessageSquare className="w-4 h-4" />
          <span>Ward 12 — Complaint Management Desk</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Complaints</h1>
        <p className="text-amber-100/90 text-sm mt-1">Review, assign, and resolve citizen-reported sanitation complaints.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {(['NEW', 'ASSIGNED', 'IN PROGRESS', 'RESOLVED'] as string[]).map(s => (
          <button key={s} onClick={() => setFilterStatus(filterStatus === s ? 'All' : s)}
            className={`p-3 rounded-2xl border text-center transition shadow-xs ${filterStatus === s ? 'border-amber-400 bg-amber-50' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
            <div className="text-xl font-extrabold text-slate-900">{complaints.filter(c => c.status === s).length}</div>
            <div className="text-[11px] font-bold text-slate-500">{s}</div>
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
          {['All', 'Critical', 'High', 'Medium', 'Low'].map(p => (
            <button key={p} onClick={() => setFilterPriority(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center space-x-1 ${filterPriority === p ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {p !== 'All' && getPriorityDot(p)}
              <span>{p}</span>
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-56 ml-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ticket or type..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500" />
        </div>
      </div>

      {/* Complaint Cards */}
      <div className="space-y-4">
        {filtered.map(c => (
          <div key={c.id} className={`bg-white rounded-3xl border shadow-xs overflow-hidden transition ${c.priority === 'Critical' ? 'border-red-300' : 'border-slate-200/80'}`}>
            {/* Header Row */}
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <span className={`w-3 h-3 rounded-full flex-shrink-0 ${c.priority === 'Critical' ? 'bg-red-500 animate-pulse' : c.priority === 'High' ? 'bg-orange-500' : c.priority === 'Medium' ? 'bg-amber-500' : 'bg-slate-400'}`} />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-slate-700">{c.ticketNumber}</span>
                    <span className="text-[11px] font-bold text-slate-500">•</span>
                    <span className="text-xs font-bold text-slate-800">{c.type}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${c.priority === 'Critical' ? 'bg-red-100 text-red-800' : c.priority === 'High' ? 'bg-orange-100 text-orange-800' : c.priority === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}`}>
                      {c.priority}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center space-x-1 mt-0.5">
                    <Clock className="w-3 h-3" /><span>{c.createdAt}</span>
                    <span>·</span>
                    <span>{c.reportedBy}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusBadge(c.status)}
                <button onClick={() => setExpanded(expanded === c.id ? null : c.id)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition">
                  <ChevronDown className={`w-4 h-4 text-slate-600 transition-transform ${expanded === c.id ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

            {/* Expanded Detail */}
            {expanded === c.id && (
              <div className="border-t border-slate-100 px-6 py-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Photo */}
                  {c.photoUrl && (
                    <div className="md:col-span-4">
                      <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                        <img src={c.photoUrl} alt="Evidence" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex items-center space-x-1 mt-1.5 text-[11px] text-slate-500">
                        <Camera className="w-3 h-3" /><span>Citizen-submitted photo evidence</span>
                      </div>
                    </div>
                  )}
                  <div className={c.photoUrl ? 'md:col-span-8 space-y-3' : 'md:col-span-12 space-y-3'}>
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                      <p className="text-xs font-medium text-slate-700 leading-relaxed">{c.description}</p>
                    </div>
                    <div className="flex items-center space-x-1.5 text-xs text-slate-600 font-medium">
                      <MapPin className="w-4 h-4 text-red-500" />
                      <span>{c.location}</span>
                    </div>
                    {c.assignedOfficer && (
                      <div className="flex items-center space-x-1.5 text-xs text-slate-600 font-medium">
                        <UserCheck className="w-4 h-4 text-blue-500" />
                        <span>Assigned to: <span className="font-bold text-slate-900">{c.assignedOfficer}</span></span>
                      </div>
                    )}
                    {c.resolutionNote && (
                      <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-xs font-medium text-emerald-900">
                        Resolution Note: {c.resolutionNote}
                      </div>
                    )}
                    {/* Action buttons */}
                    <div className="flex items-center space-x-2 pt-1">
                      {c.status !== 'RESOLVED' && (
                        <button onClick={() => advanceStatus(c.id)}
                          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{nextStatusLabel(c.status)}</span>
                        </button>
                      )}
                      {c.status === 'RESOLVED' && (
                        <span className="px-4 py-2 bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /><span>Resolved</span>
                        </span>
                      )}
                      <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition">
                        View on Map
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
