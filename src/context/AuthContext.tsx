import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role, RegisterFormData } from '../types';
import { supabaseService } from '../services/supabaseService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface StoredUserAccount extends User {
  passwordHash: string;
}

interface AuthContextType {
  user: User | null;
  role: Role;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; role?: Role; error?: string }>;
  register: (formData: RegisterFormData) => Promise<{ success: boolean; role?: Role; user?: User; error?: string }>;
  logout: () => void;
  switchRole: (role: Role) => void;
  getHomeRouteForRole: (role: Role) => string;
  allRegisteredUsers: User[];
}

const STORAGE_USERS_KEY = 'sih_registered_users_v2';
const STORAGE_CURRENT_USER_KEY = 'sih_current_user_id_v2';

const generateUUID = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

const SEED_USERS: StoredUserAccount[] = [
  {
    id: 'c0a80101-0000-4000-8000-000000000001',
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
    id: 'c0a80101-0000-4000-8000-000000000002',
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
    id: 'c0a80101-0000-4000-8000-000000000003',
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
    id: 'c0a80101-0000-4000-8000-000000000004',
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

  // Current active user - defaults to null for unauthenticated visitors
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
    return null;
  });

  const [role, setRole] = useState<Role>(() => currentUser?.role || 'citizen');

  useEffect(() => {
    if (currentUser) {
      setRole(currentUser.role);
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, currentUser.id);
    } else {
      localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
    }
  }, [currentUser]);

  // Sync session with Supabase Auth when configured
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        supabaseService.getProfile(session.user.id).then((profile) => {
          if (profile) {
            setCurrentUser(profile);
            setRole(profile.role);
          }
        });
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        supabaseService.getProfile(session.user.id).then((profile) => {
          if (profile) {
            setCurrentUser(profile);
            setRole(profile.role);
          }
        });
      } else if (_event === 'SIGNED_OUT') {
        setCurrentUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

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

  const login = async (email: string, password: string): Promise<{ success: boolean; role?: Role; error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();

    // 1. Authenticate with real Supabase Auth session if configured
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });

        if (!error && data?.user) {
          const profile = await supabaseService.getProfile(data.user.id);
          if (profile) {
            setCurrentUser(profile);
            setRole(profile.role);
            return {
              success: true,
              role: profile.role,
            };
          }
        }
      } catch (err) {
        console.warn('Supabase signIn error, falling back to local credentials:', err);
      }
    }

    // 2. Fallback to local accounts
    const found = users.find((u) => u.email.toLowerCase() === trimmedEmail);

    if (!found) {
      return {
        success: false,
        error: 'No account registered with this institutional or citizen email. Please verify or register a new user.',
      };
    }

    // Strict authentication check against stored password
    if (found.passwordHash !== password) {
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

  const register = async (formData: RegisterFormData): Promise<{ success: boolean; role?: Role; user?: User; error?: string }> => {
    const trimmedEmail = formData.email.trim().toLowerCase();

    // Check if user already exists locally
    if (users.some((u) => u.email.toLowerCase() === trimmedEmail)) {
      return {
        success: false,
        error: 'An account with this email address already exists.',
      };
    }

    const resolvedRole: Role = inferRoleFromData({
      organizationType: formData.organizationType,
      email: formData.email,
      organizationName: formData.organizationName,
      designation: formData.designation,
    });

    // 1. Attempt Supabase Auth Sign Up if configured
    let supabaseUserId: string | null = null;
    if (isSupabaseConfigured) {
      const { user: supaUser, error: supaErr } = await supabaseService.signUpUser(
        trimmedEmail,
        formData.password,
        {
          name: formData.name.trim(),
          role: resolvedRole,
          organization_type: formData.organizationType,
          organization_name: formData.organizationName.trim(),
          designation: formData.designation.trim(),
        }
      );

      if (supaUser) {
        supabaseUserId = supaUser.id;
      } else if (supaErr && !(supaErr as any)?.message?.includes('already registered')) {
        console.warn('Supabase auth signup warning:', supaErr);
      }
    }

    // Generate valid UUID for database compatibility
    const accountId = supabaseUserId || generateUUID();

    const newAccount: StoredUserAccount = {
      id: accountId,
      name: formData.name.trim(),
      email: trimmedEmail,
      passwordHash: formData.password,
      role: resolvedRole,
      organizationType: formData.organizationType,
      organizationName: formData.organizationName.trim(),
      designation: formData.designation.trim(),
      department: formData.department?.trim() || undefined,
      sectorFocus: formData.sectorFocus?.trim() || undefined,
      createdAt: new Date().toISOString().split('T')[0],
    };

    const updatedUsers = [...users, newAccount];
    setUsers(updatedUsers);
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(updatedUsers));

    const { passwordHash: _, ...safeUser } = newAccount;
    setCurrentUser(safeUser);
    setRole(resolvedRole);

    // Sync profile to Supabase profiles table
    await supabaseService.upsertProfile(safeUser);

    return {
      success: true,
      role: resolvedRole,
      user: safeUser,
    };
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.warn('Supabase signOut error:', e);
      }
    }
    setCurrentUser(null);
  };

  const switchRole = (newRole: Role) => {
    if (!currentUser) return;
    // Find first user with that role or update current user's role
    const matchingUser = users.find((u) => u.role === newRole);
    if (matchingUser) {
      const { passwordHash: _, ...safeUser } = matchingUser;
      setCurrentUser(safeUser);
    } else {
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
