export type UserRole = 'citizen' | 'collector' | 'ward_member' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  ward: string;
  wardNumber: number;
  avatar: string;
  phone?: string;
  designation?: string;
  propertyId?: string;
  assignedRoute?: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  iconName: string;
  badge?: string | number;
  badgeColor?: 'green' | 'blue' | 'red' | 'orange';
}

export interface DemoAccount {
  role: UserRole;
  label: string;
  description: string;
  user: User;
  color: string;
  badge: string;
}
