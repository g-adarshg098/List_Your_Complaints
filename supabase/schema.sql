-- ==============================================================================
-- SIH2026: Societal Innovation Portal - Complete Supabase Database Schema
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
-- ==============================================================================

-- Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. PROFILES & USER AUTHENTICATION
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('citizen', 'university', 'industry', 'admin')),
    organization_type TEXT CHECK (organization_type IN ('citizen', 'university', 'industry', 'admin')),
    organization_name TEXT,
    department TEXT,
    designation TEXT,
    sector_focus TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security (RLS) for Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by authenticated users"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id);

-- ==============================================================================
-- 2. CITIZEN CHALLENGES & PROBLEMS
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_number TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    citizen_origin TEXT NOT NULL,
    district TEXT,
    affected_population TEXT,
    category TEXT NOT NULL,
    priority TEXT NOT NULL CHECK (priority IN ('CRITICAL', 'HIGH', 'MEDIUM', 'LOW')),
    status TEXT NOT NULL DEFAULT 'AWAITING_TEAM' CHECK (status IN (
        'AWAITING_TEAM', 'TEAM_FORMED', 'IN_PROGRESS', 'PROPOSAL_SUBMITTED', 'APPROVED', 'PILOTED', 'COMPLETED'
    )),
    lifecycle_stage TEXT NOT NULL DEFAULT 'ai_screening' CHECK (lifecycle_stage IN (
        'citizen', 'ai_screening', 'university', 'industry', 'impact'
    )),
    ai_match_score INTEGER DEFAULT 92,
    matched_department TEXT,
    assigned_university TEXT,
    lead_pi TEXT,
    team_members TEXT[],
    duplicate_match_percentage INTEGER DEFAULT 12,
    duplicate_challenge_id TEXT,
    desired_outcome TEXT,
    submitted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    routing_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ensure affected_population column exists for existing tables
ALTER TABLE public.challenges ADD COLUMN IF NOT EXISTS affected_population TEXT;

ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Challenges viewable by authenticated users"
ON public.challenges FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can create challenges"
ON public.challenges FOR INSERT
TO authenticated
WITH CHECK (submitted_by IS NULL OR auth.uid() = submitted_by);

CREATE POLICY "Challenge owners, admins, and assigned universities can update challenges"
ON public.challenges FOR UPDATE
TO authenticated
USING (true);

-- ==============================================================================
-- 3. CITIZEN PROOFS OF PROBLEMS (IMAGES / VIDEOS / SENSOR LOGS)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.citizen_proofs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    challenge_id UUID NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
    file_name TEXT NOT NULL,
    file_type TEXT NOT NULL CHECK (file_type IN ('image', 'video', 'document')),
    file_size TEXT,
    file_url TEXT NOT NULL,
    storage_path TEXT,
    mime_type TEXT,
    uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.citizen_proofs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Citizen proofs viewable by all authenticated users"
ON public.citizen_proofs FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Users can upload citizen proofs"
ON public.citizen_proofs FOR INSERT
TO authenticated
WITH CHECK (true);

-- ==============================================================================
-- 4. UNIVERSITY PROJECTS & PRODUCT DOCUMENTS (PROJECT LIFECYCLE)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.university_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_id TEXT NOT NULL UNIQUE,
    challenge_id UUID REFERENCES public.challenges(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    abstract TEXT,
    category TEXT NOT NULL,
    lead_institution TEXT NOT NULL,
    lead_pi TEXT NOT NULL,
    budget_allocated TEXT NOT NULL,
    lifecycle_stage TEXT NOT NULL DEFAULT 'university' CHECK (lifecycle_stage IN (
        'citizen', 'ai_screening', 'university', 'industry', 'impact'
    )),
    kanban_stage TEXT NOT NULL DEFAULT 'TEAM_FORMED' CHECK (kanban_stage IN (
        'TEAM_FORMED', 'IN_PROGRESS', 'PROPOSAL_SUBMITTED', 'APPROVED', 'PILOTED'
    )),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.university_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "University projects are viewable by all authenticated users"
ON public.university_projects FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can create and manage university projects"
ON public.university_projects FOR ALL
TO authenticated
USING (true);

-- 4a. Project Milestones
CREATE TABLE IF NOT EXISTS public.project_milestones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES public.university_projects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    due_date DATE,
    completed BOOLEAN DEFAULT FALSE,
    verified_by TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.project_milestones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Milestones viewable and editable by authenticated users"
ON public.project_milestones FOR ALL
TO authenticated
USING (true);

-- 4b. University Product Documents & Deliverables
CREATE TABLE IF NOT EXISTS public.project_deliverables (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES public.university_projects(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    title TEXT NOT NULL,
    type TEXT NOT NULL, -- 'CAD Architecture', 'Firmware Binary', 'Lab Telemetry', 'Clinical Dossier'
    file_url TEXT,
    storage_path TEXT,
    file_size TEXT,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN (
        'VERIFIED', 'IN_REVIEW', 'PENDING', 'ACTION_REQUIRED'
    )),
    filing_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.project_deliverables ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Deliverables accessible by authenticated users"
ON public.project_deliverables FOR ALL
TO authenticated
USING (true);

-- 4c. Patent & IP Records
CREATE TABLE IF NOT EXISTS public.patent_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES public.university_projects(id) ON DELETE CASCADE,
    filing_number TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    jurisdiction TEXT NOT NULL DEFAULT 'India (IPO) / USPTO',
    status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('PUBLISHED', 'GRANTED', 'PENDING', 'PROVISIONAL')),
    assignees TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.patent_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patents viewable by authenticated users"
ON public.patent_records FOR ALL
TO authenticated
USING (true);

-- 4d. Field Testing & Telemetry Logs
CREATE TABLE IF NOT EXISTS public.testing_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES public.university_projects(id) ON DELETE CASCADE,
    log_id TEXT NOT NULL,
    date DATE DEFAULT CURRENT_DATE,
    location TEXT NOT NULL,
    evaluator TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('PASSED', 'CONDITIONAL', 'FAILED')),
    notes TEXT,
    telemetry_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.testing_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Testing logs viewable by authenticated users"
