import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('your-project-ref') &&
  !supabaseAnonKey.includes('your-anon-key-here')
);

export const supabase: SupabaseClient = createClient(
  isSupabaseConfigured ? supabaseUrl : 'https://placeholder.supabase.co',
  isSupabaseConfigured ? supabaseAnonKey : 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  }
);

export const STORAGE_BUCKETS = {
  CITIZEN_PROOFS: import.meta.env.VITE_SUPABASE_CITIZEN_PROOFS_BUCKET || 'citizen-proofs',
  UNIVERSITY_DOCS: import.meta.env.VITE_SUPABASE_UNIVERSITY_DOCS_BUCKET || 'university-documents',
  INDUSTRY_DOCS: import.meta.env.VITE_SUPABASE_INDUSTRY_DOCS_BUCKET || 'industry-documents',
} as const;
