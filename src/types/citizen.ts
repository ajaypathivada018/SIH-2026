export interface PropertyDetails {
  propertyId: string;
  ownerName: string;
  propertyCategory: 'House' | 'Apartment Flat' | 'Commercial Shop' | 'Office Building';
  address: string;
  ward: string;
  wardNumber: number;
  gpsLocation: {
    lat: number;
    lng: number;
    formatted: string;
  };
  collectionSchedule: {
    wetWaste: string;
    dryWaste: string;
    hazardousWaste: string;
  };
  primaryWasteType: string;
  contactNumber: string;
}

export type CollectionStatusType = 'Completed' | 'Pending' | 'Missed';

export interface CollectionLogItem {
  id: string;
  date: string;
  timeSlot: string;
  collectorName: string;
  collectorPhone: string;
  vehicleId: string;
  wasteType: 'Wet Waste' | 'Dry Waste' | 'Hazardous Waste' | 'Mixed Waste';
  status: CollectionStatusType;
  remarks?: string;
}

export type ComplaintType =
  | 'Missed Collection'
  | 'Garbage Dumping'
  | 'Overflowing Garbage'
  | 'Unsegregated Waste'
  | 'Other';

export type ComplaintStatusType = 'NEW' | 'ASSIGNED' | 'IN PROGRESS' | 'RESOLVED';

export interface ComplaintItem {
  id: string;
  ticketNumber: string;
  type: ComplaintType;
  description: string;
  photoUrl?: string;
  location: string;
  gpsCoords?: string;
  createdAt: string;
  status: ComplaintStatusType;
  assignedOfficer?: string;
  resolutionNote?: string;
  updatedAt?: string;
}

export type FineStatusType = 'Pending' | 'Paid' | 'Under Appeal';

export interface ViolationItem {
  id: string;
  violationNumber: string;
  date: string;
  violationType: string;
  description: string;
  evidencePhotoUrl: string;
  fineAmount: number;
  fineStatus: FineStatusType;
  paymentTransactionId?: string;
  paidAt?: string;
}

export type NotificationType =
  | 'collection_completed'
  | 'missed_collection'
  | 'complaint_update'
  | 'violation'
  | 'fine_imposed';

export interface CitizenNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionTab?: string;
}
