-- ============================================================================
-- Supabase PostgreSQL Relational Schema: Project Lifecycle Management System (PLMS)
-- Modules: University Collaboration & Industry Partnership Integrated PLMS
-- Generated for Production Supabase Deployment
-- ============================================================================

-- Enable necessary PostgreSQL extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enum types
CREATE TYPE user_role AS ENUM ('admin', 'faculty', 'student', 'industry', 'mentor');
CREATE TYPE project_stage AS ENUM (
    'proposal_approved', 'project_baseline', 'planning', 'development',
    'milestone_review', 'industry_validation', 'pilot', 'final_review',
    'ip_tech_transfer', 'final_submission', 'completed'
);
CREATE TYPE project_health AS ENUM ('on_track', 'at_risk', 'delayed', 'completed');
CREATE TYPE baseline_status AS ENUM ('draft', 'confirmed', 'locked');
CREATE TYPE milestone_status AS ENUM (
    'not_started', 'in_progress', 'submitted', 'under_review',
    'approved', 'rejected', 'delayed'
);
CREATE TYPE review_status AS ENUM ('pending', 'approved', 'rejected', 'changes_requested');
CREATE TYPE funding_status AS ENUM ('pending', 'approved', 'released', 'rejected');
CREATE TYPE pilot_status AS ENUM (
    'planned', 'in_progress', 'testing', 'validated', 'needs_improvement', 'completed'
);
CREATE TYPE patent_status AS ENUM ('not_started', 'under_review', 'filed', 'approved', 'transferred');
CREATE TYPE tech_transfer_status AS ENUM (
    'not_started', 'in_discussion', 'agreement_drafted', 'signed', 'transferred'
);
CREATE TYPE risk_level AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE risk_status AS ENUM ('identified', 'mitigating', 'mitigated', 'closed');

-- 1. Users table (synced with Supabase Auth auth.users)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'student',
    organization TEXT NOT NULL,
    designation TEXT,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Universities & Departments (University Collaboration Module)
