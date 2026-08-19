import React, { useState } from 'react';
import { FileText, Download, Building, Truck, AlertTriangle, ShieldAlert, Receipt, Flame, CheckCircle2 } from 'lucide-react';

const REPORTS = [
  { id: 'perf', title: 'Ward Performance Report', desc: 'Comprehensive cleanliness scores, segregation compliance, and collection coverage for all wards.', icon: <Building className="w-6 h-6" />, color: 'blue' },
  { id: 'coll', title: 'Collection Report', desc: 'Daily/monthly collection metrics, missed pickups, and collector performance analytics.', icon: <Truck className="w-6 h-6" />, color: 'emerald' },
  { id: 'comp', title: 'Complaint Report', desc: 'Complaint volume, resolution times, and category breakdown across municipality.', icon: <AlertTriangle className="w-6 h-6" />, color: 'amber' },
  { id: 'viol', title: 'Violation Report', desc: 'Segregation and dumping violations, repeat offenders, and verification status.', icon: <ShieldAlert className="w-6 h-6" />, color: 'rose' },
  { id: 'fine', title: 'Fine & Penalty Report', desc: 'Total fines imposed, collection recovery rates, and overdue penalty tracking.', icon: <Receipt className="w-6 h-6" />, color: 'indigo' },
  { id: 'hot', title: 'Hotspot Report', desc: 'Active garbage hotspots, clearance status, and priority area tracking.', icon: <Flame className="w-6 h-6" />, color: 'red' },
];

export const AdminReportsPage: React.FC = () => {
  const [downloading, setDownloading] = useState<string | null>(null);

  const handleDownload = (id: string, title: string) => {
    setDownloading(id);
    setTimeout(() => {
      setDownloading(null);
      // Mock download logic
      const a = document.createElement('a');
      const file = new Blob([`Mock CSV data for ${title}\nWard,Metric\n12,95%`], { type: 'text/csv' });
      a.href = URL.createObjectURL(file);
      a.download = `${id}_report_2026.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    }, 1500);
  };

  const colorClasses: Record<string, string> = {
    blue: 'text-blue-600 bg-blue-100 border-blue-200',
    emerald: 'text-emerald-600 bg-emerald-100 border-emerald-200',
    amber: 'text-amber-600 bg-amber-100 border-amber-200',
    rose: 'text-rose-600 bg-rose-100 border-rose-200',
    indigo: 'text-indigo-600 bg-indigo-100 border-indigo-200',
    red: 'text-red-600 bg-red-100 border-red-200',
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-800 via-purple-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
          <FileText className="w-4 h-4" />
          <span>Municipal Data & Analytics</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">System Reports</h1>
        <p className="text-indigo-100/90 text-sm mt-1">Export official municipal data, compliance records, and performance analytics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {REPORTS.map(r => (
          <div key={r.id} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-2xl border ${colorClasses[r.color]}`}>
                {r.icon}
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{r.title}</h3>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">{r.desc}</p>
              </div>
            </div>
            
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400">CSV / Excel Format</span>
              <button 
                onClick={() => handleDownload(r.id, r.title)}
                disabled={downloading !== null}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${downloading === r.id ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-transparent'}`}
              >
                {downloading === r.id ? (
                  <><CheckCircle2 className="w-4 h-4 animate-pulse" /><span>Generating...</span></>
                ) : (
                  <><Download className="w-4 h-4" /><span>Export Report</span></>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg">Master Consolidated Report</h3>
          <p className="text-slate-400 text-sm mt-1">Generate a complete PDF snapshot of all municipal metrics.</p>
        </div>
        <button 
          onClick={() => handleDownload('master', 'Master Report')}
          disabled={downloading !== null}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold text-sm transition flex items-center space-x-2 shadow-sm whitespace-nowrap"
        >
          <FileText className="w-4 h-4" />
          <span>{downloading === 'master' ? 'Generating PDF...' : 'Download Master PDF'}</span>
        </button>
      </div>
    </div>
  );
};
