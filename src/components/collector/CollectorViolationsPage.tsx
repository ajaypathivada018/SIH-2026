import React from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import {
  ShieldAlert,
  MapPin,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const CollectorViolationsPage: React.FC = () => {
  const { violations } = useMunicipal();
  const collectorViolations = violations.filter(v => v.collectorName === 'Suresh V.');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING REVIEW':
        return <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-extrabold rounded-full flex items-center w-fit"><Clock className="w-3.5 h-3.5 mr-1" /> Pending Review</span>;
      case 'REVIEWED':
        return <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-extrabold rounded-full flex items-center w-fit"><CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Reviewed</span>;
      case 'FINE IMPOSED':
        return <span className="px-3 py-1 bg-rose-100 text-rose-800 text-xs font-extrabold rounded-full">Fine Issued</span>;
      default:
        return <span className="px-3 py-1 bg-slate-100 text-slate-800 text-xs font-extrabold rounded-full flex items-center w-fit"><CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Resolved</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-800 via-rose-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center space-x-2 text-rose-300 text-xs font-bold uppercase tracking-wider mb-1">
          <ShieldAlert className="w-4 h-4" />
          <span>Violations Submitted by You</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">My Violation Reports</h1>
        <p className="text-rose-100/90 text-sm mt-1">
          All segregation violations filed during your field collections. Ward Member reviews each submission.
        </p>
      </div>

      {/* Summary Badges */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs text-center">
          <div className="text-2xl font-extrabold text-slate-900">{collectorViolations.length}</div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">Total Filed</div>
        </div>
        <div className="bg-amber-50 rounded-2xl border border-amber-100 p-4 shadow-xs text-center">
          <div className="text-2xl font-extrabold text-amber-700">{collectorViolations.filter(v => v.status === 'PENDING REVIEW').length}</div>
          <div className="text-[11px] text-amber-800 font-medium mt-0.5">Pending Review</div>
        </div>
        <div className="bg-red-50 rounded-2xl border border-red-100 p-4 shadow-xs text-center">
          <div className="text-2xl font-extrabold text-red-700">{collectorViolations.filter(v => v.status === 'FINE IMPOSED').length}</div>
          <div className="text-[11px] text-red-800 font-medium mt-0.5">Fines Issued</div>
        </div>
      </div>

      {/* Violation Cards */}
      <div className="space-y-5">
        {collectorViolations.map((violation) => (
          <div key={violation.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs font-bold px-3 py-1 bg-red-100 text-red-800 rounded-full">
                  {violation.violationNumber}
                </span>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">{violation.violationType}</h3>
                  <div className="flex items-center space-x-1.5 text-slate-500 text-xs font-medium mt-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>{violation.address}</span>
                  </div>
                </div>
              </div>
              {getStatusBadge(violation.status)}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-4">
              {/* Evidence Photo */}
              <div className="md:col-span-3">
                <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                  <img
                    src={violation.evidencePhotoUrl}
                    alt="Violation Evidence"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Details */}
              <div className="md:col-span-9 space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                    <div className="text-slate-400 font-medium mb-0.5">Property</div>
                    <div className="font-bold text-slate-900 font-mono">{violation.propertyId}</div>
                    <div className="text-slate-600 font-medium">{violation.ownerName}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                    <div className="text-slate-400 font-medium mb-0.5">Location</div>
                    <p className="font-medium text-slate-800 flex items-start space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>{violation.address}</span>
                    </p>
                  </div>
                </div>

                {violation.status === 'PENDING REVIEW' && (
                  <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-amber-900 font-semibold">
                    "Violation submitted successfully. Ward Member will review it."
                  </div>
                )}
                {violation.status === 'FINE IMPOSED' && (
                  <div className="bg-red-50 border border-red-200 p-3 rounded-2xl text-red-900 font-semibold">
                    Fine notice has been issued to the resident. Enforcement completed.
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
