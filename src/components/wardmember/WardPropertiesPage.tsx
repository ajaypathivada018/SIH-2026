import React, { useState } from 'react';
import { MOCK_PROPERTIES } from './wardData';
import type { WardProperty } from '../../types/ward';
import { Building, Search, CheckCircle2, Clock, AlertOctagon, Filter } from 'lucide-react';

export const WardPropertiesPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filtered = MOCK_PROPERTIES.filter((p) => {
    const matchSearch =
      p.propertyId.toLowerCase().includes(search.toLowerCase()) ||
      p.ownerName.toLowerCase().includes(search.toLowerCase()) ||
      p.address.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filterType === 'All' ||
      (filterType === 'House' && (p.type === 'House' || p.type === 'Apartment Flat')) ||
      (filterType === 'Shop' && (p.type === 'Commercial Shop' || p.type === 'Office Building')) ||
      (filterType === 'Violating' && p.segregationStatus === 'Violating') ||
      (filterType === 'Missed' && p.collectionStatus === 'Missed') ||
      (filterType === 'Active Fine' && p.activeFine);

    return matchSearch && matchFilter;
  });

  const getCollectionBadge = (status: WardProperty['collectionStatus']) => {
    switch (status) {
      case 'Completed': return <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-extrabold flex items-center space-x-1 w-fit"><CheckCircle2 className="w-3 h-3" /><span>Completed</span></span>;
      case 'Pending': return <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-[11px] font-extrabold flex items-center space-x-1 w-fit"><Clock className="w-3 h-3" /><span>Pending</span></span>;
      case 'Missed': return <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded-full text-[11px] font-extrabold flex items-center space-x-1 w-fit"><AlertOctagon className="w-3 h-3" /><span>Missed</span></span>;
    }
  };

  const getSegBadge = (status: WardProperty['segregationStatus']) => {
    switch (status) {
      case 'Compliant': return <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-extrabold">Compliant</span>;
      case 'Violating': return <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded-full text-[11px] font-extrabold">Violating</span>;
      case 'Under Review': return <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-[11px] font-extrabold">Under Review</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-800 via-indigo-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Building className="w-4 h-4" />
          <span>Ward Property Registry</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Ward 12 — Properties</h1>
        <p className="text-blue-100/90 text-sm mt-1">Searchable registry of all 1,450 registered residential and commercial properties in Ward 12.</p>
      </div>

      {/* Summary badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: MOCK_PROPERTIES.length, color: 'slate' },
          { label: 'Violating', value: MOCK_PROPERTIES.filter(p => p.segregationStatus === 'Violating').length, color: 'red' },
          { label: 'Missed Today', value: MOCK_PROPERTIES.filter(p => p.collectionStatus === 'Missed').length, color: 'amber' },
          { label: 'Active Fine', value: MOCK_PROPERTIES.filter(p => p.activeFine).length, color: 'rose' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-4 text-center shadow-xs">
            <div className="text-2xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-xs font-bold text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
          {['All', 'House', 'Shop', 'Violating', 'Missed', 'Active Fine'].map(f => (
            <button key={f} onClick={() => setFilterType(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${filterType === f ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search property ID or owner..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500" />
        </div>
      </div>

      {/* Properties Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Property Registry</h3>
          <span className="text-xs text-slate-500">{filtered.length} properties shown</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3">Property ID</th>
                <th className="px-5 py-3">Owner</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Address</th>
                <th className="px-5 py-3">Collection</th>
                <th className="px-5 py-3">Segregation</th>
                <th className="px-5 py-3">Violations</th>
                <th className="px-5 py-3">Fine Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3 font-mono font-bold text-slate-800">{p.propertyId}</td>
                  <td className="px-5 py-3">
                    <div className="font-bold text-slate-900">{p.ownerName}</div>
                    <div className="text-[11px] text-slate-400">{p.phone}</div>
                  </td>
                  <td className="px-5 py-3 text-slate-700">{p.type}</td>
                  <td className="px-5 py-3 text-slate-600 max-w-[180px] truncate">{p.address}</td>
                  <td className="px-5 py-3">{getCollectionBadge(p.collectionStatus)}</td>
                  <td className="px-5 py-3">{getSegBadge(p.segregationStatus)}</td>
                  <td className="px-5 py-3">
                    {p.violationCount > 0
                      ? <span className="font-bold text-red-700">{p.violationCount} filed</span>
                      : <span className="text-slate-400">None</span>}
                  </td>
                  <td className="px-5 py-3">
                    {p.fineStatus === 'None' && <span className="text-slate-400 text-[11px]">No Fine</span>}
                    {p.fineStatus === 'Pending' && <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded-full text-[11px] font-extrabold">₹{p.fineAmount} Pending</span>}
                    {p.fineStatus === 'Paid' && <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-extrabold">₹{p.fineAmount} Paid</span>}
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
