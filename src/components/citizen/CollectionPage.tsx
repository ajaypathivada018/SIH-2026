import React, { useState } from 'react';
import type { CollectionLogItem, CollectionStatusType } from '../../types/citizen';
import {
  Truck,
  CheckCircle2,
  Clock,
  AlertOctagon,
  Calendar,
  Recycle,
  Search,
  Check
} from 'lucide-react';


export const CollectionPage: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const sampleCollections: CollectionLogItem[] = [
    {
      id: 'col-101',
      date: '19 Aug 2026',
      timeSlot: '08:30 AM',
      collectorName: 'Suresh V. (Lead)',
      collectorPhone: '+91 98123 45678',
      vehicleId: 'KA-04-E-1029',
      wasteType: 'Wet Waste',
      status: 'Completed',
      remarks: 'Verified 100% segregated wet waste.'
    },
    {
      id: 'col-102',
      date: '18 Aug 2026',
      timeSlot: '08:35 AM',
      collectorName: 'Suresh V. (Lead)',
      collectorPhone: '+91 98123 45678',
      vehicleId: 'KA-04-E-1029',
      wasteType: 'Wet Waste',
      status: 'Completed',
      remarks: 'Collected on schedule.'
    },
    {
      id: 'col-103',
      date: '17 Aug 2026',
      timeSlot: '10:15 AM',
      collectorName: 'Ramesh Kumar S.',
      collectorPhone: '+91 98450 11223',
      vehicleId: 'KA-04-E-1030',
      wasteType: 'Dry Waste',
      status: 'Completed',
      remarks: 'Recyclables cardboard & bottles.'
    },
    {
      id: 'col-104',
      date: '16 Aug 2026',
      timeSlot: '08:30 AM',
      collectorName: 'Suresh V. (Lead)',
      collectorPhone: '+91 98123 45678',
      vehicleId: 'KA-04-E-1029',
      wasteType: 'Wet Waste',
      status: 'Completed',
      remarks: 'Compliant pickup.'
    },
    {
      id: 'col-105',
      date: '15 Aug 2026',
      timeSlot: '09:00 AM',
      collectorName: 'Sanitation Fleet 4',
      collectorPhone: '+91 98000 00000',
      vehicleId: 'KA-04-E-1029',
      wasteType: 'Wet Waste',
      status: 'Missed',
      remarks: 'National Holiday emergency detour. Resolved next day.'
    },
    {
      id: 'col-106',
      date: '14 Aug 2026',
      timeSlot: '10:00 AM',
      collectorName: 'Ramesh Kumar S.',
      collectorPhone: '+91 98450 11223',
      vehicleId: 'KA-04-E-1030',
      wasteType: 'Dry Waste',
      status: 'Completed'
    },
    {
      id: 'col-107',
      date: '20 Aug 2026 (Tomorrow)',
      timeSlot: '08:30 AM Slot',
      collectorName: 'Suresh V. (Assigned)',
      collectorPhone: '+91 98123 45678',
      vehicleId: 'KA-04-E-1029',
      wasteType: 'Wet Waste',
      status: 'Pending',
      remarks: 'Scheduled for tomorrow morning.'
    }
  ];

  const filteredLogs = sampleCollections.filter((item) => {
    const matchesStatus = filterStatus === 'All' || item.status === filterStatus;
    const matchesSearch =
      item.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.wasteType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.collectorName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: CollectionStatusType) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Completed</span>
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-amber-100 text-amber-800 text-xs font-extrabold rounded-full">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Pending</span>
          </span>
        );
      case 'Missed':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-red-100 text-red-800 text-xs font-extrabold rounded-full">
            <AlertOctagon className="w-3.5 h-3.5 text-red-600" />
            <span>Missed</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Truck className="w-4 h-4" />
            <span>Waste Collection Logs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Waste Collection Record
          </h1>
          <p className="text-emerald-100/90 text-sm mt-1">
            Track daily door-to-door sanitation pickups and collector assignments
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20">
          <Check className="w-5 h-5 text-emerald-400" />
          <div className="text-xs">
            <div className="font-bold text-white">August Pickup Rate</div>
            <div className="text-emerald-200">95.8% Successful</div>
          </div>
        </div>
      </div>

      {/* Today's Spotlight Pickup Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
            <Truck className="w-7 h-7" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Today's Collection Spotlight
            </div>
            <div className="text-lg font-extrabold text-slate-900 mt-0.5">
              Morning Wet Waste Pickup — Completed at 08:30 AM
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Collector: <b>Suresh V.</b> (Vehicle #KA-04-E-1029) • Ward 12 Route 4B
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <span className="px-3.5 py-1.5 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Verified Source Segregation</span>
          </span>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Status Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto">
          {['All', 'Completed', 'Pending', 'Missed'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                filterStatus === st
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search collector, date..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Collection History Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Collection History Log</h3>
          <span className="text-xs text-slate-500 font-medium">
            Showing {filteredLogs.length} entries
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Collection Date</th>
                <th className="px-6 py-3">Waste Category</th>
                <th className="px-6 py-3">Collector & Vehicle</th>
                <th className="px-6 py-3">Time Slot</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                    No collection records found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition">
                    <td className="px-6 py-4 font-bold text-slate-900 flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      <span>{log.date}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      <span className="inline-flex items-center space-x-1">
                        <Recycle className="w-3.5 h-3.5 text-teal-600" />
                        <span className="font-semibold">{log.wasteType}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      <div>
                        <div className="font-bold text-slate-900">{log.collectorName}</div>
                        <div className="text-[11px] text-slate-400 font-mono">{log.vehicleId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-mono">
                      {log.timeSlot}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(log.status)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
