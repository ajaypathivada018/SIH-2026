import React, { useState } from 'react';
import type { RouteProperty, CollectorViolation } from '../../types/collector';
import {
  ShieldAlert,
  Camera,
  MapPin,
  CheckCircle2,
  X,
  Send
} from 'lucide-react';

interface ViolationFormModalProps {
  property: RouteProperty;
  onClose: () => void;
  onSubmitViolation: (violation: CollectorViolation) => void;
}

export const ViolationFormModal: React.FC<ViolationFormModalProps> = ({
  property,
  onClose,
  onSubmitViolation
}) => {
  const [violationType, setViolationType] = useState('Unsegregated Wet/Dry Waste at Source');
  const [description, setDescription] = useState('Mixed plastic, food waste, and cardboard handed over in single unsegregated bin.');
  const [photoPreview, setPhotoPreview] = useState<string | null>(
    'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=600&auto=format&fit=crop&q=80'
  );
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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
      const newViolation: CollectorViolation = {
        id: `vio-${Date.now()}`,
        violationNumber: `VIO-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        propertyId: property.propertyId,
        residentName: property.residentName,
        address: property.address,
        violationType,
        description,
        evidencePhotoUrl: photoPreview || undefined,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', Today',
        locationGPS: property.gpsLocation.formatted,
        status: 'PENDING REVIEW'
      };

      onSubmitViolation(newViolation);
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                STATUS: PENDING REVIEW
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                Violation Submitted Successfully!
              </h3>
              <p className="text-amber-800 font-semibold text-xs mt-2 bg-amber-50 p-3 rounded-2xl border border-amber-200">
                "Violation submitted successfully. Ward Member will review it."
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl text-xs transition"
            >
              Return to Route
            </button>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6 pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2 text-xs font-bold text-red-600 uppercase tracking-wider mb-1">
                <ShieldAlert className="w-4 h-4" />
                <span>Sanitation Enforcement Tool</span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Report Waste Segregation Violation
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Property: <b className="text-slate-800">{property.propertyId}</b> ({property.residentName})
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Property Details Display Box */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>Location:</span>
                  <span className="font-mono text-emerald-700">{property.gpsLocation.formatted}</span>
                </div>
                <div className="text-slate-600 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                  <span>{property.address}</span>
                </div>
              </div>

              {/* Violation Type */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Violation Category
                </label>
                <select
                  value={violationType}
                  onChange={(e) => setViolationType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="Unsegregated Wet/Dry Waste at Source">Unsegregated Wet/Dry Waste at Source</option>
                  <option value="Refused Segregation & Hostile Handoff">Refused Segregation & Hostile Handoff</option>
                  <option value="Illegal Commercial Dumping">Illegal Commercial Dumping</option>
                  <option value="Hazardous E-Waste Mixed in Organic Bin">Hazardous E-Waste Mixed in Organic Bin</option>
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Field Collector Observations
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe unsegregated materials observed during collection..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                />
              </div>

              {/* Photo Evidence */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Attach Photo Evidence
                </label>
                {photoPreview ? (
                  <div className="relative w-full h-28 rounded-2xl overflow-hidden border border-slate-300">
                    <img src={photoPreview} alt="Evidence" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotoPreview(null)}
                      className="absolute top-2 right-2 bg-slate-900/80 text-white rounded-full p-1 hover:bg-slate-900"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center p-4 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                    <div className="flex items-center space-x-2 text-slate-600 text-xs font-semibold">
                      <Camera className="w-4 h-4 text-red-500" />
                      <span>Capture Photo Evidence</span>
                    </div>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-2xl shadow-md transition flex items-center justify-center space-x-2 text-sm uppercase tracking-wider"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Submitting Notice...' : 'Submit Violation'}</span>
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
