export interface WardProperty {
  id: string;
  propertyId: string;
  ownerName: string;
  type: 'House' | 'Apartment Flat' | 'Commercial Shop' | 'Office Building';
  address: string;
  collectionStatus: 'Completed' | 'Pending' | 'Missed';
  segregationStatus: 'Compliant' | 'Violating' | 'Under Review';
  violationCount: number;
  activeFine: boolean;
  fineAmount: number;
  fineStatus: 'None' | 'Pending' | 'Paid';
  lastCollectionDate: string;
  phone: string;
}

export interface WardComplaint {
  id: string;
  ticketNumber: string;
  type: string;
  description: string;
  reportedBy: string;
  propertyId: string;
  location: string;
  photoUrl?: string;
  createdAt: string;
  status: 'NEW' | 'ASSIGNED' | 'IN PROGRESS' | 'RESOLVED';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  assignedOfficer?: string;
  resolutionNote?: string;
  updatedAt?: string;
}

export interface WardViolation {
  id: string;
  violationNumber: string;
  propertyId: string;
  ownerName: string;
  address: string;
  violationType: string;
  description: string;
  evidencePhotoUrl: string;
  date: string;
  time: string;
  reportedBy: string;
  previousViolationCount: number;
  recommendedFine: number;
  status: 'PENDING REVIEW' | 'APPROVED' | 'REJECTED' | 'FINE IMPOSED';
}

export interface WardFine {
  id: string;
  violationNumber: string;
  propertyId: string;
  ownerName: string;
  address: string;
  violationType: string;
  violationCount: number;
  fineAmount: number;
  fineStatus: 'Imposed' | 'Pending Payment' | 'Paid' | 'Waived';
  imposedDate: string;
  dueDate: string;
  paidDate?: string;
  transactionId?: string;
}

export interface Hotspot {
  id: string;
  locationName: string;
  address: string;
  coordinates: string;
  complaintCount: number;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Active' | 'Under Action' | 'Resolved';
  priority: 'P1' | 'P2' | 'P3';
  lastReported: string;
  imageUrl: string;
  description: string;
}

export interface WardScoreBreakdown {
  collectionCoverage: { score: number; weight: number; label: string };
  segregationCompliance: { score: number; weight: number; label: string };
  garbageComplaints: { score: number; weight: number; label: string };
  missedCollections: { score: number; weight: number; label: string };
  hotspotResolution: { score: number; weight: number; label: string };
}
