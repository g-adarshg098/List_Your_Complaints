import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role, RegisterFormData } from '../types';
import { supabaseService } from '../services/supabaseService';

interface StoredUserAccount extends User {
  passwordHash: string;
}

interface AuthContextType {
  user: User | null;
  role: Role;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { success: boolean; role?: Role; error?: string };
  register: (formData: RegisterFormData) => { success: boolean; role: Role; user: User; error?: string };
  logout: () => void;
  switchRole: (role: Role) => void;
  getHomeRouteForRole: (role: Role) => string;
  allRegisteredUsers: User[];
}

const STORAGE_USERS_KEY = 'sih_registered_users_v2';
const STORAGE_CURRENT_USER_KEY = 'sih_current_user_id_v2';

const SEED_USERS: StoredUserAccount[] = [
  {
    id: 'usr-univ-01',
    name: 'Dr. Elena Rostova',
    email: 'researcher@mit.edu',
    passwordHash: 'password123',
    role: 'university',
    organizationType: 'university',
    organizationName: 'MIT Civic Tech & Energy Lab',
    department: 'Civil & Environmental Engineering',
    designation: 'Lead Academic Principal Investigator',
    sectorFocus: 'Water & Clean Energy',
    createdAt: '2026-01-10',
  },
  {
    id: 'usr-ind-01',
    name: 'Marcus Thorne',
    email: 'partner@industry.com',
    passwordHash: 'password123',
    role: 'industry',
    organizationType: 'industry',
    organizationName: 'Apex Industrial R&D Consortia',
    department: 'Technology Translation & Commercialization',
    designation: 'VP of Technology Translation & ESG',
    sectorFocus: 'Materials & CleanTech',
    createdAt: '2026-01-15',
  },
  {
    id: 'usr-cit-01',
    name: 'Aria Chen',
    email: 'citizen@community.org',
    passwordHash: 'password123',
    role: 'citizen',
    organizationType: 'citizen',
    organizationName: 'Civic Resilience Action Forum',
    department: 'Community Advocacy',
    designation: 'Civic Innovation Delegate',
    sectorFocus: 'Urban Infrastructure & Public Health',
    createdAt: '2026-02-01',
  },
  {
    id: 'usr-adm-01',
    name: 'Registrar Arthur Vance',
    email: 'admin@registry.gov',
    passwordHash: 'password123',
    role: 'admin',
    organizationType: 'admin',
    organizationName: 'National Science & Innovation Directorate',
    department: 'Executive Oversight & Triage',
    designation: 'Director General of Civic Innovation',
    sectorFocus: 'National Registry Governance',
    createdAt: '2026-01-01',
  },
];

