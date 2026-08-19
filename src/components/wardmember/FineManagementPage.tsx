import React from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import type { SharedFine } from '../../context/MunicipalContext';
import {
  Receipt, CheckCircle2, Clock, AlertTriangle,
  TrendingUp, CreditCard, Eye
} from 'lucide-react';

export const FineManagementPage: React.FC = () => {
  const { fines: allFines, payFine } = useMunicipal();
  // Filter for Ward 12
  const fines = allFines.filter(f => f.wardNumber === 12);

  const markCollected = (id: string) => {
    payFine(id);
  };

  const totalImposed = fines.reduce((s, f) => s + f.fineAmount, 0);
  const totalCollected = fines.filter(f => f.fineStatus === 'PAID').reduce((s, f) => s + f.fineAmount, 0);
  const totalPending = fines.filter(f => f.fineStatus === 'PENDING').reduce((s, f) => s + f.fineAmount, 0);

  const getStatusBadge = (f: SharedFine) => {
    switch (f.fineStatus) {
      case 'PENDING': return <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-[11px] font-extrabold rounded-full flex items-center space-x-1 w-fit"><Clock className="w-3 h-3" /><span>Pending Payment</span></span>;
      case 'PAID': return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-extrabold rounded-full flex items-center space-x-1 w-fit"><CheckCircle2 className="w-3 h-3" /><span>Paid</span></span>;
      case 'OVERDUE': return <span className="px-2.5 py-1 bg-red-100 text-red-800 text-[11px] font-extrabold rounded-full">Overdue</span>;
    }
  };

  const getViolationCountBadge = (count: number) => {
    if (count >= 3) return <span className="px-2 py-0.5 bg-red-100 text-red-800 text-[10px] font-extrabold rounded-full">{count}rd+ offence — ₹500</span>;
    if (count === 2) return <span className="px-2 py-0.5 bg-orange-100 text-orange-800 text-[10px] font-extrabold rounded-full">2nd offence — ₹250</span>;
    return <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-extrabold rounded-full">1st offence — ₹100</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-800 via-red-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-rose-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Receipt className="w-4 h-4" />
          <span>Ward 12 — Fine & Penalty Management</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Fine Management</h1>
        <p className="text-rose-100/90 text-sm mt-1">Track imposed fines, pending payments, and collect dues for segregation violations.</p>
      </div>

      {/* Fine Scale Reference */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4">
        <div className="text-xs font-bold text-amber-800 mb-2 flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4" /><span>FINE SCALE — Escalating Penalty System</span>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-semibold">
          <span className="px-3 py-1.5 bg-amber-100 text-amber-900 rounded-xl border border-amber-300">1st Violation = ₹100</span>
          <span className="px-3 py-1.5 bg-orange-100 text-orange-900 rounded-xl border border-orange-300">2nd Violation = ₹250</span>
          <span className="px-3 py-1.5 bg-red-100 text-red-900 rounded-xl border border-red-300">3rd+ Violation = ₹500</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Imposed</span>
            <div className="p-1.5 bg-rose-100 rounded-lg"><Receipt className="w-4 h-4 text-rose-600" /></div>
          </div>
          <div className="text-2xl font-extrabold text-rose-700">₹{totalImposed.toLocaleString()}</div>
          <div className="text-[11px] text-slate-500">{fines.length} fines total</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Collected</span>
            <div className="p-1.5 bg-emerald-100 rounded-lg"><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
          </div>
          <div className="text-2xl font-extrabold text-emerald-700">₹{totalCollected.toLocaleString()}</div>
          <div className="text-[11px] text-emerald-700">{Math.round((totalCollected / totalImposed) * 100)}% recovery rate</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pending</span>
            <div className="p-1.5 bg-amber-100 rounded-lg"><Clock className="w-4 h-4 text-amber-600" /></div>
          </div>
          <div className="text-2xl font-extrabold text-amber-700">₹{totalPending.toLocaleString()}</div>
          <div className="text-[11px] text-slate-500">{fines.filter(f => f.fineStatus === 'PENDING').length} unpaid fines</div>
        </div>
      </div>

      {/* Collection Progress */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-rose-600" />
            <h3 className="font-bold text-slate-900 text-base">Fine Recovery Rate</h3>
          </div>
          <span className="text-2xl font-extrabold text-rose-700">
            {Math.round((totalCollected / totalImposed) * 100)}%
          </span>
        </div>
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-rose-400 to-emerald-500 h-full rounded-full transition-all"
            style={{ width: `${Math.round((totalCollected / totalImposed) * 100)}%` }} />
        </div>
        <div className="flex justify-between text-xs text-slate-500 font-medium">
          <span>₹0</span>
          <span>Target: ₹{totalImposed.toLocaleString()}</span>
        </div>
      </div>

      {/* Fine Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-base">Fine Registry</h3>
        </div>
        <div className="space-y-0 divide-y divide-slate-100">
          {fines.map(f => (
            <div key={f.id} className="p-5 hover:bg-slate-50/80 transition">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 bg-red-100 text-red-800 rounded-full">{f.violationNumber}</span>
                    {getViolationCountBadge(f.violationCount)}
                    {getStatusBadge(f)}
                  </div>
                  <div className="text-sm font-bold text-slate-900">{f.ownerName} — <span className="font-mono text-slate-700">{f.propertyId}</span></div>
                  <div className="text-[11px] text-slate-500">{f.violationType}</div>
                  <div className="text-[11px] text-slate-400 flex items-center space-x-3">
                    <span>Imposed: {f.imposedDate}</span>
                    <span>Due: {f.dueDate}</span>
                    {f.paidDate && <span className="text-emerald-600 font-semibold">Paid: {f.paidDate}</span>}
                  </div>
                  {f.transactionId && (
                    <div className="text-[11px] text-emerald-700 font-mono font-semibold">TXN: {f.transactionId}</div>
                  )}
                </div>
                <div className="flex flex-col items-start sm:items-end space-y-2">
                  <div className="text-2xl font-extrabold text-slate-900">₹{f.fineAmount}</div>
                  {f.fineStatus === 'PENDING' && (
                    <button onClick={() => markCollected(f.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition">
                      <CreditCard className="w-3.5 h-3.5" /><span>Mark Collected</span>
                    </button>
                  )}
                  {f.fineStatus === 'PAID' && (
                    <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center space-x-1.5 transition">
                      <Eye className="w-3.5 h-3.5" /><span>View Payment</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
