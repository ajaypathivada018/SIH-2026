// Shared mock data used across all Ward Member pages
import type { WardProperty, WardComplaint, WardViolation, WardFine, Hotspot } from '../../types/ward';

export const WARD_INFO = {
  wardNumber: 12,
  wardName: 'Ward 12 — Green Valley Constituency',
  councillor: 'Anita Sharma',
  totalHouses: 920,
  totalShops: 530,
  totalProperties: 1450,
  collectionCoveragePercent: 91.2,
  segregationCompliancePercent: 89.2,
  totalComplaints: 14,
  resolvedComplaints: 10,
  totalViolations: 18,
  totalFinesImposed: 145000,
  totalFinesCollected: 98500,
  cleanlinessScore: 88,
};

export const MOCK_PROPERTIES: WardProperty[] = [
  { id: 'p1', propertyId: 'PROP-12-8094', ownerName: 'Ramesh Kumar', type: 'House', address: 'Flat 402, Green Ridge Apartments, 12th Cross', collectionStatus: 'Completed', segregationStatus: 'Compliant', violationCount: 0, activeFine: false, fineAmount: 0, fineStatus: 'None', lastCollectionDate: '19 Aug 2026', phone: '+91 98765 43210' },
  { id: 'p2', propertyId: 'PROP-12-8095', ownerName: 'Priya Sharma', type: 'Apartment Flat', address: 'Flat 403, Green Ridge Apartments, 12th Cross', collectionStatus: 'Completed', segregationStatus: 'Compliant', violationCount: 0, activeFine: false, fineAmount: 0, fineStatus: 'None', lastCollectionDate: '19 Aug 2026', phone: '+91 98111 22334' },
  { id: 'p3', propertyId: 'PROP-12-8096', ownerName: 'Gupta Traders', type: 'Commercial Shop', address: 'Shop #12, Sector 4 Main Market Road', collectionStatus: 'Pending', segregationStatus: 'Compliant', violationCount: 1, activeFine: false, fineAmount: 0, fineStatus: 'None', lastCollectionDate: '18 Aug 2026', phone: '+91 98222 33445' },
  { id: 'p4', propertyId: 'PROP-12-8097', ownerName: 'Sunil Mehta', type: 'House', address: 'Villa 14, Eco Green Enclave, 14th Main', collectionStatus: 'Missed', segregationStatus: 'Under Review', violationCount: 2, activeFine: true, fineAmount: 250, fineStatus: 'Pending', lastCollectionDate: '17 Aug 2026', phone: '+91 98333 44556' },
  { id: 'p5', propertyId: 'PROP-12-8098', ownerName: 'Vikram Singh', type: 'House', address: 'House #88, 15th Cross, Sector 4', collectionStatus: 'Missed', segregationStatus: 'Violating', violationCount: 3, activeFine: true, fineAmount: 500, fineStatus: 'Pending', lastCollectionDate: '16 Aug 2026', phone: '+91 98444 55667' },
  { id: 'p6', propertyId: 'PROP-12-8099', ownerName: 'Meena Pillai', type: 'Apartment Flat', address: 'Flat 501, Emerald Heights, Sector 2', collectionStatus: 'Completed', segregationStatus: 'Compliant', violationCount: 0, activeFine: false, fineAmount: 0, fineStatus: 'None', lastCollectionDate: '19 Aug 2026', phone: '+91 98555 66778' },
  { id: 'p7', propertyId: 'PROP-12-8102', ownerName: 'Arjun Patel', type: 'Commercial Shop', address: 'Shop #5, Main Market, Sector 4', collectionStatus: 'Completed', segregationStatus: 'Violating', violationCount: 2, activeFine: true, fineAmount: 500, fineStatus: 'Paid', lastCollectionDate: '19 Aug 2026', phone: '+91 98666 77889' },
  { id: 'p8', propertyId: 'PROP-12-8103', ownerName: 'K. Anand', type: 'House', address: 'Villa 22, Eco Enclave, 16th Cross', collectionStatus: 'Missed', segregationStatus: 'Compliant', violationCount: 0, activeFine: false, fineAmount: 0, fineStatus: 'None', lastCollectionDate: '15 Aug 2026', phone: '+91 98777 88990' },
];