CREATE TABLE IF NOT EXISTS universities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    state TEXT NOT NULL,
    tier TEXT DEFAULT 'Tier-1',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    university_id UUID REFERENCES universities(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    code TEXT NOT NULL,
    hod_name TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Faculty Mentors
CREATE TABLE IF NOT EXISTS faculty_mentors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    university_id UUID REFERENCES universities(id) ON DELETE CASCADE,
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    designation TEXT NOT NULL,
    specializations TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Student Teams & Members
CREATE TABLE IF NOT EXISTS student_teams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    university_id UUID REFERENCES universities(id) ON DELETE CASCADE,
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    lead_student_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS student_team_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    team_id UUID REFERENCES student_teams(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    role_in_team TEXT DEFAULT 'Core Researcher',
    academic_year TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Technical Proposals (Upstream dependency: University Collaboration Module)
CREATE TABLE IF NOT EXISTS technical_proposals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    proposal_number TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    problem_statement TEXT NOT NULL,
    university_id UUID REFERENCES universities(id) ON DELETE CASCADE,
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    student_team_id UUID REFERENCES student_teams(id) ON DELETE CASCADE,
    faculty_mentor_id UUID REFERENCES faculty_mentors(id) ON DELETE CASCADE,
    objectives TEXT[] NOT NULL DEFAULT '{}',
    scope TEXT NOT NULL,
    expected_deliverables TEXT[] NOT NULL DEFAULT '{}',
    duration_months INT NOT NULL DEFAULT 6,
    estimated_budget NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    approved_date TIMESTAMPTZ,
    approval_authority TEXT,
    approval_status TEXT NOT NULL DEFAULT 'approved',
    proposal_doc_url TEXT,
    is_project_created BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Industry Partners (Upstream dependency: Industry Partnership Module)
CREATE TABLE IF NOT EXISTS industry_partners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    logo_url TEXT,
    contact_person TEXT NOT NULL,
    contact_email TEXT NOT NULL,
    contact_phone TEXT,
    partnership_type TEXT NOT NULL DEFAULT 'Direct Industry Sponsor',
    is_csr_partner BOOLEAN DEFAULT FALSE,
    funding_commitment NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    tech_mentor_name TEXT NOT NULL,
    tech_mentor_email TEXT NOT NULL,
    tech_mentor_designation TEXT,
    requirements TEXT[] DEFAULT '{}',
    pilot_requirements TEXT,
    ip_requirements TEXT,
    mentorship_details TEXT,
    status TEXT NOT NULL DEFAULT 'confirmed',
    confirmed_date TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Projects Core Table (PLMS central hub)
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_number TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    source_proposal_id UUID REFERENCES technical_proposals(id) ON DELETE RESTRICT,
    university_id UUID REFERENCES universities(id) ON DELETE RESTRICT,
    department_id UUID REFERENCES departments(id) ON DELETE RESTRICT,
    student_team_id UUID REFERENCES student_teams(id) ON DELETE RESTRICT,
    faculty_mentor_id UUID REFERENCES faculty_mentors(id) ON DELETE RESTRICT,
    industry_partner_id UUID REFERENCES industry_partners(id) ON DELETE SET NULL,
    problem_statement TEXT NOT NULL,
    objectives TEXT[] NOT NULL DEFAULT '{}',
    scope TEXT NOT NULL,
    start_date DATE NOT NULL,
    expected_completion_date DATE NOT NULL,
    total_budget NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    released_budget NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    progress_percentage INT NOT NULL DEFAULT 0,
    current_stage project_stage NOT NULL DEFAULT 'proposal_approved',
    health project_health NOT NULL DEFAULT 'on_track',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Project Baselines
CREATE TABLE IF NOT EXISTS project_baselines (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID UNIQUE REFERENCES projects(id) ON DELETE CASCADE,
    project_number TEXT NOT NULL,
    project_title TEXT NOT NULL,
    problem_statement TEXT NOT NULL,
    objectives TEXT[] NOT NULL DEFAULT '{}',
    scope TEXT NOT NULL,
    deliverables TEXT[] NOT NULL DEFAULT '{}',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    budget NUMERIC(12, 2) NOT NULL,
    success_criteria TEXT[] NOT NULL DEFAULT '{}',
    status baseline_status NOT NULL DEFAULT 'draft',
    confirmed_by TEXT,
    confirmed_at TIMESTAMPTZ,
    locked_by TEXT,
    locked_at TIMESTAMPTZ,
    integrity_hash TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Milestones
CREATE TABLE IF NOT EXISTS milestones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    milestone_number INT NOT NULL,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    start_date DATE NOT NULL,
    due_date DATE NOT NULL,
    responsible_person TEXT NOT NULL,
    responsible_role TEXT NOT NULL,
    percentage_weight INT NOT NULL DEFAULT 20,
    status milestone_status NOT NULL DEFAULT 'not_started',
    submission_date TIMESTAMPTZ,
    submission_notes TEXT,
    submission_doc_url TEXT,
    is_joint_milestone BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Milestone Reviews (Dual/Triple Review Workflow)
CREATE TABLE IF NOT EXISTS milestone_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    milestone_id UUID REFERENCES milestones(id) ON DELETE CASCADE,
    reviewer_role TEXT NOT NULL, -- 'faculty', 'industry', 'admin'
    reviewer_name TEXT NOT NULL,
    reviewer_email TEXT NOT NULL,
    status review_status NOT NULL DEFAULT 'pending',
    feedback TEXT,
    review_date TIMESTAMPTZ DEFAULT NOW()
);

-- 11. Joint Milestones (Cross-Organizational Matrix)
CREATE TABLE IF NOT EXISTS joint_milestones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    milestone_id UUID REFERENCES milestones(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    university_responsibility TEXT NOT NULL,
    industry_responsibility TEXT NOT NULL,
    deliverable TEXT NOT NULL,
    due_date DATE NOT NULL,
    funding_stage_name TEXT,
    industry_approval_required BOOLEAN DEFAULT TRUE,
    faculty_approval_required BOOLEAN DEFAULT TRUE,
    status milestone_status NOT NULL DEFAULT 'not_started',
    industry_validation_notes TEXT,
    faculty_validation_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. Funding Stages & Disbursements
CREATE TABLE IF NOT EXISTS funding_stages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    stage_number INT NOT NULL,
    stage_name TEXT NOT NULL,
    percentage INT NOT NULL,
    amount NUMERIC(12, 2) NOT NULL,
    release_condition TEXT NOT NULL,
    status funding_status NOT NULL DEFAULT 'pending',
    approved_by TEXT,
    approved_at TIMESTAMPTZ,
    released_at TIMESTAMPTZ,
    disbursement_reference TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. Deliverables
CREATE TABLE IF NOT EXISTS deliverables (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    assigned_team TEXT NOT NULL,
    due_date DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    completion_percentage INT DEFAULT 0,
    document_name TEXT,
    document_url TEXT,
    faculty_approval review_status DEFAULT 'pending',
    industry_approval review_status DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. Industry Pilots
CREATE TABLE IF NOT EXISTS pilot_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID UNIQUE REFERENCES projects(id) ON DELETE CASCADE,
    pilot_number TEXT UNIQUE NOT NULL,
    industry_partner_name TEXT NOT NULL,
    industry_mentor_name TEXT NOT NULL,
    pilot_objective TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    location TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    test_parameters TEXT[] DEFAULT '{}',
    expected_results TEXT NOT NULL,
    actual_results TEXT,
    industry_feedback TEXT,
    faculty_feedback TEXT,
    validation_status pilot_status NOT NULL DEFAULT 'planned',
    pilot_report_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. IP & Technology Transfer Registry
CREATE TABLE IF NOT EXISTS ip_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID UNIQUE REFERENCES projects(id) ON DELETE CASCADE,
    ip_type TEXT NOT NULL DEFAULT 'Patent',
    title TEXT NOT NULL,
    contributors TEXT[] DEFAULT '{}',
    university_ownership_percentage INT NOT NULL DEFAULT 50,
    industry_ownership_percentage INT NOT NULL DEFAULT 50,
    student_ownership_percentage INT DEFAULT 0,
    patent_status patent_status NOT NULL DEFAULT 'not_started',
    patent_application_number TEXT,
    filing_date DATE,
    confidentiality_status TEXT DEFAULT 'Standard NDA',
    technology_transfer_status tech_transfer_status NOT NULL DEFAULT 'not_started',
    license_terms TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. Documents (Integrated with Supabase Storage)
CREATE TABLE IF NOT EXISTS documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    file_name TEXT NOT NULL,
    version TEXT NOT NULL DEFAULT 'v1.0',
    uploaded_by TEXT NOT NULL,
    uploaded_by_role TEXT NOT NULL,
    upload_date TIMESTAMPTZ DEFAULT NOW(),
    category TEXT NOT NULL,
    file_size_bytes BIGINT NOT NULL DEFAULT 0,
    file_type TEXT NOT NULL,
    storage_path TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active'
);

-- 17. Project Risks
CREATE TABLE IF NOT EXISTS risks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    risk_name TEXT NOT NULL,
    description TEXT NOT NULL,
    probability TEXT NOT NULL,
    impact TEXT NOT NULL,
    risk_level risk_level NOT NULL DEFAULT 'medium',
    mitigation TEXT NOT NULL,
    owner TEXT NOT NULL,
    status risk_status NOT NULL DEFAULT 'identified',
    identified_date DATE DEFAULT CURRENT_DATE
);

-- 18. Notifications (Realtime Enabled)
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'system',
    read BOOLEAN NOT NULL DEFAULT FALSE,
    action_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 19. Project Activity Stream
CREATE TABLE IF NOT EXISTS project_activity (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    actor_name TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    action TEXT NOT NULL,
    details TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_baselines ENABLE ROW LEVEL SECURITY;
ALTER TABLE milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE deliverables ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Admins: Full Access
CREATE POLICY "Admins have full access" ON projects
    FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Read access for authenticated users
CREATE POLICY "Authenticated users can view projects" ON projects
    FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================================================
-- Realtime Replication Setup (Supabase Realtime)
-- ============================================================================
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;
ALTER PUBLICATION supabase_realtime ADD TABLE milestones;
ALTER PUBLICATION supabase_realtime ADD TABLE funding_stages;
ALTER PUBLICATION supabase_realtime ADD TABLE project_activity;
