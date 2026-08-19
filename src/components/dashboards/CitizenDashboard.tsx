import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Truck,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Receipt,
  Leaf,
  Sparkles,
  Clock,
  BookOpen,
  Search,
  ArrowRight
} from 'lucide-react';


export const CitizenDashboard: React.FC = () => {
  const { user, setActiveTab } = useAuth();

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
          <Leaf className="w-80 h-80 text-emerald-300" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>SmartWard Resident Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, Citizen
            </h1>
            <p className="text-emerald-100/90 text-sm mt-1 max-w-xl">
              Hello <span className="font-semibold text-white">{user?.name}</span>! Property <span className="underline font-semibold font-mono">{user?.propertyId || 'PROP-12-8094'}</span> • {user?.ward}.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/30 flex items-center justify-center text-emerald-300">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs text-emerald-200 font-medium">Segregation Index</div>
              <div className="text-xl font-bold text-white">94% Compliant (Grade A+)</div>
            </div>
          </div>
        </div>
      </div>

      {/* 6 Required Dashboard Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Card 1: Collection Today */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Collection Today</span>
            <div className="p-2 bg-emerald-100 rounded-xl text-emerald-700">
              <Truck className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900">Today, 08:30 AM</div>
            <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 inline" />
              <span>Wet Waste Pickup Completed</span>
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Vehicle: <b>KA-04-E-1029</b></span>
            <button
              onClick={() => setActiveTab('Collection')}
              className="text-emerald-700 font-bold hover:underline"
            >
              View Log →
            </button>
          </div>
        </div>

        {/* Card 2: Next Collection */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Next Collection</span>
            <div className="p-2 bg-blue-100 rounded-xl text-blue-700">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900">Tomorrow, 10:00 AM</div>
            <p className="text-xs text-blue-600 font-semibold mt-1 flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 inline" />
              <span>Dry Waste (Recyclable Bin)</span>
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Slot: <b>Morning Route 4B</b></span>
            <span className="text-blue-700 font-bold">On Schedule</span>
          </div>
        </div>

        {/* Card 3: Collection Status */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Collection Status</span>
            <div className="p-2 bg-teal-100 rounded-xl text-teal-700">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-teal-600">On Track (95.8%)</div>
            <p className="text-xs text-slate-500 mt-1">
              23 Pickups Completed in August
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Ward Average: <b>92.1%</b></span>
            <button
              onClick={() => setActiveTab('Collection')}
              className="text-teal-700 font-bold hover:underline"
            >
              Details →
            </button>
          </div>
        </div>

        {/* Card 4: Active Complaints */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Complaints</span>
            <div className="p-2 bg-amber-100 rounded-xl text-amber-700">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900">0 Active</div>
            <p className="text-xs text-slate-500 mt-1">
              1 Complaint Resolved on 18 Aug
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Resolution Rate: <b>100%</b></span>
            <button
              onClick={() => setActiveTab('Complaints')}
              className="text-amber-700 font-bold hover:underline"
            >
              Track Desk →
            </button>
          </div>
        </div>

        {/* Card 5: Violations */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Violations</span>
            <div className="p-2 bg-red-100 rounded-xl text-red-700">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-red-600">1 Flagged</div>
            <p className="text-xs text-slate-500 mt-1">
              Unsegregated waste flagged on 10 Aug
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Notice: <b>VIO-2026-8901</b></span>
            <button
              onClick={() => setActiveTab('Violations & Fines')}
              className="text-red-700 font-bold hover:underline"
            >
              Evidence Photo →
            </button>
          </div>
        </div>

        {/* Card 6: Outstanding Fine */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Outstanding Fine</span>
            <div className="p-2 bg-emerald-100 rounded-xl text-emerald-700">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900">₹250 Due</div>
            <p className="text-xs text-slate-500 mt-1">
              Municipal Swachh Penalty
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Due Date: <b>31 Aug 2026</b></span>
            <button
              onClick={() => setActiveTab('Violations & Fines')}
              className="text-emerald-700 font-bold hover:underline"
            >
              Pay Online →
            </button>
          </div>
        </div>

      </div>

      {/* Quick Actions Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <span>Citizen Quick Actions</span>
          </h2>
          <p className="text-xs text-slate-500">
            Instant shortcuts for common citizen requests and municipal reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Action 1: Report Missed Collection */}
          <button
            onClick={() => setActiveTab('Complaints')}
            className="p-4 rounded-2xl bg-amber-50/80 hover:bg-amber-100/80 border border-amber-200 text-left transition flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-xs">
                <Truck className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-amber-600 group-hover:translate-x-1 transition" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">Report Missed Collection</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Dispatches morning backup truck</p>
            </div>
          </button>

          {/* Action 2: Report Garbage Dumping */}
          <button
            onClick={() => setActiveTab('Complaints')}
            className="p-4 rounded-2xl bg-red-50/80 hover:bg-red-100/80 border border-red-200 text-left transition flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-xs">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-red-600 group-hover:translate-x-1 transition" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">Report Garbage Dumping</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Upload photo & GPS location</p>
            </div>
          </button>

          {/* Action 3: View Guidelines */}
          <button
            onClick={() => setActiveTab('Guidelines')}
            className="p-4 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200 text-left transition flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <BookOpen className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">View Segregation Rules</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Wet, Dry & Hazardous guide</p>
            </div>
          </button>

          {/* Action 4: Track Complaint */}
          <button
            onClick={() => setActiveTab('Complaints')}
            className="p-4 rounded-2xl bg-blue-50/80 hover:bg-blue-100/80 border border-blue-200 text-left transition flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                <Search className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">Track Complaint</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Check status & officer notes</p>
            </div>
          </button>

        </div>
      </div>

    </div>
  );
};
