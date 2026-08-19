import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole, DemoAccount } from '../types/auth';


export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: 'citizen',
    label: 'Citizen Demo',
    description: 'Resident access for collection schedules, property fines & complaints',
    color: 'emerald',
    badge: 'Citizen',
    user: {
      id: 'usr-cit-01',
      name: 'Ramesh Kumar',
      email: 'ramesh.citizen@smartward.gov.in',
      role: 'citizen',
      ward: 'Ward 12 - Green Valley Sector',
      wardNumber: 12,
      propertyId: 'PROP-12-8094',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      phone: '+91 98765 43210'
    }
  },
  {
    role: 'collector',
    label: 'Collector Demo',
    description: 'Field collector route management, violation tagging & vehicle log',
    color: 'blue',
    badge: 'Waste Collector',
    user: {
      id: 'usr-col-02',
      name: 'Suresh V.',
      email: 'suresh.collector@smartward.gov.in',
      role: 'collector',
      ward: 'Ward 12 - Sanitation Zone B',
      wardNumber: 12,
      assignedRoute: 'Route 4B - Green Ridge & Eco Block',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      phone: '+91 98123 45678'
    }
  },
  {
    role: 'ward_member',
    label: 'Ward Member Demo',
    description: 'Ward governance, score monitoring, hotspot management & resolution',
    color: 'amber',
    badge: 'Ward Member',
    user: {
      id: 'usr-wm-03',
      name: 'Anita Sharma',
      email: 'anita.wardmember@smartward.gov.in',
      role: 'ward_member',
      designation: 'Municipal Councillor - Ward 12',
      ward: 'Ward 12 - Central Constituency',
      wardNumber: 12,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      phone: '+91 99887 76655'
    }
  },
  {
    role: 'admin',
    label: 'Admin Demo',
    description: 'City-wide municipal control center, ward analytics & policy settings',
    color: 'indigo',
    badge: 'Municipal Admin',
    user: {
      id: 'usr-adm-04',
      name: 'Dr. K. Rajesh',
      email: 'rajesh.admin@smartward.gov.in',
      role: 'admin',
      designation: 'Chief Municipal Commissioner',
      ward: 'Smart City Municipal HQ',
      wardNumber: 0,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      phone: '+91 90000 11111'
    }
  }
];

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  login: (email: string, role?: UserRole) => boolean;
  loginAsDemoRole: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('smartward_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState<string>('Dashboard');

  const role = user ? user.role : null;
  const isAuthenticated = !!user;

  const login = (email: string, targetRole: UserRole = 'citizen') => {
    // Find matching demo user or default to requested role
    const matchedDemo = DEMO_ACCOUNTS.find(
      (demo) => demo.user.email.toLowerCase() === email.toLowerCase() || demo.role === targetRole
    );

    const newUser = matchedDemo ? matchedDemo.user : {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').toUpperCase(),
      email,
      role: targetRole,
      ward: 'Ward 12 - Green Valley Sector',
      wardNumber: 12,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
    };

    setUser(newUser);
    setActiveTab('Dashboard');
    localStorage.setItem('smartward_user', JSON.stringify(newUser));
    return true;
  };

  const loginAsDemoRole = (targetRole: UserRole) => {
    const demo = DEMO_ACCOUNTS.find((account) => account.role === targetRole);
    if (demo) {
      setUser(demo.user);
      setActiveTab('Dashboard');
      localStorage.setItem('smartward_user', JSON.stringify(demo.user));
    }
  };

  const logout = () => {
    setUser(null);
    setActiveTab('Dashboard');
    localStorage.removeItem('smartward_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        activeTab,
        setActiveTab,
        login,
        loginAsDemoRole,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
