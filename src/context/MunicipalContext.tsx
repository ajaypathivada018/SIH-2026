import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

// ── Shared types ─────────────────────────────────────────────────────────────

export type ViolationStatus = 'PENDING REVIEW' | 'APPROVED' | 'REJECTED' | 'FINE IMPOSED' | 'RESOLVED';
export type FineStatus = 'PENDING' | 'PAID' | 'OVERDUE';
export type ComplaintStatus = 'NEW' | 'ASSIGNED' | 'IN PROGRESS' | 'RESOLVED';
export type ComplaintPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type HotspotSeverity = 'Low' | 'Medium' | 'High' | 'Critical';
export type HotspotStatus = 'Active' | 'Under Action' | 'Resolved';

export interface SharedViolation {
  id: string;
  violationNumber: string;
  wardNumber: number;
  propertyId: string;
  ownerName: string;
  address: string;
  collectorName: string;
  violationType: string;
  description: string;
  evidencePhotoUrl: string;
  date: string;
  time: string;
  previousViolationCount: number;
  recommendedFine: number;
  status: ViolationStatus;
  fineId?: string;
  createdAt: string;
}

export interface SharedFine {
  id: string;
  violationNumber: string;
  wardNumber: number;
  propertyId: string;
  ownerName: string;
  address: string;
  violationType: string;
  violationCount: number;
  fineAmount: number;
  fineStatus: FineStatus;
  imposedDate: string;
  dueDate: string;
  paidDate?: string;
  transactionId?: string;
}

export interface SharedComplaint {
  id: string;
  ticketNumber: string;
  wardNumber: number;
  type: string;
  description: string;
  reportedBy: string;
  citizenPropertyId: string;
  location: string;
  lat?: number;
  lng?: number;
  photoUrl?: string;
  createdAt: string;
  status: ComplaintStatus;
  priority: ComplaintPriority;
  assignedOfficer?: string;
  resolutionNote?: string;
  updatedAt?: string;
}

export interface SharedHotspot {
  id: string;
  wardNumber: number;
  locationName: string;
  address: string;
  complaintCount: number;
  severity: HotspotSeverity;
  status: HotspotStatus;
  priority: 'P1' | 'P2' | 'P3';
  lastReported: string;
  imageUrl: string;
  priorityScore: number;
}

export interface WardStats {
  wardNumber: number;
  wardName: string;
  councillor: string;
  totalHouses: number;
  totalShops: number;
  collectionCoverage: number;
  segregationCompliance: number;
  complaints: number;
  resolvedComplaints: number;
  violations: number;
  finesImposed: number;
  finesCollected: number;
  missedCollections: number;
  activeHotspots: number;
  resolvedHotspots: number;
  score: number;
  grade: 'Excellent' | 'Good' | 'Needs Attention' | 'Critical';
}

export interface MeetingItem {
  id: string;
  title: string;
  wardNumber: number | 'All';
  date: string;
  time: string;
  agenda: string;
  notes: string;
  actionItems: string[];
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  createdAt: string;
}

// ── Fine calculation ──────────────────────────────────────────────────────────
export const calculateFine = (violationCount: number): number => {
  if (violationCount >= 3) return 500;
  if (violationCount === 2) return 250;
  return 100;
};

