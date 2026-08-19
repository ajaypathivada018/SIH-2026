import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import type { PropertyDetails } from '../../types/citizen';
import {
  Home,
  MapPin,
  Calendar,
  Recycle,
  UserCheck,
  Edit3,
  CheckCircle2,
  Building,
  Phone,
  Clock,
  Navigation,
  Save,
  X
} from 'lucide-react';

export const MyPropertyPage: React.FC = () => {
  const { user } = useAuth();
  
  const [property, setProperty] = useState<PropertyDetails>({
    propertyId: user?.propertyId || 'PROP-12-8094',
    ownerName: user?.name || 'Ramesh Kumar',
    propertyCategory: 'House',
    address: 'Flat 402, Green Ridge Apartments, 12th Cross, Green Valley Sector',
    ward: user?.ward || 'Ward 12 - Green Valley',
    wardNumber: 12,
    gpsLocation: {
      lat: 12.9716,
      lng: 77.5946,
      formatted: '12.9716° N, 77.5946° E (Verified QR Tag)'
    },
    collectionSchedule: {
      wetWaste: 'Daily at 08:30 AM',
      dryWaste: 'Mon, Wed, Fri at 10:00 AM',
      hazardousWaste: 'First Saturday of Month'
    },
    primaryWasteType: 'Segregated (Wet / Dry / Domestic Hazardous)',
    contactNumber: '+91 98765 43210'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    ownerName: property.ownerName,
    propertyCategory: property.propertyCategory,
    address: property.address,
    contactNumber: property.contactNumber
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProperty((prev) => ({
      ...prev,
      ownerName: formData.ownerName,
      propertyCategory: formData.propertyCategory,
      address: formData.address,
      contactNumber: formData.contactNumber
    }));
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Home className="w-4 h-4" />
            <span>Municipal Property Registry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            My Property Records
          </h1>
          <p className="text-emerald-100/90 text-sm mt-1">
            Registered Municipal Property & Swachh QR Compliance Record
          </p>
        </div>

        <button
          onClick={() => setIsEditing(true)}
          className="px-4 py-2.5 bg-white hover:bg-slate-100 text-emerald-900 font-bold rounded-xl text-xs flex items-center space-x-2 shadow-md transition"
        >
          <Edit3 className="w-4 h-4 text-emerald-600" />
          <span>Edit Property Info</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>Property information updated successfully in municipal database!</span>
        </div>
      )}

      {/* Main Property Info Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Main Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card 1: Core Property Information */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 text-base">Property Identity</h2>
                  <p className="text-xs text-slate-500">Tax & QR Verification Code</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-mono font-bold text-xs rounded-full">
                {property.propertyId}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div>
                <span className="text-slate-400 font-medium block mb-1">Owner Name</span>
                <span className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>{property.ownerName}</span>
                </span>
              </div>

              <div>
                <span className="text-slate-400 font-medium block mb-1">Property Category</span>
                <span className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                  <Home className="w-4 h-4 text-blue-600" />
                  <span>{property.propertyCategory}</span>
                </span>
              </div>

              <div>
                <span className="text-slate-400 font-medium block mb-1">Contact Phone</span>
                <span className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                  <Phone className="w-4 h-4 text-slate-500" />
                  <span>{property.contactNumber}</span>
                </span>
              </div>

              <div>
                <span className="text-slate-400 font-medium block mb-1">Municipal Ward</span>
                <span className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                  <Building className="w-4 h-4 text-amber-600" />
                  <span>{property.ward}</span>
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <span className="text-slate-400 font-medium block text-xs mb-1">Registered Address</span>
              <p className="text-sm font-bold text-slate-800 flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{property.address}</span>
              </p>
            </div>
          </div>

          {/* Card 2: GPS Location & QR Tagging */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Navigation className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-900 text-base">GPS Location & Geo-Tagging</h3>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                Geo-Verified
              </span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-slate-500 font-medium">GPS Coordinates:</span>
                <div className="font-mono font-bold text-slate-900 text-sm mt-0.5">
                  {property.gpsLocation.formatted}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-700 font-bold">Live RFID Tagged</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right 1 Col: Collection Schedule & Waste Category */}
        <div className="space-y-6">
          
          {/* Card 3: Collection Schedule */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-base pb-3 border-b border-slate-100">
              <Calendar className="w-5 h-5 text-emerald-600" />
              <h3>Collection Schedule</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100">
                <div className="font-bold text-emerald-950 flex items-center justify-between">
                  <span>Wet Waste (Green Bin)</span>
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <div className="text-emerald-800 font-semibold mt-1">
                  {property.collectionSchedule.wetWaste}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100">
                <div className="font-bold text-blue-950 flex items-center justify-between">
                  <span>Dry Waste (Blue Bin)</span>
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <div className="text-blue-800 font-semibold mt-1">
                  {property.collectionSchedule.dryWaste}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-red-50 border border-red-100">
                <div className="font-bold text-red-950 flex items-center justify-between">
                  <span>Domestic Hazardous</span>
                  <Clock className="w-3.5 h-3.5 text-red-600" />
                </div>
                <div className="text-red-800 font-semibold mt-1">
                  {property.collectionSchedule.hazardousWaste}
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Primary Waste Type */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-base">
              <Recycle className="w-5 h-5 text-teal-600" />
              <h3>Waste Classification</h3>
            </div>
            <p className="text-xs text-slate-500">
              Mandatory segregation tier assigned for property {property.propertyId}:
            </p>
            <div className="p-3 bg-teal-50 border border-teal-200 rounded-2xl text-xs font-bold text-teal-900">
              {property.primaryWasteType}
            </div>
          </div>

        </div>

      </div>

      {/* Edit Property Info Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-900 flex items-center space-x-2">
                <Edit3 className="w-5 h-5 text-emerald-600" />
                <span>Edit Property Details</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Owner / Resident Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  House / Shop Category
                </label>
                <select
                  value={formData.propertyCategory}
                  onChange={(e) => setFormData({ ...formData, propertyCategory: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="House">House</option>
                  <option value="Apartment Flat">Apartment Flat</option>
                  <option value="Commercial Shop">Commercial Shop</option>
                  <option value="Office Building">Office Building</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Registered Property Address
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Phone Number
                </label>
                <input
                  type="text"
                  required
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-md transition"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