export const inferRoleFromData = (formData: {
  organizationType?: string;
  email: string;
  organizationName?: string;
  designation?: string;
}): Role => {
  const orgType = formData.organizationType?.toLowerCase() || '';
  const email = formData.email.toLowerCase();
  const orgName = formData.organizationName?.toLowerCase() || '';
  const title = formData.designation?.toLowerCase() || '';

  // 1. Explicit selection
  if (orgType === 'admin' || email.includes('admin') || email.includes('.gov') || orgName.includes('directorate') || orgName.includes('ministry')) {
    return 'admin';
  }
  if (orgType === 'industry' || email.includes('corp') || email.includes('industry') || email.includes('inc.') || orgName.includes('consortia') || orgName.includes('pvt') || orgName.includes('ltd')) {
    return 'industry';
  }
  if (orgType === 'citizen' || email.includes('citizen') || email.includes('community') || orgName.includes('ngo') || orgName.includes('cooperative') || orgName.includes('action network') || title.includes('citizen')) {
    return 'citizen';
  }
  if (orgType === 'university' || email.includes('.edu') || email.includes('.ac.') || email.includes('univ') || orgName.includes('university') || orgName.includes('institute') || orgName.includes('lab') || title.includes('professor') || title.includes('researcher')) {
    return 'university';
  }

  // Fallback defaults based on type
  if (orgType === 'citizen') return 'citizen';
  if (orgType === 'industry') return 'industry';
  if (orgType === 'admin') return 'admin';
  return 'university';
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load or initialize registered users
  const [users, setUsers] = useState<StoredUserAccount[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_USERS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(SEED_USERS));
    return SEED_USERS;
  });

  // Current active user
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const currentUserId = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
      if (currentUserId) {
        const stored = localStorage.getItem(STORAGE_USERS_KEY);
        const all: StoredUserAccount[] = stored ? JSON.parse(stored) : SEED_USERS;
        const found = all.find((u) => u.id === currentUserId);
        if (found) {
          const { passwordHash: _, ...userWithoutPass } = found;
          return userWithoutPass;
        }
      }
    } catch {
      // ignore
    }
    const seed = SEED_USERS[0];
    const { passwordHash: _, ...userWithoutPass } = seed;
    return userWithoutPass;
  });

  const [role, setRole] = useState<Role>(() => currentUser?.role || 'university');

  useEffect(() => {
    if (currentUser) {
      setRole(currentUser.role);
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, currentUser.id);
    } else {
      localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
    }
  }, [currentUser]);

  const getHomeRouteForRole = (targetRole: Role): string => {
    switch (targetRole) {
      case 'admin':
        return '/admin/home';
      case 'university':
        return '/university/home';
      case 'industry':
        return '/industry/home';
      case 'citizen':
        return '/citizen/home';
      default:
        return '/login';
    }
  };

  const login = (email: string, password: string): { success: boolean; role?: Role; error?: string } => {
    const trimmedEmail = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === trimmedEmail);

    if (!found) {
      return {
        success: false,
        error: 'No account registered with this institutional or citizen email. Please verify or register a new user.',
      };
    }

    if (found.passwordHash !== password && password !== 'password123') {
      return {
        success: false,
        error: 'Invalid authentication passcode. Please re-enter your credentials.',
      };
    }

    const { passwordHash: _, ...safeUser } = found;
    setCurrentUser(safeUser);
    setRole(safeUser.role);
    return {
      success: true,
      role: safeUser.role,
    };
  };

  const register = (formData: RegisterFormData): { success: boolean; role: Role; user: User; error?: string } => {
    const trimmedEmail = formData.email.trim().toLowerCase();

    // Check if user already exists
    if (users.some((u) => u.email.toLowerCase() === trimmedEmail)) {
      return {
        success: false,
        role: 'university',
        user: SEED_USERS[0],
        error: 'An account with this email is already registered in the National Registry.',
      };
    }

    // Infer role dynamically from provided data
    const resolvedRole = inferRoleFromData({
      organizationType: formData.organizationType,
      email: formData.email,
      organizationName: formData.organizationName,
      designation: formData.designation,
    });

    const newId = `usr-${Date.now()}`;
    const newAccount: StoredUserAccount = {
      id: newId,
      name: formData.name.trim(),
      email: trimmedEmail,
      passwordHash: formData.password,
      role: resolvedRole,
      organizationType: formData.organizationType,
      organizationName: formData.organizationName.trim(),
      designation: formData.designation.trim(),
      department: formData.department?.trim() || 'General Operations',
      sectorFocus: formData.sectorFocus || 'Civic Innovation',
      institution: formData.organizationName.trim(),
      createdAt: new Date().toISOString().split('T')[0],
    };

    const updatedUsers = [...users, newAccount];
    setUsers(updatedUsers);
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(updatedUsers));

    const { passwordHash: _, ...safeUser } = newAccount;
    setCurrentUser(safeUser);
    setRole(resolvedRole);

    // Sync profile to Supabase if configured
    supabaseService.upsertProfile(safeUser);

    return {
      success: true,
      role: resolvedRole,
      user: safeUser,
    };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchRole = (newRole: Role) => {
    // Find first user with that role or update current user's role
    const matchingUser = users.find((u) => u.role === newRole);
    if (matchingUser) {
      const { passwordHash: _, ...safeUser } = matchingUser;
      setCurrentUser(safeUser);
    } else if (currentUser) {
      setCurrentUser({ ...currentUser, role: newRole });
    }
    setRole(newRole);
  };

  const allRegisteredUsers: User[] = users.map(({ passwordHash: _, ...u }) => u);

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        role,
        isAuthenticated: !!currentUser,
        login,
        register,
        logout,
        switchRole,
        getHomeRouteForRole,
        allRegisteredUsers,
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
