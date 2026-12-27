import React, { createContext, useContext, useState } from 'react';
import { UserProfile } from '../types';

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string, roleOverride?: string) => Promise<UserProfile>;
  loginAsRole: (role: string, deptSlug?: string) => UserProfile;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const DEV_USERS: Record<string, UserProfile> = {
  SUPER_ADMIN: {
    id: 'dev-super-admin',
    email: 'superadmin@rccsm.local',
    firstName: 'System',
    lastName: 'Administrator',
    roles: ['SUPER_ADMIN'],
    departments: [{ id: 'dept-phy', name: 'Physics', slug: 'physics', code: 'PHY' }],
  },
  DEPARTMENT_ADMIN: {
    id: 'dev-dept-admin',
    email: 'physics.admin@rccsm.local',
    firstName: 'Physics',
    lastName: 'Coordinator',
    roles: ['DEPARTMENT_ADMIN'],
    departments: [{ id: 'dept-phy', name: 'Physics', slug: 'physics', code: 'PHY' }],
  },
  STUDENT: {
    id: 'dev-student',
    email: 'student.bsc@rccsm.local',
    firstName: 'Subham',
    lastName: 'Nayak',
    roles: ['STUDENT'],
    departments: [{ id: 'dept-phy', name: 'Physics', slug: 'physics', code: 'PHY' }],
  },
  FACULTY: {
    id: 'dev-faculty',
    email: 'faculty.physics@rccsm.local',
    firstName: 'Satyajit',
    lastName: 'Behera',
    roles: ['FACULTY'],
    departments: [{ id: 'dept-phy', name: 'Physics', slug: 'physics', code: 'PHY' }],
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = sessionStorage.getItem('drcs_dev_user');
    return saved ? (JSON.parse(saved) as UserProfile) : null;
  });

  const login = async (email: string, _password: string, roleOverride?: string) => {
    const lower = email.toLowerCase();
    let role = roleOverride || 'SUPER_ADMIN';
    if (lower.includes('student')) role = 'STUDENT';
    else if (lower.includes('faculty')) role = 'FACULTY';
    else if (lower.includes('dept') || lower.includes('physics') || lower.includes('botany')) {
      role = 'DEPARTMENT_ADMIN';
    }

    const profile: UserProfile = {
      ...(DEV_USERS[role] || DEV_USERS.SUPER_ADMIN),
      email,
    };
    sessionStorage.setItem('drcs_dev_user', JSON.stringify(profile));
    setUser(profile);
    return profile;
  };

  const loginAsRole = (role: string, deptSlug = 'physics') => {
    const base = DEV_USERS[role] || DEV_USERS.SUPER_ADMIN;
    const profile: UserProfile = {
      ...base,
      roles: [role],
      departments: [
        {
          id: `dept-${deptSlug}`,
          name: deptSlug.charAt(0).toUpperCase() + deptSlug.slice(1).replace('-', ' '),
          slug: deptSlug,
          code: deptSlug.slice(0, 4).toUpperCase(),
        },
      ],
    };
    sessionStorage.setItem('drcs_dev_user', JSON.stringify(profile));
    setUser(profile);
    return profile;
  };

  const logout = () => {
    sessionStorage.removeItem('drcs_dev_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading: false, login, loginAsRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
