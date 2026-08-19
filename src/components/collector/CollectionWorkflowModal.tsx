import React, { useState } from 'react';
import type { RouteProperty, CollectorWasteType } from '../../types/collector';
import {
  Truck,
  CheckCircle2,
  AlertTriangle,
  Camera,
  X,
  ShieldAlert,
  Leaf,
  FileText
} from 'lucide-react';

interface CollectionWorkflowModalProps {
  property: RouteProperty;
  onClose: () => void;
  onCompleteCollection: (propertyId: string, wasteType: CollectorWasteType, photoUrl?: string) => void;
  onTriggerViolation: (property: RouteProperty) => void;
}

export const CollectionWorkflowModal: React.FC<CollectionWorkflowModalProps> = ({
  property,
  onClose,
  onCompleteCollection,
  onTriggerViolation
}) => {
  const [selectedWasteType, setSelectedWasteType] = useState<CollectorWasteType>('Wet');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleFinish = () => {
    onCompleteCollection(property.id, selectedWasteType, photoPreview || undefined);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-2 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
            <Truck className="w-4 h-4" />
            <span>Field Collection Workflow</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Log Collection — {property.propertyId}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {property.residentName} • {property.address}
          </p>
        </div>

        {/* Step 1: Waste Type Selector */}
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              1. Select Waste Segregation Category
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              
              {/* Wet Waste */}
              <button
                type="button"
                onClick={() => setSelectedWasteType('Wet')}
                className={`p-3.5 rounded-2xl border text-left transition flex flex-col justify-between ${
                  selectedWasteType === 'Wet'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/20 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Leaf className="w-5 h-5 text-emerald-600" />
                  {selectedWasteType === 'Wet' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                </div>
                <span className="text-xs">Wet Waste</span>
              </button>

              {/* Dry Waste */}
              <button
                type="button"
                onClick={() => setSelectedWasteType('Dry')}
                className={`p-3.5 rounded-2xl border text-left transition flex flex-col justify-between ${
                  selectedWasteType === 'Dry'
                    ? 'bg-blue-50 border-blue-500 text-blue-950 ring-2 ring-blue-500/20 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  {selectedWasteType === 'Dry' && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                </div>
                <span className="text-xs">Dry Waste</span>
              </button>

              {/* Mixed Waste (Triggers Violation) */}
              <button
                type="button"
                onClick={() => setSelectedWasteType('Mixed')}
                className={`p-3.5 rounded-2xl border text-left transition flex flex-col justify-between ${
                  selectedWasteType === 'Mixed'
                    ? 'bg-red-50 border-red-500 text-red-950 ring-2 ring-red-500/20 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  {selectedWasteType === 'Mixed' && <CheckCircle2 className="w-4 h-4 text-red-600" />}
                </div>
                <span className="text-xs">Mixed Waste</span>
              </button>

            </div>
          </div>

          {/* Step 2: Optional Photo Upload */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              2. Upload Collection Proof Photo (Optional)
            </label>
            {photoPreview ? (
              <div className="relative w-full h-32 rounded-2xl overflow-hidden border border-slate-300">
                <img src={photoPreview} alt="Collection Proof" className="w-full h-full object-cover" />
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
                  <Camera className="w-4 h-4 text-slate-500" />
                  <span>Snap Doorstep Photo</span>
                </div>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Step 3: Action Buttons based on Waste Segregation */}
          <div className="pt-4 border-t border-slate-100">
            {selectedWasteType === 'Mixed' ? (
              <div className="space-y-3">
                <div className="bg-red-50 border border-red-200 p-3.5 rounded-2xl text-xs text-red-900 font-semibold flex items-start space-x-2">
                  <ShieldAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <span>
                    Unsegregated waste detected at source! This property violates Swachh Segregation Guidelines.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onTriggerViolation(property)}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 text-sm uppercase tracking-wider animate-pulse"
                >
                  <ShieldAlert className="w-5 h-5" />
                  <span>REPORT VIOLATION NOW</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-md transition flex items-center justify-center space-x-2 text-sm"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>MARK COLLECTION COMPLETED</span>
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
