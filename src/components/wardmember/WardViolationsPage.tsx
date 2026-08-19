import React, { useState } from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import {
  ShieldAlert, CheckCircle2, X, Receipt,
  MapPin, Camera, AlertTriangle, User, Calendar
} from 'lucide-react';


const FINE_MAP: Record<number, number> = { 1: 100, 2: 250 };
const getFine = (count: number) => count >= 3 ? 500 : (FINE_MAP[count] ?? 100);

export const WardViolationsPage: React.FC = () => {
  const { violations, approveViolation, rejectViolation, imposeFine } = useMunicipal();
  const wardViolations = violations.filter(v => v.wardNumber === 12);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [fineConfirm, setFineConfirm] = useState<string | null>(null);

  const updateStatus = (id: string, status: string) => {
    if (status === 'APPROVED') approveViolation(id);
    else if (status === 'REJECTED') rejectViolation(id);
    else if (status === 'FINE IMPOSED') imposeFine(id);
    setFineConfirm(null);
  };

  const getStatusBadge = (s: string) => {
    const map: Record<string, string> = {
      'PENDING REVIEW': 'bg-amber-100 text-amber-800',
      'APPROVED': 'bg-blue-100 text-blue-800',
      'REJECTED': 'bg-slate-100 text-slate-700',
      'FINE IMPOSED': 'bg-red-100 text-red-800',
    };
    return <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${map[s]}`}>{s}</span>;
  };

  const pendingCount = violations.filter(v => v.status === 'PENDING REVIEW').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-800 via-rose-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-rose-300 text-xs font-bold uppercase tracking-wider mb-1">
          <ShieldAlert className="w-4 h-4" />
          <span>Ward 12 — Segregation Violation Review</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Violation Management</h1>
        <p className="text-rose-100/90 text-sm mt-1">
          Review collector-reported violations, approve or reject evidence, and impose fines per repeat-offence scale.
        </p>
        {pendingCount > 0 && (
          <div className="mt-3 inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-400/30 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-200">
            <AlertTriangle className="w-4 h-4" />
            <span>{pendingCount} violation{pendingCount > 1 ? 's' : ''} awaiting your review</span>
          </div>
        )}
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total', value: wardViolations.length, color: 'slate' },
          { label: 'Pending', value: pendingCount, color: 'amber' },
          { label: 'Fine Imposed', value: wardViolations.filter(v => v.status === 'FINE IMPOSED').length, color: 'red' },
          { label: 'Approved', value: wardViolations.filter(v => v.status === 'APPROVED').length, color: 'blue' },
        ].map((s, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs text-center">
            <div className="text-2xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-[11px] font-bold text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Fine Scale Reference */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4">
        <div className="flex items-center space-x-2 mb-2 text-amber-800 font-bold text-xs">
          <Receipt className="w-4 h-4" />
          <span>FINE SCALE REFERENCE — Repeat Violation Escalation</span>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-semibold">
          <span className="px-3 py-1.5 bg-amber-100 text-amber-900 rounded-xl border border-amber-300">1st Violation — ₹100</span>
          <span className="px-3 py-1.5 bg-orange-100 text-orange-900 rounded-xl border border-orange-300">2nd Violation — ₹250</span>
          <span className="px-3 py-1.5 bg-red-100 text-red-900 rounded-xl border border-red-300">3rd+ Violation — ₹500</span>
        </div>
      </div>

      {/* Violation Cards */}
      <div className="space-y-5">
        {wardViolations.map(v => (
          <div key={v.id} className={`bg-white rounded-3xl border shadow-xs overflow-hidden transition ${v.status === 'PENDING REVIEW' ? 'border-amber-300 ring-1 ring-amber-200' : 'border-slate-200/80'}`}>
            {/* Summary bar */}
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-red-100 text-red-800 rounded-full">{v.violationNumber}</span>
                  <span className="text-xs font-bold text-slate-800">{v.violationType}</span>
                  {getStatusBadge(v.status)}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center space-x-3">
                  <span className="flex items-center space-x-1"><User className="w-3 h-3" /><span>{v.ownerName} — {v.propertyId}</span></span>
                  <span className="flex items-center space-x-1"><Calendar className="w-3 h-3" /><span>{v.date} at {v.time}</span></span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${v.previousViolationCount >= 2 ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                  {v.previousViolationCount} prior offence{v.previousViolationCount !== 1 ? 's' : ''}
                </span>
                <button onClick={() => setExpanded(expanded === v.id ? null : v.id)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition flex items-center space-x-1">
                  <Camera className="w-3.5 h-3.5" />
                  <span>View Evidence</span>
                </button>
              </div>
            </div>

            {/* Evidence Panel */}
            {expanded === v.id && (
              <div className="border-t border-slate-100 px-6 py-5">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  {/* Evidence Photo */}
                  <div className="md:col-span-4">
                    <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                      <img src={v.evidencePhotoUrl} alt="Evidence" className="w-full h-full object-cover" />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5 flex items-center space-x-1">
                      <Camera className="w-3 h-3" />
                      <span>Filed by {v.collectorName}</span>
                    </p>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="space-y-2 text-xs">
                      <div className="flex items-start space-x-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                        <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                        Filed by: <span className="text-slate-800">{v.collectorName}</span> on {v.date} at {v.time}
                      </div>
                      <p className="text-slate-700 font-medium px-1 leading-relaxed">{v.description}</p>
                    </div>

                    {/* Recommended Fine */}
                    <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl space-y-1">
                      <div className="text-xs font-bold text-rose-800 uppercase tracking-wider">Recommended Fine (Based on {v.previousViolationCount + 1} total violations)</div>
                      <div className="text-2xl font-extrabold text-rose-700">₹{getFine(v.previousViolationCount + 1)}</div>
                      <div className="text-[11px] text-rose-700">
                        {v.previousViolationCount + 1 === 1 ? '1st' : v.previousViolationCount + 1 === 2 ? '2nd' : '3rd+'} offence rate applies
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {v.status === 'PENDING REVIEW' && (
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => updateStatus(v.id, 'APPROVED')}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition">
                          <CheckCircle2 className="w-4 h-4" /><span>Approve Violation</span>
                        </button>
                        <button onClick={() => setFineConfirm(v.id)}
                          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition">
                          <Receipt className="w-4 h-4" /><span>Impose Fine ₹{getFine(v.previousViolationCount + 1)}</span>
                        </button>
                        <button onClick={() => updateStatus(v.id, 'REJECTED')}
                          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl text-xs flex items-center space-x-1.5 transition">
                          <X className="w-4 h-4" /><span>Reject</span>
                        </button>
                      </div>
                    )}

                    {v.status === 'APPROVED' && (
                      <button onClick={() => setFineConfirm(v.id)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition">
                        <Receipt className="w-4 h-4" /><span>Impose Fine ₹{getFine(v.previousViolationCount + 1)}</span>
                      </button>
                    )}

                    {v.status === 'FINE IMPOSED' && (
                      <div className="flex items-center space-x-2 text-red-700 font-bold text-xs bg-red-50 p-3 rounded-2xl border border-red-200">
                        <Receipt className="w-4 h-4" />
                        <span>Fine of ₹{getFine(v.previousViolationCount + 1)} has been imposed. Pending citizen payment.</span>
                      </div>
                    )}

                    {v.status === 'REJECTED' && (
                      <div className="flex items-center space-x-2 text-slate-600 font-medium text-xs bg-slate-50 p-3 rounded-2xl border border-slate-200">
                        <X className="w-4 h-4" /><span>Violation report rejected. No action taken.</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Fine confirmation prompt */}
            {fineConfirm === v.id && (
              <div className="border-t border-red-200 bg-red-50 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-sm font-bold text-red-900">
                  Confirm: Impose ₹{getFine(v.previousViolationCount + 1)} fine on {v.ownerName} ({v.propertyId})?
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => updateStatus(v.id, 'FINE IMPOSED')}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs shadow-sm transition">
                    Yes, Impose Fine
                  </button>
                  <button onClick={() => setFineConfirm(null)}
                    className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-xs transition">
                    Cancel
  			      </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
