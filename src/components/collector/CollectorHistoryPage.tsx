import React, { useState } from 'react';
import {
  History,
  CheckCircle2,
  AlertOctagon,
  ShieldAlert,
  Search
} from 'lucide-react';

interface HistoryEntry {
  id: string;
  date: string;
  propertyId: string;
  residentName: string;
  address: string;
  wasteType: string;
  type: 'Completed Collection' | 'Missed Collection' | 'Violation Reported';
  time: string;
  violationStatus?: 'PENDING REVIEW' | 'REVIEWED' | 'FINE ISSUED';
}

export const CollectorHistoryPage: React.FC = () => {
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const historyEntries: HistoryEntry[] = [
    { id: 'h-1', date: '19 Aug 2026', propertyId: 'PROP-12-8094', residentName: 'Ramesh Kumar', address: 'Flat 402, Green Ridge Apartments', wasteType: 'Wet', type: 'Completed Collection', time: '08:30 AM' },
    { id: 'h-2', date: '19 Aug 2026', propertyId: 'PROP-12-8095', residentName: 'Priya Sharma', address: 'Flat 403, Green Ridge Apartments', wasteType: 'Wet', type: 'Completed Collection', time: '08:35 AM' },
    { id: 'h-3', date: '19 Aug 2026', propertyId: 'PROP-12-8098', residentName: 'Vikram Singh', address: 'House #88, 15th Cross, Sector 4', wasteType: 'Mixed', type: 'Violation Reported', time: '09:10 AM', violationStatus: 'PENDING REVIEW' },
    { id: 'h-4', date: '18 Aug 2026', propertyId: 'PROP-12-8094', residentName: 'Ramesh Kumar', address: 'Flat 402, Green Ridge Apartments', wasteType: 'Wet', type: 'Completed Collection', time: '08:32 AM' },
    { id: 'h-5', date: '18 Aug 2026', propertyId: 'PROP-12-8099', residentName: 'Meena Pillai', address: 'Flat 501, Emerald Heights', wasteType: 'Dry', type: 'Completed Collection', time: '10:15 AM' },
    { id: 'h-6', date: '17 Aug 2026', propertyId: 'PROP-12-8102', residentName: 'Arjun Patel', address: 'Shop #5, Main Market, Sector 4', wasteType: 'Mixed', type: 'Violation Reported', time: '11:00 AM', violationStatus: 'FINE ISSUED' },
    { id: 'h-7', date: '17 Aug 2026', propertyId: 'PROP-12-8103', residentName: 'K. Anand', address: 'Villa 22, Eco Enclave', wasteType: '', type: 'Missed Collection', time: '08:45 AM' },
    { id: 'h-8', date: '16 Aug 2026', propertyId: 'PROP-12-8094', residentName: 'Ramesh Kumar', address: 'Flat 402, Green Ridge Apartments', wasteType: 'Wet', type: 'Completed Collection', time: '08:28 AM' },
    { id: 'h-9', date: '15 Aug 2026', propertyId: 'PROP-12-8097', residentName: 'Sunil Mehta', address: 'Villa 14, Eco Green Enclave', wasteType: '', type: 'Missed Collection', time: '09:00 AM' },
    { id: 'h-10', date: '14 Aug 2026', propertyId: 'PROP-12-8095', residentName: 'Priya Sharma', address: 'Flat 403, Green Ridge Apartments', wasteType: 'Dry', type: 'Completed Collection', time: '10:05 AM' },
  ];

  const filtered = historyEntries.filter((h) => {
    const matchesType = filterType === 'All' || h.type === filterType;
    const matchesSearch =
      h.propertyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.residentName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getIcon = (type: HistoryEntry['type']) => {
    switch (type) {
      case 'Completed Collection': return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'Missed Collection': return <AlertOctagon className="w-4 h-4 text-red-600" />;
      case 'Violation Reported': return <ShieldAlert className="w-4 h-4 text-amber-600" />;
    }
  };

  const getTypeBadge = (type: HistoryEntry['type']) => {
    switch (type) {
      case 'Completed Collection':
        return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-extrabold rounded-full">Completed</span>;
      case 'Missed Collection':
        return <span className="px-2.5 py-1 bg-red-100 text-red-800 text-[11px] font-extrabold rounded-full">Missed</span>;
      case 'Violation Reported':
        return <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-[11px] font-extrabold rounded-full">Violation Filed</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 via-indigo-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
          <History className="w-4 h-4" />
          <span>Field Activity Log</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Collection History</h1>
        <p className="text-blue-100/90 text-sm mt-1">Complete log of doorstep collection activities, missed stops, and flagged violations.</p>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto">
          {['All', 'Completed Collection', 'Missed Collection', 'Violation Reported'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                filterType === type ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {type === 'All' ? `All (${historyEntries.length})` : type}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by property or resident..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Activity Log</h3>
          <span className="text-xs text-slate-500">{filtered.length} entries</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3">Date & Time</th>
                <th className="px-5 py-3">Property</th>
                <th className="px-5 py-3">Resident</th>
                <th className="px-5 py-3">Waste Type</th>
                <th className="px-5 py-3">Activity</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filtered.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-4">
                    <div className="font-bold text-slate-900">{entry.date}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{entry.time}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-mono font-bold text-slate-800">{entry.propertyId}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-bold text-slate-900">{entry.residentName}</div>
                    <div className="text-[11px] text-slate-400 truncate max-w-[150px]">{entry.address}</div>
                  </td>
                  <td className="px-5 py-4">
                    {entry.wasteType ? (
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        entry.wasteType === 'Wet' ? 'bg-emerald-100 text-emerald-800' :
                        entry.wasteType === 'Dry' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }`}>{entry.wasteType}</span>
                    ) : <span className="text-slate-400">—</span>}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center space-x-1.5">
                      {getIcon(entry.type)}
                      <span className="text-slate-700">{entry.type}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="space-y-1">
                      {getTypeBadge(entry.type)}
                      {entry.violationStatus && (
                        <div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            entry.violationStatus === 'PENDING REVIEW' ? 'bg-amber-100 text-amber-800' :
                            entry.violationStatus === 'FINE ISSUED' ? 'bg-red-100 text-red-800' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {entry.violationStatus}
                          </span>
                        </div>
                      )}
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
