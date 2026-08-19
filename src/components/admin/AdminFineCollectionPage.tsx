import React from 'react';
import { useMunicipal, ALL_WARD_STATS } from '../../context/MunicipalContext';
import { Receipt, CheckCircle2, Clock, AlertTriangle, TrendingUp } from 'lucide-react';

export const AdminFineCollectionPage: React.FC = () => {
  const { fines } = useMunicipal();

  const totalImposed = fines.reduce((s, f) => s + f.fineAmount, 0);
  const totalCollected = fines.filter(f => f.fineStatus === 'PAID').reduce((s, f) => s + f.fineAmount, 0);
  const totalPending = fines.filter(f => f.fineStatus === 'PENDING').reduce((s, f) => s + f.fineAmount, 0);
  const totalOverdue = fines.filter(f => f.fineStatus === 'OVERDUE').reduce((s, f) => s + f.fineAmount, 0);
  const recoveryRate = totalImposed > 0 ? Math.round((totalCollected / totalImposed) * 100) : 0;

  // Ward-wise aggregation from wardStats (broader picture)
  const wardFines = ALL_WARD_STATS.map(w => ({
    wardNumber: w.wardNumber,
    wardName: w.wardName,
    imposed: w.finesImposed,
    collected: w.finesCollected,
    pending: w.finesImposed - w.finesCollected,
    rate: Math.round((w.finesCollected / w.finesImposed) * 100),
    grade: w.grade,
  })).sort((a, b) => b.imposed - a.imposed);

  const maxImposed = Math.max(...wardFines.map(w => w.imposed));

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-rose-800 via-red-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-rose-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Receipt className="w-4 h-4" />
          <span>Municipality-Wide Fine Recovery Dashboard</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Fine Collection</h1>
        <p className="text-rose-100/90 text-sm mt-1">Track imposed fines, payment status, and ward-wise recovery rates across all wards.</p>
      </div>

      {/* Fine Scale Reference */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4">
        <div className="text-xs font-bold text-amber-800 mb-2 flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4" /><span>ESCALATING FINE SCALE</span>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-semibold">
          <span className="px-3 py-1.5 bg-amber-100 text-amber-900 rounded-xl border border-amber-300">1st Violation = ₹100</span>
          <span className="px-3 py-1.5 bg-orange-100 text-orange-900 rounded-xl border border-orange-300">2nd Violation = ₹250</span>
          <span className="px-3 py-1.5 bg-red-100 text-red-900 rounded-xl border border-red-300">3rd+ Violation = ₹500</span>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Imposed', value: `₹${totalImposed.toLocaleString()}`, icon: <Receipt className="w-4 h-4 text-rose-600" />, color: 'rose' },
          { label: 'Collected', value: `₹${totalCollected.toLocaleString()}`, icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />, color: 'emerald' },
          { label: 'Pending', value: `₹${totalPending.toLocaleString()}`, icon: <Clock className="w-4 h-4 text-amber-600" />, color: 'amber' },
          { label: 'Overdue', value: `₹${totalOverdue.toLocaleString()}`, icon: <AlertTriangle className="w-4 h-4 text-red-600" />, color: 'red' },
        ].map((c, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{c.label}</span>
              <div className={`p-1.5 rounded-lg bg-${c.color}-100`}>{c.icon}</div>
            </div>
            <div className="text-xl font-extrabold text-slate-900">{c.value}</div>
          </div>
        ))}
      </div>

      {/* Recovery Progress */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-rose-600" />
            <h3 className="font-bold text-slate-900 text-base">Municipal Fine Recovery Rate</h3>
          </div>
          <span className="text-2xl font-extrabold text-rose-700">{recoveryRate}%</span>
        </div>
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-rose-400 to-emerald-500 h-full rounded-full" style={{ width: `${recoveryRate}%` }} />
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span>₹{totalCollected.toLocaleString()} recovered</span>
          <span>Target: ₹{totalImposed.toLocaleString()}</span>
        </div>
      </div>

      {/* Ward-wise Fine Chart */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-base">Ward-Wise Fine Collection</h3>
        <div className="space-y-4">
          {wardFines.map(w => (
            <div key={w.wardNumber} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700">Ward {w.wardNumber}</span>
                <div className="flex items-center space-x-3 text-slate-500">
                  <span className="text-emerald-700">₹{w.collected.toLocaleString()} collected</span>
                  <span>/ ₹{w.imposed.toLocaleString()}</span>
                  <span className={`font-extrabold ${w.rate >= 80 ? 'text-emerald-700' : w.rate >= 60 ? 'text-amber-700' : 'text-red-700'}`}>{w.rate}%</span>
                </div>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden relative">
                {/* Imposed bar */}
                <div className="absolute inset-0 bg-slate-200 rounded-full" style={{ width: `${(w.imposed / maxImposed) * 100}%` }} />
                {/* Collected overlay */}
                <div className={`absolute inset-0 rounded-full h-full ${w.rate >= 80 ? 'bg-emerald-500' : w.rate >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                  style={{ width: `${(w.collected / maxImposed) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center space-x-4 text-[11px] font-semibold pt-2 border-t border-slate-100">
          <span className="flex items-center space-x-1"><span className="w-3 h-3 rounded-sm bg-slate-200 inline-block" /><span>Total Imposed</span></span>
          <span className="flex items-center space-x-1"><span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" /><span>Collected</span></span>
        </div>
      </div>

      {/* Recent fines table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-base">Recent Fines — All Wards</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 border-b border-slate-200 uppercase tracking-wider text-slate-500 font-semibold">
              <tr>
                <th className="px-5 py-3">Violation #</th>
                <th className="px-5 py-3">Ward</th>
                <th className="px-5 py-3">Owner</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Due Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {fines.map(f => (
                <tr key={f.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3 font-mono font-bold text-slate-800">{f.violationNumber}</td>
                  <td className="px-5 py-3 text-slate-700">Ward {f.wardNumber}</td>
                  <td className="px-5 py-3 font-bold text-slate-900">{f.ownerName}</td>
                  <td className="px-5 py-3 text-slate-600 max-w-[160px] truncate">{f.violationType}</td>
                  <td className="px-5 py-3 font-extrabold text-rose-700">₹{f.fineAmount}</td>
                  <td className="px-5 py-3">
                    {f.fineStatus === 'PAID' && <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-extrabold">PAID</span>}
                    {f.fineStatus === 'PENDING' && <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-[11px] font-extrabold">PENDING</span>}
                    {f.fineStatus === 'OVERDUE' && <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded-full text-[11px] font-extrabold">OVERDUE</span>}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{f.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
