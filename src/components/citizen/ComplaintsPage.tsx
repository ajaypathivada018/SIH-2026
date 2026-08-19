import React, { useState } from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import {
  AlertTriangle,
  PlusCircle,
  CheckCircle2,
  MapPin,
  Send,
  FileText,
  UserCheck,
  Camera,
  X
} from 'lucide-react';


export const ComplaintsPage: React.FC = () => {
  const { complaints: allComplaints, submitComplaint } = useMunicipal();
  const complaints = allComplaints.filter(c => c.citizenPropertyId === 'PROP-12-8090');
  
  const [activeTab, setActiveTab] = useState<'track' | 'new'>('track');

  // Form State
  const [complaintType, setComplaintType] = useState<string>('Missed Collection');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Green Ridge Apartments, Ward 12');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      const newComplaint = {
        id: `c-${Date.now()}`,
        ticketNumber: `TKT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        type: complaintType,
        description,
        location,
        photoUrl: photoPreview || undefined,
        wardNumber: 12,
        citizenPropertyId: 'PROP-12-8090',
        priority: 'Medium' as const,
        reportedBy: 'Dheeraj Kumar',
        createdAt: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        status: 'NEW' as const,
      };

      submitComplaint(newComplaint);
      setSubmitting(false);
      setSubmittedSuccess(true);
      setDescription('');
      setPhotoPreview(null);
      setTimeout(() => {
        setSubmittedSuccess(false);
        setActiveTab('track');
      }, 2000);
    }, 800);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'NEW':
        return (
          <span className="px-2.5 py-1 bg-blue-100 text-blue-800 font-extrabold text-[11px] rounded-full">
            NEW
          </span>
        );
      case 'ASSIGNED':
        return (
          <span className="px-2.5 py-1 bg-indigo-100 text-indigo-800 font-extrabold text-[11px] rounded-full">
            ASSIGNED
          </span>
        );
      case 'IN PROGRESS':
        return (
          <span className="px-2.5 py-1 bg-amber-100 text-amber-800 font-extrabold text-[11px] rounded-full">
            IN PROGRESS
          </span>
        );
      case 'RESOLVED':
        return (
          <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-extrabold text-[11px] rounded-full">
            RESOLVED
          </span>
        );
    }
  };

  const getStatusProgressWidth = (status: string) => {
    switch (status) {
      case 'NEW':
        return '25%';
      case 'ASSIGNED':
        return '50%';
      case 'IN PROGRESS':
        return '75%';
      case 'RESOLVED':
        return '100%';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-800 via-orange-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
            <AlertTriangle className="w-4 h-4" />
            <span>Citizen Grievance Redressal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Sanitation Complaints Portal
          </h1>
          <p className="text-amber-100/90 text-sm mt-1">
            Report waste management issues directly to Ward 12 Municipal Officers
          </p>
        </div>

        {/* Tab Switching Buttons */}
        <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/20">
          <button
            onClick={() => setActiveTab('track')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'track'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-amber-100 hover:text-white'
            }`}
          >
            Track Complaints ({complaints.length})
          </button>
          <button
            onClick={() => setActiveTab('new')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeTab === 'new'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-amber-100 hover:text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4 text-emerald-600 inline" />
            <span>New Complaint</span>
          </button>
        </div>
      </div>

      {/* View 1: Create New Complaint */}
      {activeTab === 'new' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs max-w-3xl mx-auto space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
              <PlusCircle className="w-6 h-6 text-amber-600" />
              <span>File a Sanitation Complaint</span>
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              Select complaint category, attach photo evidence, and submit for instant officer assignment.
            </p>
          </div>

          {submittedSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-bold text-emerald-950">Complaint Filed Successfully!</h3>
              <p className="text-xs text-emerald-800">
                Your ticket has been dispatched to Ward 12 Officers. Redirecting to tracking desk...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                  Complaint Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {(
                    [
                      'Missed Collection',
                      'Garbage Dumping',
                      'Overflowing Garbage',
                      'Unsegregated Waste',
                      'Other'
                    ] as string[]
                  ).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setComplaintType(type)}
                      className={`p-3 rounded-2xl border text-xs font-bold text-left transition flex items-center justify-between ${
                        complaintType === type
                          ? 'bg-amber-50 border-amber-500 text-amber-950 ring-2 ring-amber-500/20'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{type}</span>
                      {complaintType === type && (
                        <CheckCircle2 className="w-4 h-4 text-amber-600" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Detailed Description
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the waste issue, landmark, or vehicle timing..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              {/* Location Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Location / Address & GPS Landmark
                </label>
                <div className="relative">
                  <MapPin className="w-5 h-5 text-red-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Photo Upload Simulator */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Photo Evidence (Optional)
                </label>
                {photoPreview ? (
                  <div className="relative w-40 h-28 rounded-2xl overflow-hidden border-2 border-amber-500">
                    <img src={photoPreview} alt="Evidence Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotoPreview(null)}
                      className="absolute top-1 right-1 bg-slate-900/80 text-white rounded-full p-1 hover:bg-slate-900"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50/50 hover:bg-slate-100 transition cursor-pointer">
                    <div className="text-center space-y-1">
                      <Camera className="w-8 h-8 text-slate-400 mx-auto" />
                      <div className="text-xs font-bold text-slate-700">Click to upload photo evidence</div>
                      <div className="text-[10px] text-slate-400">JPG, PNG up to 5MB</div>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-2xl shadow-md transition flex items-center justify-center space-x-2 text-sm"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Dispatching Ticket...' : 'Submit Complaint Ticket'}</span>
              </button>

            </form>
          )}
        </div>
      )}

      {/* View 2: Complaint Tracking */}
      {activeTab === 'track' && (
        <div className="space-y-5">
          {complaints.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 text-center space-y-3">
              <FileText className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-bold text-slate-800 text-base">No Active Complaints</h3>
              <p className="text-slate-500 text-xs">You have no pending sanitation tickets.</p>
            </div>
          ) : (
            complaints.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-xs font-bold px-3 py-1 bg-slate-100 text-slate-800 rounded-full">
                      {item.ticketNumber}
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-base">{item.type}</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-400 font-medium">Logged: {item.createdAt}</span>
                    {getStatusBadge(item.status)}
                  </div>
                </div>

                {/* Body Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-medium block mb-1">Issue Description</span>
                    <p className="font-medium text-slate-800 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block mb-1">Location Landmark</span>
                    <p className="font-medium text-slate-800 bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center space-x-1.5">
                      <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                </div>

                {/* Status Progress Bar */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>Resolution Status</span>
                    <span className="text-amber-700">{item.status}</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: getStatusProgressWidth(item.status) }}
                    />
                  </div>
                  <div className="grid grid-cols-4 text-[10px] font-bold text-slate-400 text-center pt-1">
                    <span className={item.status === 'NEW' ? 'text-amber-600 font-bold' : ''}>1. NEW</span>
                    <span className={item.status === 'ASSIGNED' ? 'text-amber-600 font-bold' : ''}>2. ASSIGNED</span>
                    <span className={item.status === 'IN PROGRESS' ? 'text-amber-600 font-bold' : ''}>3. IN PROGRESS</span>
                    <span className={item.status === 'RESOLVED' ? 'text-emerald-600 font-bold' : ''}>4. RESOLVED</span>
                  </div>
                </div>

                {/* Assigned Officer & Resolution Notes */}
                {item.assignedOfficer && (
                  <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-600 border-t border-slate-100">
                    <div className="flex items-center space-x-2">
                      <UserCheck className="w-4 h-4 text-emerald-600" />
                      <span>Assigned Officer: <b>{item.assignedOfficer}</b></span>
                    </div>
                    {item.resolutionNote && (
                      <span className="text-emerald-700 font-semibold italic bg-emerald-50 px-3 py-1 rounded-xl">
                        Note: {item.resolutionNote}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
};
