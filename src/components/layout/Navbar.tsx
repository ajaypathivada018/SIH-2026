import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Recycle,
  Bell,
  LogOut,
  ChevronDown,
  Building,
  ShieldCheck,
  Truck,
  Building2,
  UserCheck,
  CheckCircle2
} from 'lucide-react';


interface NavbarProps {
  onToggleMobileSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleMobileSidebar }) => {
  const { user, role, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const roleStyles = {
    citizen: {
      label: 'Citizen Portal',
      badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      icon: <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
    },
    collector: {
      label: 'Collector Field Ops',
      badgeBg: 'bg-blue-100 text-blue-800 border-blue-300',
      icon: <Truck className="w-3.5 h-3.5 text-blue-600" />
    },
    ward_member: {
      label: 'Ward Councillor',
      badgeBg: 'bg-amber-100 text-amber-800 border-amber-300',
      icon: <Building2 className="w-3.5 h-3.5 text-amber-600" />
    },
    admin: {
      label: 'Municipal Commissioner',
      badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
    }
  };

  const currentRoleStyle = role ? roleStyles[role] : roleStyles.citizen;

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Left Side: Mobile Menu Button & Brand */}
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
            aria-label="Open sidebar menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
              <Recycle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-slate-900 tracking-tight text-lg leading-tight">
                  SMARTWARD
                </span>
                <span className={`hidden sm:inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ${currentRoleStyle.badgeBg}`}>
                  {currentRoleStyle.icon}
                  <span>{currentRoleStyle.label}</span>
                </span>
              </div>
              <p className="text-[10px] text-slate-500 hidden md:block font-medium">
                Municipal Waste & Segregation Portal
              </p>
            </div>
          </div>
        </div>

        {/* Center: Ward Badge / Info */}
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-xs font-semibold text-slate-700">
          <Building className="w-3.5 h-3.5 text-slate-500" />
          <span>{user?.ward || 'Ward 12 - Green Valley'}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">Live System</span>
        </div>

        {/* Right Side: Notifications & User Profile */}
        <div className="flex items-center space-x-3">
          
          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition relative"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="font-bold text-slate-900 text-sm">System Notifications</h4>
                  <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    2 New
                  </span>
                </div>
                <div className="space-y-3 pt-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                    <div className="font-bold text-emerald-900 flex items-center justify-between">
                      <span>Daily Segregation Alert</span>
                      <span className="text-[10px] text-emerald-700 font-normal">10m ago</span>
                    </div>
                    <p className="text-emerald-800 mt-1">Morning wet/dry waste collection completed on schedule.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900 flex items-center justify-between">
                      <span>Ward Score Updated</span>
                      <span className="text-[10px] text-slate-500 font-normal">1h ago</span>
                    </div>
                    <p className="text-slate-600 mt-1">Ward 12 segregation index reached 89.2% today.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 transition border border-transparent hover:border-slate-200"
            >
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                alt={user?.name || 'User Avatar'}
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-emerald-500/30"
              />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-slate-900 line-clamp-1">
                  {user?.name}
                </div>
                <div className="text-[10px] text-slate-500 font-medium capitalize">
                  {user?.designation || role?.replace('_', ' ')}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
                <div className="p-2 bg-slate-50 rounded-xl mb-2">
                  <div className="text-xs font-bold text-slate-900">{user?.name}</div>
                  <div className="text-[11px] text-slate-500 truncate">{user?.email}</div>
                  <div className="mt-1.5 flex items-center space-x-1 text-[10px] text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Verified Municipal Identity</span>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="px-3 py-2 text-slate-600 font-medium border-t border-slate-100">
                    Role: <span className="font-bold text-slate-900 capitalize">{role?.replace('_', ' ')}</span>
                  </div>
                  {user?.propertyId && (
                    <div className="px-3 py-1 text-slate-600 text-[11px]">
                      Property ID: <span className="font-mono font-semibold">{user.propertyId}</span>
                    </div>
                  )}
                  {user?.assignedRoute && (
                    <div className="px-3 py-1 text-slate-600 text-[11px]">
                      Route: <span className="font-semibold">{user.assignedRoute}</span>
                    </div>
                  )}
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      logout();
                    }}
                    className="w-full mt-2 flex items-center space-x-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-xl font-bold transition text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