export const MOCK_COMPLAINTS: WardComplaint[] = [
  { id: 'c1', ticketNumber: 'TKT-2026-9042', type: 'Garbage Dumping', description: 'Illegal open plastic dumping near Sector 4 commercial corner. Multiple black bags dumped overnight.', reportedBy: 'Ramesh Kumar (PROP-12-8094)', propertyId: 'PROP-12-8094', location: 'Sector 4 Corner Junction, Ward 12', photoUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=500&auto=format&fit=crop&q=80', createdAt: '19 Aug 2026, 09:15 AM', status: 'IN PROGRESS', priority: 'High', assignedOfficer: 'Field Crew B (Suresh V.)', resolutionNote: 'Crew dispatched. ETA: 12:00 PM.', updatedAt: '19 Aug 2026, 10:00 AM' },
  { id: 'c2', ticketNumber: 'TKT-2026-9055', type: 'Missed Collection', description: 'Morning wet waste truck missed our block — Eco Green Enclave 14th Main — two days in a row.', reportedBy: 'Sunil Mehta (PROP-12-8097)', propertyId: 'PROP-12-8097', location: 'Eco Green Enclave, 14th Main', createdAt: '19 Aug 2026, 10:45 AM', status: 'NEW', priority: 'Medium', },
  { id: 'c3', ticketNumber: 'TKT-2026-9003', type: 'Overflowing Garbage', description: 'Public bin at Sector 4 bus stop is overflowing and causing health hazard. Strong odour.', reportedBy: 'Priya Sharma (PROP-12-8095)', propertyId: 'PROP-12-8095', location: 'Sector 4 Bus Stop, Main Road', photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=80', createdAt: '18 Aug 2026, 07:00 AM', status: 'ASSIGNED', priority: 'Critical', assignedOfficer: 'Ward Supervisor — K. Verma', updatedAt: '18 Aug 2026, 08:30 AM' },
  { id: 'c4', ticketNumber: 'TKT-2026-8901', type: 'Missed Collection', description: 'Morning wet waste pickup was skipped on 18 Aug. Requested makeup collection.', reportedBy: 'Ramesh Kumar (PROP-12-8094)', propertyId: 'PROP-12-8094', location: 'Green Ridge Apartments, 12th Cross', createdAt: '18 Aug 2026, 11:30 AM', status: 'RESOLVED', priority: 'Low', assignedOfficer: 'Inspector K. Verma', resolutionNote: 'Special pickup dispatched at 02:00 PM. Issue resolved.', updatedAt: '18 Aug 2026, 02:30 PM' },
];

export const MOCK_VIOLATIONS: WardViolation[] = [
  { id: 'v1', violationNumber: 'VIO-2026-9301', propertyId: 'PROP-12-8098', ownerName: 'Vikram Singh', address: 'House #88, 15th Cross, Sector 4', violationType: 'Unsegregated Wet/Dry Waste at Source', description: 'Collector flagged mixed plastic and organic waste handed over in single unsegregated bin.', evidencePhotoUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=600&auto=format&fit=crop&q=80', date: '19 Aug 2026', time: '09:10 AM', reportedBy: 'Collector Suresh V.', previousViolationCount: 2, recommendedFine: 500, status: 'PENDING REVIEW' },
  { id: 'v2', violationNumber: 'VIO-2026-9102', propertyId: 'PROP-12-8102', ownerName: 'Arjun Patel', address: 'Shop #5, Main Market, Sector 4', violationType: 'Illegal Commercial Dumping', description: 'Shop owner dumping cardboard and packaging outside designated collection area overnight.', evidencePhotoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=80', date: '17 Aug 2026', time: '11:00 AM', reportedBy: 'Collector Ramesh Kumar S.', previousViolationCount: 1, recommendedFine: 250, status: 'FINE IMPOSED' },
  { id: 'v3', violationNumber: 'VIO-2026-8901', propertyId: 'PROP-12-8097', ownerName: 'Sunil Mehta', address: 'Villa 14, Eco Green Enclave, 14th Main', violationType: 'Unsegregated Wet/Dry Waste at Source', description: 'Mixed wet food waste and paper recyclables in single green bin. Refused segregation.', evidencePhotoUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=600&auto=format&fit=crop&q=80', date: '10 Aug 2026', time: '08:55 AM', reportedBy: 'Collector Suresh V.', previousViolationCount: 1, recommendedFine: 250, status: 'APPROVED' },
];

export const MOCK_FINES: WardFine[] = [
  { id: 'f1', violationNumber: 'VIO-2026-9301', propertyId: 'PROP-12-8098', ownerName: 'Vikram Singh', address: 'House #88, 15th Cross, Sector 4', violationType: 'Unsegregated Wet/Dry Waste (3rd+)', violationCount: 3, fineAmount: 500, fineStatus: 'Pending Payment', imposedDate: '19 Aug 2026', dueDate: '31 Aug 2026' },
  { id: 'f2', violationNumber: 'VIO-2026-9102', propertyId: 'PROP-12-8102', ownerName: 'Arjun Patel', address: 'Shop #5, Main Market, Sector 4', violationType: 'Illegal Commercial Dumping (2nd)', violationCount: 2, fineAmount: 500, fineStatus: 'Paid', imposedDate: '17 Aug 2026', dueDate: '31 Aug 2026', paidDate: '18 Aug 2026', transactionId: 'TXN-SW-9988102' },
  { id: 'f3', violationNumber: 'VIO-2026-8901', propertyId: 'PROP-12-8097', ownerName: 'Sunil Mehta', address: 'Villa 14, Eco Green Enclave', violationType: 'Unsegregated Waste (2nd)', violationCount: 2, fineAmount: 250, fineStatus: 'Pending Payment', imposedDate: '12 Aug 2026', dueDate: '25 Aug 2026' },
  { id: 'f4', violationNumber: 'VIO-2026-8740', propertyId: 'PROP-12-8090', ownerName: 'Dheeraj Kumar', address: 'Flat 201, Sunrise Complex, 11th Main', violationType: 'Hazardous E-Waste Mixed in Bin (1st)', violationCount: 1, fineAmount: 100, fineStatus: 'Paid', imposedDate: '10 Aug 2026', dueDate: '20 Aug 2026', paidDate: '11 Aug 2026', transactionId: 'TXN-SW-7712201' },
];

export const MOCK_HOTSPOTS: Hotspot[] = [
  { id: 'h1', locationName: 'Sector 4 North Junction', address: 'Corner of Sector 4 North Main & 15th Cross', coordinates: '12.9722° N, 77.5952° E', complaintCount: 7, severity: 'Critical', status: 'Active', priority: 'P1', lastReported: '19 Aug 2026', imageUrl: 'https://images.unsplash.com/photo-1604186837056-8e7c286756f2?w=500&auto=format&fit=crop&q=80', description: 'Persistent illegal dumping by commercial vendors. Multiple overnight waste bags piled near the bus stop.' },
  { id: 'h2', locationName: 'Eco Green Enclave Backgate', address: 'Rear Gate, Eco Green Enclave, 14th Main', coordinates: '12.9728° N, 77.5958° E', complaintCount: 4, severity: 'High', status: 'Under Action', priority: 'P2', lastReported: '18 Aug 2026', imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=80', description: 'Overflowing waste due to irregular collection. Street dogs creating secondary spread.' },
  { id: 'h3', locationName: 'Green Ridge Parking Lot', address: 'Parking Basement, Green Ridge Apartments', coordinates: '12.9716° N, 77.5946° E', complaintCount: 2, severity: 'Medium', status: 'Under Action', priority: 'P3', lastReported: '15 Aug 2026', imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=500&auto=format&fit=crop&q=80', description: 'Residents dumping household waste in parking area instead of designated green bins.' },
];
