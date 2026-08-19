import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

// Citizen pages
import { CitizenDashboard } from '../dashboards/CitizenDashboard';
import { MyPropertyPage } from '../citizen/MyPropertyPage';
import { CollectionPage } from '../citizen/CollectionPage';
import { ComplaintsPage } from '../citizen/ComplaintsPage';
import { ViolationsPage } from '../citizen/ViolationsPage';
import { GuidelinesPage } from '../citizen/GuidelinesPage';
import { NotificationsPage } from '../citizen/NotificationsPage';

// Collector pages
import { CollectorDashboard } from '../dashboards/CollectorDashboard';
import { TodaysRoutePage } from '../collector/TodaysRoutePage';
import { CollectorHistoryPage } from '../collector/CollectorHistoryPage';
import { CollectorViolationsPage } from '../collector/CollectorViolationsPage';
import { CollectorPerformancePage } from '../collector/CollectorPerformancePage';
import { CollectorNotificationsPage } from '../collector/CollectorNotificationsPage';

// Ward Member pages
import { WardMemberDashboard } from '../dashboards/WardMemberDashboard';
import { WardOverviewPage } from '../wardmember/WardOverviewPage';
import { WardPropertiesPage } from '../wardmember/WardPropertiesPage';
import { WardCollectionsPage } from '../wardmember/WardCollectionsPage';
import { WardComplaintsPage } from '../wardmember/WardComplaintsPage';
import { WardViolationsPage } from '../wardmember/WardViolationsPage';
import { FineManagementPage } from '../wardmember/FineManagementPage';
import { HotspotsPage } from '../wardmember/HotspotsPage';
import { WardScorePage } from '../wardmember/WardScorePage';

// Admin
import { AdminDashboard } from '../dashboards/AdminDashboard';
import { AdminAllWardsPage } from '../admin/AdminAllWardsPage';
import { AdminWardComparisonPage } from '../admin/AdminWardComparisonPage';
import { AdminHotspotsPage } from '../admin/AdminHotspotsPage';
import { AdminComplaintsPage } from '../admin/AdminComplaintsPage';
import { AdminViolationsPage } from '../admin/AdminViolationsPage';
import { AdminFineCollectionPage } from '../admin/AdminFineCollectionPage';
import { AdminMeetingsPage } from '../admin/AdminMeetingsPage';
import { AdminReportsPage } from '../admin/AdminReportsPage';

import { PlaceholderView } from '../common/PlaceholderView';

export const AppLayout: React.FC = () => {
  const { role, activeTab } = useAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const renderContent = () => {
    // ── Citizen Routes ──
    if (role === 'citizen') {
      switch (activeTab) {
        case 'Dashboard':          return <CitizenDashboard />;
        case 'My Property':        return <MyPropertyPage />;
        case 'Collection':         return <CollectionPage />;
        case 'Complaints':         return <ComplaintsPage />;
        case 'Violations & Fines': return <ViolationsPage />;
        case 'Guidelines':         return <GuidelinesPage />;
        case 'Notifications':      return <NotificationsPage />;
        default:                   return <CitizenDashboard />;
      }
    }

    // ── Collector Routes ──
    if (role === 'collector') {
      switch (activeTab) {
        case 'Dashboard':       return <CollectorDashboard />;
        case "Today's Route":   return <TodaysRoutePage />;
        case 'Collections':     return <CollectorPerformancePage />;
        case 'Violations':      return <CollectorViolationsPage />;
        case 'History':         return <CollectorHistoryPage />;
        case 'Notifications':   return <CollectorNotificationsPage />;
        default:                return <CollectorDashboard />;
      }
    }

    // ── Ward Member Routes ──
    if (role === 'ward_member') {
      switch (activeTab) {
        case 'Dashboard':       return <WardMemberDashboard />;
        case 'Ward Overview':   return <WardOverviewPage />;
        case 'Properties':      return <WardPropertiesPage />;
        case 'Collections':     return <WardCollectionsPage />;
        case 'Complaints':      return <WardComplaintsPage />;
        case 'Violations':      return <WardViolationsPage />;
        case 'Fine Management': return <FineManagementPage />;
        case 'Hotspots':        return <HotspotsPage />;
        case 'Ward Score':      return <WardScorePage />;
        case 'Analytics':       return <PlaceholderView title="Ward Analytics" />;
        case 'Notifications':   return <PlaceholderView title="Ward Notifications" />;
        default:                return <WardMemberDashboard />;
      }
    }

    // ── Admin Routes ──
    if (role === 'admin') {
      switch (activeTab) {
        case 'Dashboard':       return <AdminDashboard />;
        case 'All Wards':       return <AdminAllWardsPage />;
        case 'Ward Comparison': return <AdminWardComparisonPage />;
        case 'Hotspots':        return <AdminHotspotsPage />;
        case 'Complaints':      return <AdminComplaintsPage />;
        case 'Violations':      return <AdminViolationsPage />;
        case 'Fine Collection': return <AdminFineCollectionPage />;
        case 'Meetings':        return <AdminMeetingsPage />;
        case 'Reports':         return <AdminReportsPage />;
        default:                return <AdminDashboard />;
      }
    }

    return <PlaceholderView title={activeTab} />;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar onToggleMobileSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)} />
      <div className="flex-1 flex">
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};