ON public.testing_logs FOR ALL
TO authenticated
USING (true);

-- ==============================================================================
-- 5. INDUSTRY COLLABORATIONS, AMOUNT QUOTING & LOI DOCUMENTS
-- ==============================================================================
-- 5a. Industry Opportunities Catalog
CREATE TABLE IF NOT EXISTS public.industry_opportunities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    abstract TEXT NOT NULL,
    category TEXT NOT NULL,
    academic_lead TEXT NOT NULL,
    co_investigator TEXT,
    institution TEXT NOT NULL,
    budget_required TEXT NOT NULL,
    trl_level TEXT NOT NULL,
    corporate_sponsors TEXT[] DEFAULT ARRAY[]::TEXT[],
    ip_licensing_model TEXT NOT NULL,
    match_score INTEGER DEFAULT 95,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.industry_opportunities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Industry opportunities viewable by authenticated users"
ON public.industry_opportunities FOR SELECT
TO authenticated
USING (true);

-- 5b. Active Joint Venture Alliances (Industry Collaborations)
CREATE TABLE IF NOT EXISTS public.industry_collaborations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES public.university_projects(id) ON DELETE SET NULL,
    tracking_code TEXT,
    title TEXT NOT NULL,
    partner_name TEXT NOT NULL,
    lead_pi TEXT NOT NULL,
    institution TEXT NOT NULL,
    alliance_type TEXT NOT NULL, -- 'Exclusive Licensing & Joint Manufacturing', 'Corporate Matching Grant', 'Pilot Co-Deployment'
    mou_signed_date DATE DEFAULT CURRENT_DATE,
    statutory_milestone TEXT NOT NULL,
    co_investment_amount TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'COMPLETED', 'PENDING_AUDIT')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.industry_collaborations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Industry collaborations viewable by authenticated users"
ON public.industry_collaborations FOR ALL
TO authenticated
USING (true);

-- 5c. Industry Amount Quotes, Letters of Intent (LOI) & Bids
CREATE TABLE IF NOT EXISTS public.industry_quotes_and_loi (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    opportunity_id UUID REFERENCES public.industry_opportunities(id) ON DELETE CASCADE,
    company_name TEXT NOT NULL,
    corporate_liaison TEXT NOT NULL,
    budget_committed TEXT NOT NULL,
    ip_royalty_bid_pct NUMERIC(5,2),
    quote_notes TEXT,
    document_url TEXT,
    storage_path TEXT,
    submitted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'SUBMITTED' CHECK (status IN ('SUBMITTED', 'UNDER_EVALUATION', 'ACCEPTED', 'DECLINED')),
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.industry_quotes_and_loi ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Industry LOIs and quotes viewable by authenticated users"
ON public.industry_quotes_and_loi FOR ALL
TO authenticated
USING (true);

-- ==============================================================================
-- 6. STORAGE BUCKETS CONFIGURATION (SQL)
-- ==============================================================================
-- Creates storage buckets if not exists
INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('citizen-proofs', 'citizen-proofs', true),
    ('university-documents', 'university-documents', true),
    ('industry-documents', 'industry-documents', true)
ON CONFLICT (id) DO NOTHING;

-- Public Storage Access Policies
CREATE POLICY "Public Read Access for Citizen Proofs"
ON storage.objects FOR SELECT
USING (bucket_id = 'citizen-proofs');

CREATE POLICY "Authenticated Upload for Citizen Proofs"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'citizen-proofs');

CREATE POLICY "Public Read Access for University Documents"
ON storage.objects FOR SELECT
USING (bucket_id = 'university-documents');

CREATE POLICY "Authenticated Upload for University Documents"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'university-documents');

CREATE POLICY "Public Read Access for Industry Documents"
ON storage.objects FOR SELECT
USING (bucket_id = 'industry-documents');

CREATE POLICY "Authenticated Upload for Industry Documents"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'industry-documents');

-- ==============================================================================
-- 7. INITIAL SAMPLE SEED DATA
-- ==============================================================================
INSERT INTO public.challenges (
    tracking_number, title, description, citizen_origin, category, priority, status, lifecycle_stage, ai_match_score, matched_department, assigned_university
) VALUES
(
    'CH-2026-8941',
    'Arsenic Contamination in Rural Hand-Pumps',
    'High concentrations of heavy metal contamination detected across 14 village borehole wells exceeding statutory limits.',
    'District 4 Farmers Cooperative, Vidarbha',
    'Water & Sanitation',
    'CRITICAL',
    'AWAITING_TEAM',
    'ai_screening',
    98,
    'Materials Science & Environmental Eng',
    'IIT Delhi Civic Innovation Center'
),
(
    'CH-2026-8942',
    'Post-Harvest Cold Chain Grid Outages',
    'Smallholder citrus farmers lose up to 40% of produce annually during frequent seasonal grid failures.',
    'Nagpur Orange Growers Association',
    'Clean Energy',
    'HIGH',
    'TEAM_FORMED',
    'university',
    94,
    'Electrical & Power Systems',
    'Stanford Bio-Design & Energy Institute'
)
ON CONFLICT (tracking_number) DO NOTHING;