// ── Initial seed data ─────────────────────────────────────────────────────────
const initViolations: SharedViolation[] = [
  { id: 'v1', violationNumber: 'VIO-2026-9301', wardNumber: 12, propertyId: 'PROP-12-8098', ownerName: 'Vikram Singh', address: 'House #88, 15th Cross, Sector 4', collectorName: 'Suresh V.', violationType: 'Unsegregated Wet/Dry Waste', description: 'Mixed plastic and organic waste in single bin.', evidencePhotoUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=600&auto=format&fit=crop&q=80', date: '19 Aug 2026', time: '09:10 AM', previousViolationCount: 2, recommendedFine: 500, status: 'PENDING REVIEW', createdAt: '2026-08-19T09:10:00' },
  { id: 'v2', violationNumber: 'VIO-2026-9102', wardNumber: 12, propertyId: 'PROP-12-8102', ownerName: 'Arjun Patel', address: 'Shop #5, Main Market, Sector 4', collectorName: 'Ramesh Kumar S.', violationType: 'Illegal Commercial Dumping', description: 'Shop dumping packaging outside designated area.', evidencePhotoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=80', date: '17 Aug 2026', time: '11:00 AM', previousViolationCount: 1, recommendedFine: 250, status: 'FINE IMPOSED', fineId: 'f2', createdAt: '2026-08-17T11:00:00' },
  { id: 'v3', violationNumber: 'VIO-2026-8901', wardNumber: 12, propertyId: 'PROP-12-8097', ownerName: 'Sunil Mehta', address: 'Villa 14, Eco Green Enclave', collectorName: 'Suresh V.', violationType: 'Unsegregated Wet/Dry Waste', description: 'Mixed wet food and paper recyclables.', evidencePhotoUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=600&auto=format&fit=crop&q=80', date: '10 Aug 2026', time: '08:55 AM', previousViolationCount: 1, recommendedFine: 250, status: 'APPROVED', createdAt: '2026-08-10T08:55:00' },
  { id: 'v4', violationNumber: 'VIO-2026-8745', wardNumber: 3, propertyId: 'PROP-03-2211', ownerName: 'Ravi Desai', address: 'Block C, Unit 7, Nagar Colony', collectorName: 'Mohan R.', violationType: 'Unsegregated Waste', description: 'Repeated unsegregated dumping at drain.', evidencePhotoUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=600&auto=format&fit=crop&q=80', date: '18 Aug 2026', time: '07:45 AM', previousViolationCount: 3, recommendedFine: 500, status: 'FINE IMPOSED', fineId: 'f4', createdAt: '2026-08-18T07:45:00' },
  { id: 'v5', violationNumber: 'VIO-2026-9400', wardNumber: 7, propertyId: 'PROP-07-4421', ownerName: 'Keerthi Nair', address: 'Plot 22, River View Layout', collectorName: 'Anand K.', violationType: 'Hazardous E-Waste Mixed', description: 'E-waste including batteries found in organic bin.', evidencePhotoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=80', date: '19 Aug 2026', time: '10:30 AM', previousViolationCount: 0, recommendedFine: 100, status: 'PENDING REVIEW', createdAt: '2026-08-19T10:30:00' },
];

const initFines: SharedFine[] = [
  { id: 'f1', violationNumber: 'VIO-2026-9301', wardNumber: 12, propertyId: 'PROP-12-8098', ownerName: 'Vikram Singh', address: 'House #88, 15th Cross, Sector 4', violationType: 'Unsegregated Waste (3rd+)', violationCount: 3, fineAmount: 500, fineStatus: 'PENDING', imposedDate: '19 Aug 2026', dueDate: '31 Aug 2026' },
  { id: 'f2', violationNumber: 'VIO-2026-9102', wardNumber: 12, propertyId: 'PROP-12-8102', ownerName: 'Arjun Patel', address: 'Shop #5, Main Market, Sector 4', violationType: 'Illegal Commercial Dumping (2nd)', violationCount: 2, fineAmount: 500, fineStatus: 'PAID', imposedDate: '17 Aug 2026', dueDate: '31 Aug 2026', paidDate: '18 Aug 2026', transactionId: 'TXN-SW-9988102' },
  { id: 'f3', violationNumber: 'VIO-2026-8901', wardNumber: 12, propertyId: 'PROP-12-8097', ownerName: 'Sunil Mehta', address: 'Villa 14, Eco Green Enclave', violationType: 'Unsegregated Waste (2nd)', violationCount: 2, fineAmount: 250, fineStatus: 'PENDING', imposedDate: '12 Aug 2026', dueDate: '25 Aug 2026' },
  { id: 'f4', violationNumber: 'VIO-2026-8745', wardNumber: 3, propertyId: 'PROP-03-2211', ownerName: 'Ravi Desai', address: 'Block C, Unit 7, Nagar Colony', violationType: 'Unsegregated Waste (4th+)', violationCount: 4, fineAmount: 500, fineStatus: 'OVERDUE', imposedDate: '01 Aug 2026', dueDate: '15 Aug 2026' },
];

const initComplaints: SharedComplaint[] = [
  { id: 'c1', ticketNumber: 'TKT-2026-9042', wardNumber: 12, type: 'Garbage Dumping', description: 'Illegal open plastic dumping near Sector 4 commercial corner.', reportedBy: 'Ramesh Kumar', citizenPropertyId: 'PROP-12-8094', location: 'Sector 4 Corner Junction', lat: 12.9722, lng: 77.5952, photoUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=500&auto=format&fit=crop&q=80', createdAt: '19 Aug 2026, 09:15 AM', status: 'IN PROGRESS', priority: 'High', assignedOfficer: 'Field Crew B' },
  { id: 'c2', ticketNumber: 'TKT-2026-9055', wardNumber: 12, type: 'Missed Collection', description: 'Morning wet waste truck missed our block two days in a row.', reportedBy: 'Sunil Mehta', citizenPropertyId: 'PROP-12-8097', location: 'Eco Green Enclave, 14th Main', lat: 12.9728, lng: 77.5958, createdAt: '19 Aug 2026, 10:45 AM', status: 'NEW', priority: 'Medium' },
  { id: 'c3', ticketNumber: 'TKT-2026-9003', wardNumber: 12, type: 'Overflowing Garbage', description: 'Public bin at Sector 4 bus stop is overflowing.', reportedBy: 'Priya Sharma', citizenPropertyId: 'PROP-12-8095', location: 'Sector 4 Bus Stop', lat: 12.9720, lng: 77.5950, photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=80', createdAt: '18 Aug 2026, 07:00 AM', status: 'ASSIGNED', priority: 'Critical', assignedOfficer: 'K. Verma' },
  { id: 'c4', ticketNumber: 'TKT-2026-7801', wardNumber: 3, type: 'Garbage Dumping', description: 'Persistent illegal dumping at MVP Colony open ground.', reportedBy: 'Citizen (Ward 3)', citizenPropertyId: 'PROP-03-1100', location: 'MVP Colony Open Ground', lat: 12.9500, lng: 77.5700, photoUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=500&auto=format&fit=crop&q=80', createdAt: '18 Aug 2026, 08:00 AM', status: 'NEW', priority: 'Critical' },
  { id: 'c5', ticketNumber: 'TKT-2026-7802', wardNumber: 3, type: 'Overflowing Garbage', description: 'Overflowing bin near Ward 3 market area — 3 days uncleaned.', reportedBy: 'Citizen (Ward 3)', citizenPropertyId: 'PROP-03-1105', location: 'Ward 3 Market', lat: 12.9505, lng: 77.5705, createdAt: '17 Aug 2026, 06:00 AM', status: 'NEW', priority: 'High' },
  { id: 'c6', ticketNumber: 'TKT-2026-7803', wardNumber: 3, type: 'Missed Collection', description: 'Collection missed for entire east block of MVP Colony.', reportedBy: 'Citizen (Ward 3)', citizenPropertyId: 'PROP-03-1110', location: 'MVP Colony East Block', lat: 12.9498, lng: 77.5698, createdAt: '19 Aug 2026, 09:00 AM', status: 'NEW', priority: 'High' },
];

const initHotspots: SharedHotspot[] = [
  { id: 'h1', wardNumber: 12, locationName: 'Sector 4 North Junction', address: 'Corner of Sector 4 North Main & 15th Cross', complaintCount: 7, severity: 'Critical', status: 'Active', priority: 'P1', lastReported: '19 Aug 2026', imageUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=500&auto=format&fit=crop&q=80', priorityScore: 88 },
  { id: 'h2', wardNumber: 12, locationName: 'Eco Green Enclave Backgate', address: 'Rear Gate, Eco Green Enclave, 14th Main', complaintCount: 4, severity: 'High', status: 'Under Action', priority: 'P2', lastReported: '18 Aug 2026', imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=80', priorityScore: 62 },
  { id: 'h3', wardNumber: 3, locationName: 'MVP Colony Open Ground', address: 'MVP Colony Ground, Ward 3 East', complaintCount: 11, severity: 'Critical', status: 'Active', priority: 'P1', lastReported: '19 Aug 2026', imageUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=500&auto=format&fit=crop&q=80', priorityScore: 95 },
  { id: 'h4', wardNumber: 3, locationName: 'Ward 3 Market Overflow Zone', address: 'Main Market, Ward 3 Central', complaintCount: 6, severity: 'High', status: 'Active', priority: 'P1', lastReported: '17 Aug 2026', imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=80', priorityScore: 74 },
  { id: 'h5', wardNumber: 7, locationName: 'River View Layout Drain', address: 'Near River View Layout Storm Drain', complaintCount: 3, severity: 'Medium', status: 'Under Action', priority: 'P3', lastReported: '15 Aug 2026', imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=500&auto=format&fit=crop&q=80', priorityScore: 45 },
];

export const ALL_WARD_STATS: WardStats[] = [
  { wardNumber: 1,  wardName: 'Ward 1 — Indira Nagar North', councillor: 'P. Venkatesh', totalHouses: 1200, totalShops: 420, collectionCoverage: 96.5, segregationCompliance: 93.2, complaints: 5, resolvedComplaints: 5, violations: 4, finesImposed: 1200, finesCollected: 1200, missedCollections: 2, activeHotspots: 0, resolvedHotspots: 2, score: 93, grade: 'Excellent' },
  { wardNumber: 2,  wardName: 'Ward 2 — Koramangala West', councillor: 'R. Lakshmi', totalHouses: 980, totalShops: 560, collectionCoverage: 94.1, segregationCompliance: 90.5, complaints: 8, resolvedComplaints: 7, violations: 6, finesImposed: 2100, finesCollected: 1800, missedCollections: 4, activeHotspots: 1, resolvedHotspots: 3, score: 88, grade: 'Good' },
  { wardNumber: 3,  wardName: 'Ward 3 — MVP Colony', councillor: 'S. Krishnan', totalHouses: 1450, totalShops: 380, collectionCoverage: 72.4, segregationCompliance: 61.2, complaints: 23, resolvedComplaints: 8, violations: 18, finesImposed: 6500, finesCollected: 2100, missedCollections: 28, activeHotspots: 3, resolvedHotspots: 1, score: 42, grade: 'Critical' },
  { wardNumber: 4,  wardName: 'Ward 4 — Electronics City', councillor: 'M. Reddy', totalHouses: 2100, totalShops: 890, collectionCoverage: 79.3, segregationCompliance: 74.8, complaints: 16, resolvedComplaints: 10, violations: 12, finesImposed: 4200, finesCollected: 2900, missedCollections: 15, activeHotspots: 2, resolvedHotspots: 2, score: 55, grade: 'Needs Attention' },
  { wardNumber: 5,  wardName: 'Ward 5 — Jayanagar', councillor: 'A. Bai', totalHouses: 1350, totalShops: 310, collectionCoverage: 91.2, segregationCompliance: 88.4, complaints: 9, resolvedComplaints: 8, violations: 7, finesImposed: 1950, finesCollected: 1700, missedCollections: 6, activeHotspots: 1, resolvedHotspots: 4, score: 86, grade: 'Good' },
  { wardNumber: 6,  wardName: 'Ward 6 — HSR Layout', councillor: 'K. Murthy', totalHouses: 1680, totalShops: 620, collectionCoverage: 88.6, segregationCompliance: 85.1, complaints: 11, resolvedComplaints: 9, violations: 9, finesImposed: 2600, finesCollected: 2100, missedCollections: 10, activeHotspots: 1, resolvedHotspots: 5, score: 81, grade: 'Good' },
  { wardNumber: 7,  wardName: 'Ward 7 — River View', councillor: 'D. Hegde', totalHouses: 890, totalShops: 240, collectionCoverage: 83.4, segregationCompliance: 79.2, complaints: 14, resolvedComplaints: 9, violations: 11, finesImposed: 3100, finesCollected: 1900, missedCollections: 11, activeHotspots: 1, resolvedHotspots: 2, score: 68, grade: 'Needs Attention' },
  { wardNumber: 12, wardName: 'Ward 12 — Green Valley', councillor: 'Anita Sharma', totalHouses: 920, totalShops: 530, collectionCoverage: 91.2, segregationCompliance: 89.2, complaints: 14, resolvedComplaints: 10, violations: 18, finesImposed: 8200, finesCollected: 5600, missedCollections: 8, activeHotspots: 2, resolvedHotspots: 3, score: 88, grade: 'Good' },
];

// ── Context ────────────────────────────────────────────────────────────────────
interface MunicipalContextType {
  violations: SharedViolation[];
  fines: SharedFine[];
  complaints: SharedComplaint[];
  hotspots: SharedHotspot[];
  wardStats: WardStats[];
  meetings: MeetingItem[];
  // Collector actions
  submitViolation: (v: SharedViolation) => void;
  // Ward Member actions
  approveViolation: (id: string) => void;
  rejectViolation: (id: string) => void;
  imposeFine: (violationId: string) => void;
  updateComplaintStatus: (id: string, status: ComplaintStatus, officer?: string) => void;
  updateHotspotStatus: (id: string, status: HotspotStatus) => void;
  // Citizen actions
  submitComplaint: (c: SharedComplaint) => void;
  payFine: (fineId: string) => void;
  // Admin actions
  addMeeting: (m: MeetingItem) => void;
  updateMeetingStatus: (id: string, status: MeetingItem['status']) => void;
}

const MunicipalContext = createContext<MunicipalContextType | null>(null);

export const useMunicipal = () => {
  const ctx = useContext(MunicipalContext);
  if (!ctx) throw new Error('useMunicipal must be inside MunicipalProvider');
  return ctx;
};

const INITIAL_MEETINGS: MeetingItem[] = [
  { id: 'm1', title: 'Ward 3 Segregation Compliance Review', wardNumber: 3, date: '22 Aug 2026', time: '10:00 AM', agenda: 'Review low segregation compliance rate (61%) in Ward 3 MVP Colony. Identify root causes and plan corrective action.', notes: 'Councillor S. Krishnan to be present. Field supervisor to present data.', actionItems: ['Deploy additional awareness drive', 'Issue warning notices to top 10 violators', 'Schedule surprise inspections'], status: 'Scheduled', createdAt: '2026-08-19T10:00:00' },
  { id: 'm2', title: 'Monthly Municipal Cleanliness Review', wardNumber: 'All', date: '25 Aug 2026', time: '02:00 PM', agenda: 'Review August 2026 ward-wise cleanliness scores. Recognise top performers and set action plans for low-scoring wards.', notes: 'All ward councillors must attend.', actionItems: ['Present cleanliness score leaderboard', 'Issue improvement directives to Wards 3 & 4', 'Announce incentives for Wards 1 & 2'], status: 'Scheduled', createdAt: '2026-08-18T14:00:00' },
  { id: 'm3', title: 'Hotspot Clearance Coordination — Ward 3', wardNumber: 3, date: '20 Aug 2026', time: '08:00 AM', agenda: 'Emergency hotspot clearance plan for MVP Colony Open Ground (11 active complaints).', notes: 'Deploy 2 additional sanitation crews. Coordinate with police for dumping enforcement.', actionItems: ['Clear MVP Colony dumping ground', 'Install CCTV surveillance', 'Issue FIRs for repeat offenders'], status: 'Completed', createdAt: '2026-08-17T08:00:00' },
];

export const MunicipalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [violations, setViolations] = useState<SharedViolation[]>(initViolations);
  const [fines, setFines] = useState<SharedFine[]>(initFines);
  const [complaints, setComplaints] = useState<SharedComplaint[]>(initComplaints);
  const [hotspots, setHotspots] = useState<SharedHotspot[]>(initHotspots);
  const [wardStats] = useState<WardStats[]>(ALL_WARD_STATS);
  const [meetings, setMeetings] = useState<MeetingItem[]>(INITIAL_MEETINGS);

  const submitViolation = useCallback((v: SharedViolation) => {
    setViolations(prev => [v, ...prev]);
  }, []);

  const submitComplaint = useCallback((c: SharedComplaint) => {
    setComplaints(prev => [c, ...prev]);
  }, []);

  const approveViolation = useCallback((id: string) => {
    setViolations(prev => prev.map(v => v.id === id ? { ...v, status: 'APPROVED' as ViolationStatus } : v));
  }, []);

  const rejectViolation = useCallback((id: string) => {
    setViolations(prev => prev.map(v => v.id === id ? { ...v, status: 'REJECTED' as ViolationStatus } : v));
  }, []);

  const imposeFine = useCallback((violationId: string) => {
    setViolations(prev => {
      const vio = prev.find(v => v.id === violationId);
      if (!vio) return prev;
      const fineAmount = calculateFine(vio.previousViolationCount + 1);
      const fineId = `fine-${Date.now()}`;
      const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      const due = new Date(Date.now() + 15 * 86400000).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      const newFine: SharedFine = {
        id: fineId, violationNumber: vio.violationNumber, wardNumber: vio.wardNumber,
        propertyId: vio.propertyId, ownerName: vio.ownerName, address: vio.address,
        violationType: `${vio.violationType} (${vio.previousViolationCount + 1}${vio.previousViolationCount + 1 === 1 ? 'st' : vio.previousViolationCount + 1 === 2 ? 'nd' : vio.previousViolationCount + 1 === 3 ? 'rd' : 'th'} offence)`,
        violationCount: vio.previousViolationCount + 1, fineAmount, fineStatus: 'PENDING',
        imposedDate: today, dueDate: due,
      };
      setFines(f => [newFine, ...f]);
      return prev.map(v => v.id === violationId ? { ...v, status: 'FINE IMPOSED' as ViolationStatus, fineId } : v);
    });
  }, []);

  const updateComplaintStatus = useCallback((id: string, status: ComplaintStatus, officer?: string) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, status, assignedOfficer: officer ?? c.assignedOfficer, updatedAt: 'Just now' } : c));
  }, []);

  const updateHotspotStatus = useCallback((id: string, status: HotspotStatus) => {
    setHotspots(prev => prev.map(h => h.id === id ? { ...h, status } : h));
  }, []);

  const payFine = useCallback((fineId: string) => {
    setFines(prev => prev.map(f => f.id === fineId ? {
      ...f, fineStatus: 'PAID' as FineStatus,
      paidDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      transactionId: `TXN-SW-${Math.floor(Math.random() * 9000000 + 1000000)}`
    } : f));
    // Also resolve the violation
    setViolations(prev => prev.map(v => v.fineId === fineId ? { ...v, status: 'RESOLVED' as ViolationStatus } : v));
  }, []);

  const addMeeting = useCallback((m: MeetingItem) => {
    setMeetings(prev => [m, ...prev]);
  }, []);

  const updateMeetingStatus = useCallback((id: string, status: MeetingItem['status']) => {
    setMeetings(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  }, []);

  return (
    <MunicipalContext.Provider value={{
      violations, fines, complaints, hotspots, wardStats, meetings,
      submitViolation, submitComplaint, approveViolation, rejectViolation, imposeFine,
      updateComplaintStatus, updateHotspotStatus, payFine,
      addMeeting, updateMeetingStatus,
    }}>
      {children}
    </MunicipalContext.Provider>
  );
};
