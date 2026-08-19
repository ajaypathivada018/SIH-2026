import React from 'react';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../types/auth';

import {
  LayoutDashboard,
  Home,
  Truck,
  AlertTriangle,
  ShieldAlert,
  BookOpen,
  Bell,
  MapPin,
  History,
  Building,
  Flame,
  BarChart3,
  Award,
  Landmark,
  Calendar,
  FileText,
  Settings,
  Receipt,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface SidebarItem {
  name: string;
  icon: React.ReactNode;
  badge?: string | number;
  badgeColor?: 'green' | 'blue' | 'red' | 'orange';
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { role, activeTab, setActiveTab, user } = useAuth();

  const citizenNav: SidebarItem[] = [
    { name: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'My Property', icon: <Home className="w-4 h-4" /> },
    { name: 'Collection', icon: <Truck className="w-4 h-4" /> },
    { name: 'Complaints', icon: <AlertTriangle className="w-4 h-4" />, badge: 1, badgeColor: 'orange' },
    { name: 'Violations & Fines', icon: <ShieldAlert className="w-4 h-4" /> },
    { name: 'Guidelines', icon: <BookOpen className="w-4 h-4" /> },
    { name: 'Notifications', icon: <Bell className="w-4 h-4" />, badge: 2, badgeColor: 'green' }
  ];

  const collectorNav: SidebarItem[] = [
    { name: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'Today\'s Route', icon: <MapPin className="w-4 h-4" />, badge: 'Active', badgeColor: 'blue' },
    { name: 'Collections', icon: <Truck className="w-4 h-4" /> },
    { name: 'Violations', icon: <ShieldAlert className="w-4 h-4" />, badge: 3, badgeColor: 'red' },
    { name: 'History', icon: <History className="w-4 h-4" /> },
    { name: 'Notifications', icon: <Bell className="w-4 h-4" /> }
  ];

  const wardMemberNav: SidebarItem[] = [
    { name: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'Ward Overview', icon: <Landmark className="w-4 h-4" /> },
    { name: 'Properties', icon: <Building className="w-4 h-4" /> },
    { name: 'Collections', icon: <Truck className="w-4 h-4" /> },
    { name: 'Complaints', icon: <AlertTriangle className="w-4 h-4" />, badge: 4, badgeColor: 'orange' },
    { name: 'Violations', icon: <ShieldAlert className="w-4 h-4" />, badge: 1, badgeColor: 'red' },
    { name: 'Fine Management', icon: <Receipt className="w-4 h-4" /> },
    { name: 'Hotspots', icon: <Flame className="w-4 h-4" />, badge: 2, badgeColor: 'red' },
    { name: 'Ward Score', icon: <Award className="w-4 h-4" />, badge: '88/100', badgeColor: 'green' },
    { name: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { name: 'Notifications', icon: <Bell className="w-4 h-4" /> },
  ];


  const adminNav: SidebarItem[] = [
    { name: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'All Wards', icon: <Landmark className="w-4 h-4" />, badge: '24 Wards', badgeColor: 'blue' },
    { name: 'Ward Comparison', icon: <BarChart3 className="w-4 h-4" /> },
    { name: 'Hotspots', icon: <Flame className="w-4 h-4" />, badge: 5, badgeColor: 'red' },
    { name: 'Complaints', icon: <AlertTriangle className="w-4 h-4" /> },
    { name: 'Violations', icon: <ShieldAlert className="w-4 h-4" /> },
    { name: 'Fine Collection', icon: <Receipt className="w-4 h-4" /> },
    { name: 'Meetings', icon: <Calendar className="w-4 h-4" /> },
    { name: 'Reports', icon: <FileText className="w-4 h-4" /> },
    { name: 'Settings', icon: <Settings className="w-4 h-4" /> }
  ];

  const navMap: Record<UserRole, SidebarItem[]> = {
    citizen: citizenNav,
    collector: collectorNav,
    ward_member: wardMemberNav,
    admin: adminNav
  };

  const navItems = role ? navMap[role] : citizenNav;

  const roleColors: Record<UserRole, { headerBg: string; activeItem: string; badge: string }> = {
    citizen: {
      headerBg: 'from-emerald-900 to-teal-900 text-emerald-100',
      activeItem: 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-bold',
      badge: 'bg-emerald-500 text-white'
    },
    collector: {
      headerBg: 'from-blue-900 to-slate-900 text-blue-100',
      activeItem: 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-bold',
      badge: 'bg-blue-500 text-white'
    },
    ward_member: {
      headerBg: 'from-amber-900 to-slate-900 text-amber-100',
      activeItem: 'bg-amber-600 text-white shadow-md shadow-amber-600/30 font-bold',
      badge: 'bg-amber-500 text-white'
    },
    admin: {
      headerBg: 'from-indigo-950 to-slate-950 text-indigo-100',
      activeItem: 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold',
      badge: 'bg-indigo-500 text-white'
    }
  };

  const currentTheme = role ? roleColors[role] : roleColors.citizen;

  const getBadgeStyle = (color?: 'green' | 'blue' | 'red' | 'orange') => {
    switch (color) {
      case 'red':
        return 'bg-red-100 text-red-700 font-bold';
      case 'orange':
        return 'bg-amber-100 text-amber-800 font-bold';
      case 'blue':
        return 'bg-blue-100 text-blue-800 font-bold';
      case 'green':
      default:
        return 'bg-emerald-100 text-emerald-800 font-bold';
    }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Drawer Container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-[61px] left-0 h-screen lg:h-[calc(100vh-61px)] w-64 bg-slate-900 text-slate-300 z-40 flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-slate-800 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700">
          
          {/* Active Role Header Box */}
          <div className={`p-3.5 rounded-2xl bg-gradient-to-r ${currentTheme.headerBg} shadow-inner border border-white/10`}>
            <div className="text-[10px] font-bold uppercase tracking-wider opacity-75">
              Active Control Menu
            </div>
            <div className="font-bold text-sm tracking-wide capitalize mt-0.5">
              {role?.replace('_', ' ')} Navigation
            </div>
            <div className="text-[11px] opacity-80 truncate mt-1">
              {user?.ward}
            </div>
          </div>

          {/* Navigation Items List */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all ${
                    isActive
                      ? currentTheme.activeItem
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={isActive ? 'text-white' : 'text-slate-400'}>
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] ${
                        isActive
                          ? 'bg-white/20 text-white font-bold'
                          : getBadgeStyle(item.badgeColor)
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Info */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-950/60 text-[11px] text-slate-400 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-bold">Swachh Smart City 2026</span>
          </div>
          <p className="text-[10px] text-slate-500">
            Segregation & Compliance Monitoring System
          </p>
        </div>
      </aside>
    </>
  );
};
