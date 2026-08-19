import React, { useState } from 'react';
import type { RouteProperty, CollectorWasteType, CollectorViolation } from '../../types/collector';
import { CollectionWorkflowModal } from './CollectionWorkflowModal';
import { ViolationFormModal } from './ViolationFormModal';
import {
  MapPin,
  Truck,
  CheckCircle2,
  Clock,
  AlertOctagon,
  Navigation,
  Search,
  Check,
  X
} from 'lucide-react';

export const TodaysRoutePage: React.FC = () => {
  const [properties, setProperties] = useState<RouteProperty[]>([
    {
      id: 'prop-1',
      propertyId: 'PROP-12-8094',
      category: 'House',
      residentName: 'Ramesh Kumar',
      phone: '+91 98765 43210',
      address: 'Flat 402, Green Ridge Apartments, 12th Cross, Green Valley Sector',
      gpsLocation: { lat: 12.9716, lng: 77.5946, formatted: '12.9716° N, 77.5946° E' },
      status: 'Completed',
      wasteType: 'Wet',
      collectionTime: '08:30 AM'
    },
    {
      id: 'prop-2',
      propertyId: 'PROP-12-8095',
      category: 'Apartment Flat',
      residentName: 'Priya Sharma',
      phone: '+91 98111 22334',
      address: 'Flat 403, Green Ridge Apartments, 12th Cross',
      gpsLocation: { lat: 12.9718, lng: 77.5948, formatted: '12.9718° N, 77.5948° E' },
      status: 'Completed',
      wasteType: 'Wet',
      collectionTime: '08:35 AM'
    },
    {
      id: 'prop-3',
      propertyId: 'PROP-12-8096',
      category: 'Commercial Shop',
      residentName: 'Gupta Traders',
      phone: '+91 98222 33445',
      address: 'Shop #12, Sector 4 Main Market Road',
      gpsLocation: { lat: 12.9722, lng: 77.5952, formatted: '12.9722° N, 77.5952° E' },
      status: 'Pending',
      wasteType: 'Dry'
    },
    {
      id: 'prop-4',
      propertyId: 'PROP-12-8097',
      category: 'House',
      residentName: 'Sunil Mehta',
      phone: '+91 98333 44556',
      address: 'Villa 14, Eco Green Enclave, 14th Main',
      gpsLocation: { lat: 12.9728, lng: 77.5958, formatted: '12.9728° N, 77.5958° E' },
      status: 'Pending'
    },
    {
      id: 'prop-5',
      propertyId: 'PROP-12-8098',
      category: 'House',
      residentName: 'Vikram Singh',
      phone: '+91 98444 55667',
      address: 'House #88, 15th Cross, Sector 4',
      gpsLocation: { lat: 12.9735, lng: 77.5965, formatted: '12.9735° N, 77.5965° E' },
      status: 'Missed',
      wasteType: 'Mixed',
      violationReported: true
    }
  ]);

  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Active Modals
  const [selectedWorkflowProp, setSelectedWorkflowProp] = useState<RouteProperty | null>(null);
  const [selectedViolationProp, setSelectedViolationProp] = useState<RouteProperty | null>(null);
  const [selectedGpsModal, setSelectedGpsModal] = useState<RouteProperty | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCompleteCollection = (propertyId: string, wasteType: CollectorWasteType, photoUrl?: string) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId
          ? {
              ...p,
              status: 'Completed',
              wasteType,
              collectionTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              photoUrl
            }
          : p
      )
    );
    setSelectedWorkflowProp(null);
    triggerToast('Collection Marked COMPLETED Successfully!');
  };

  const handleViolationSubmit = (violation: CollectorViolation) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.propertyId === violation.propertyId
          ? {
              ...p,
              status: 'Missed',
              wasteType: 'Mixed',
              violationReported: true
            }
          : p
      )
    );
    setSelectedViolationProp(null);
    setSelectedWorkflowProp(null);
    triggerToast('Violation Submitted Successfully! Sent for Ward Member Review.');
  };

  const filteredProperties = properties.filter((p) => {
    const matchesFilter = filterStatus === 'All' || p.status === filterStatus;
    const matchesSearch =
      p.propertyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.residentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const completedCount = properties.filter((p) => p.status === 'Completed').length;
  const pendingCount = properties.filter((p) => p.status === 'Pending').length;
  const missedCount = properties.filter((p) => p.status === 'Missed').length;

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-800 via-indigo-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Navigation className="w-4 h-4" />
            <span>Ward 12 Field Route Desk</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Today's Assigned Route
          </h1>
          <p className="text-blue-100/90 text-sm mt-1">
            Route 4B — Sector 4 & Green Ridge Enclave (210 Target Properties)
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/30 flex items-center justify-center text-blue-300 font-bold">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-blue-200 font-medium">Route Completion</div>
            <div className="text-xl font-extrabold text-white">
              {Math.round((completedCount / properties.length) * 100)}%
            </div>
          </div>
        </div>
      </div>

      {toastMessage && (
        <div className="bg-emerald-500 text-white p-4 rounded-2xl font-bold text-xs shadow-lg flex items-center justify-between animate-in fade-in">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Toolbar: Status Filter Pills & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto">
          {[
            { label: 'All', count: properties.length },
            { label: 'Pending', count: pendingCount },
            { label: 'Completed', count: completedCount },
            { label: 'Missed', count: missedCount }
          ].map((st) => (
            <button
              key={st.label}
              onClick={() => setFilterStatus(st.label)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                filterStatus === st.label
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{st.label}</span>
              <span className={`px-1.5 py-0.5 text-[10px] rounded-full ${filterStatus === st.label ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-800'}`}>
                {st.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search property ID or address..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Property Route List/Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Route Assigned Properties</h3>
          <span className="text-xs text-slate-500 font-medium">
            Showing {filteredProperties.length} properties
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Property ID & Type</th>
                <th className="px-6 py-3">Resident & Address</th>
                <th className="px-6 py-3">GPS Location</th>
                <th className="px-6 py-3">Waste Category</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredProperties.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-6 py-4">
                    <div className="font-mono font-bold text-slate-900">{item.propertyId}</div>
                    <div className="text-[11px] text-slate-500 font-normal">{item.category}</div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{item.residentName}</div>
                    <div className="text-[11px] text-slate-500 flex items-center space-x-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-red-500 flex-shrink-0" />
                      <span className="truncate max-w-xs">{item.address}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    <button
                      onClick={() => setSelectedGpsModal(item)}
                      className="font-mono text-[11px] text-blue-600 hover:underline flex items-center space-x-1"
                    >
                      <Navigation className="w-3 h-3" />
                      <span>{item.gpsLocation.formatted}</span>
                    </button>
                  </td>

                  <td className="px-6 py-4">
                    {item.wasteType ? (
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          item.wasteType === 'Wet'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.wasteType === 'Dry'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {item.wasteType} Waste
                      </span>
                    ) : (
                      <span className="text-slate-400 font-normal">Not Logged</span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    {item.status === 'Completed' ? (
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-extrabold rounded-full inline-flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Completed ({item.collectionTime})</span>
                      </span>
                    ) : item.status === 'Pending' ? (
                      <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-[11px] font-extrabold rounded-full inline-flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>Pending</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-red-100 text-red-800 text-[11px] font-extrabold rounded-full inline-flex items-center space-x-1">
                        <AlertOctagon className="w-3.5 h-3.5 text-red-600" />
                        <span>Missed / Flagged</span>
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedWorkflowProp(item)}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-xs"
                    >
                      {item.status === 'Completed' ? 'Re-Log' : 'Start Collection'}
                    </button>
                    {item.status !== 'Completed' && (
                      <button
                        onClick={() => handleCompleteCollection(item.id, 'Wet')}
                        className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
                        title="Quick Mark Completed"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-600 inline" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* GPS Location Modal */}
      {selectedGpsModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setSelectedGpsModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="mb-4">
              <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                GPS Landmark Location
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-2">
                {selectedGpsModal.propertyId}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{selectedGpsModal.address}</p>
            </div>
            <div className="bg-slate-900 rounded-2xl p-6 text-white text-center space-y-3">
              <Navigation className="w-10 h-10 text-blue-400 mx-auto" />
              <div className="font-mono text-sm font-bold text-emerald-400">
                {selectedGpsModal.gpsLocation.formatted}
              </div>
              <p className="text-xs text-slate-400">
                Doorstep Swachh QR Tagged • Resident: {selectedGpsModal.residentName} ({selectedGpsModal.phone})
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Workflow Modal */}
      {selectedWorkflowProp && (
        <CollectionWorkflowModal
          property={selectedWorkflowProp}
          onClose={() => setSelectedWorkflowProp(null)}
          onCompleteCollection={handleCompleteCollection}
          onTriggerViolation={(prop) => {
            setSelectedWorkflowProp(null);
            setSelectedViolationProp(prop);
          }}
        />
      )}

      {/* Violation Form Modal */}
      {selectedViolationProp && (
        <ViolationFormModal
          property={selectedViolationProp}
          onClose={() => setSelectedViolationProp(null)}
          onSubmitViolation={handleViolationSubmit}
        />
      )}

    </div>
  );
};
