import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Layers,
  CheckCircle2,
  Building,
  SlidersHorizontal,
  Plus,
  Filter,
  Download,
  ArrowUpRight
} from 'lucide-react';


interface PlaceholderViewProps {
  title: string;
}

export const PlaceholderView: React.FC<PlaceholderViewProps> = ({ title }) => {
  const { role, user, setActiveTab } = useAuth();

  return (
    <div className="space-y-6">
      
      {/* Header Breadcrumb & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-1">
            <span className="capitalize">{role?.replace('_', ' ')} Portal</span>
            <span>/</span>
            <span className="text-emerald-700 font-bold">{title}</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
        </div>

        <div className="flex items-center space-x-3">
          <button className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter</span>
          </button>
          <button className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition">
            <Download className="w-3.5 h-3.5" />
            <span>Export Data</span>
          </button>
          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 transition shadow-sm">
            <Plus className="w-4 h-4" />
            <span>New Action</span>
          </button>
        </div>
      </div>

      {/* Main Section Content Card */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs text-center flex flex-col items-center justify-center min-h-[380px]">
        
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4 shadow-inner">
          <Layers className="w-8 h-8" />
        </div>

        <div className="max-w-md space-y-2">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold rounded-full">
            {role?.replace('_', ' ').toUpperCase()} SUB-SYSTEM
          </span>
          <h2 className="text-xl font-bold text-slate-900">
            {title} Control Desk
          </h2>
          <p className="text-slate-500 text-xs leading-relaxed">
            This module represents the <span className="font-semibold text-slate-700">{title}</span> section of SmartWard for <span className="font-semibold text-slate-700">{user?.ward}</span>. The initial authentication, role routing, and navigation layout foundation is fully active.
          </p>
        </div>

        {/* Feature Status Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl w-full text-left">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
            <div className="flex items-center space-x-1.5 text-emerald-600 font-bold mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Role Authenticated</span>
            </div>
            <p className="text-[11px] text-slate-500">Access granted for user role: {role}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
            <div className="flex items-center space-x-1.5 text-blue-600 font-bold mb-1">
              <Building className="w-4 h-4" />
              <span>Ward Synced</span>
            </div>
            <p className="text-[11px] text-slate-500">Connected to {user?.ward}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
            <div className="flex items-center space-x-1.5 text-amber-600 font-bold mb-1">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Modular Phase</span>
            </div>
            <p className="text-[11px] text-slate-500">Ready for detailed phase feature hooks</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 w-full max-w-md flex justify-center">
          <button
            onClick={() => setActiveTab('Dashboard')}
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
          >
            <span>Return to {role?.replace('_', ' ')} Dashboard</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
