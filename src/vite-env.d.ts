/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_SUPABASE_CITIZEN_PROOFS_BUCKET?: string;
  readonly VITE_SUPABASE_UNIVERSITY_DOCS_BUCKET?: string;
  readonly VITE_SUPABASE_INDUSTRY_DOCS_BUCKET?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
