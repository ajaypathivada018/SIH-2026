export type RoutePropertyCategory = 'House' | 'Apartment Flat' | 'Commercial Shop' | 'Office Building';

export type CollectionStatus = 'Pending' | 'Completed' | 'Missed';

export type CollectorWasteType = 'Wet' | 'Dry' | 'Mixed';

export interface RouteProperty {
  id: string;
  propertyId: string;
  category: RoutePropertyCategory;
  residentName: string;
  phone: string;
  address: string;
  gpsLocation: {
    lat: number;
    lng: number;
    formatted: string;
  };
  status: CollectionStatus;
  wasteType?: CollectorWasteType;
  collectionTime?: string;
  photoUrl?: string;
  violationReported?: boolean;
}

export type CollectorViolationStatus = 'PENDING REVIEW' | 'REVIEWED' | 'FINE ISSUED';

export interface CollectorViolation {
  id: string;
  violationNumber: string;
  propertyId: string;
  residentName: string;
  address: string;
  violationType: string;
  description: string;
  evidencePhotoUrl?: string;
  timestamp: string;
  locationGPS: string;
  status: CollectorViolationStatus;
}

export interface CollectorPerformanceStats {
  totalAssigned: number;
  completed: number;
  pending: number;
  missed: number;
  violationsReported: number;
  completionPercentage: number;
  efficiencyGrade: string;
}
