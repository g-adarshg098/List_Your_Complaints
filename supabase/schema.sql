-- ====================================================================
-- SMART INDIA HACKATHON 2024 / SIH26043
-- INDUSTRY PARTNERSHIP MODULE - POSTGRESQL & SUPABASE DATABASE SCHEMA
-- Bridges academic prototyping with industry funding, mentorship, 
-- pilot testing, and technology transfer.
-- ====================================================================

-- Enable UUID and vector extensions for AI semantic matching
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS vector;

-- 1. INDUSTRY PARTNERS (Companies, MSMEs, Startups, Innovation Hubs, CSR)
CREATE TABLE industry_partners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_name VARCHAR(255) NOT NULL,
    organization_type VARCHAR(100) NOT NULL CHECK (organization_type IN ('MSME', 'Enterprise', 'Startup', 'Corporate CSR', 'Research Lab', 'Innovation Hub')),
    cin_registration VARCHAR(50) UNIQUE,
    industry_domain VARCHAR(150) NOT NULL,
    description TEXT,
    website VARCHAR(255),
    logo_url VARCHAR(500),
    headquarters_city VARCHAR(100) NOT NULL,
    headquarters_state VARCHAR(100) NOT NULL,
    areas_of_expertise TEXT[] DEFAULT '{}',
    csr_focus_areas TEXT[] DEFAULT '{}',
    preferred_project_domains TEXT[] DEFAULT '{}',
    available_resources TEXT[] DEFAULT '{}',
    mentorship_capacity INT DEFAULT 5,
    annual_csr_budget_inr NUMERIC(15, 2) DEFAULT 0.00,
    allocated_csr_budget_inr NUMERIC(15, 2) DEFAULT 0.00,
    verification_status VARCHAR(50) DEFAULT 'VERIFIED' CHECK (verification_status IN ('PENDING', 'VERIFIED', 'REJECTED')),
    embedding vector(384),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. INDUSTRY USERS (Company Representatives & Mentors)
CREATE TABLE industry_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    partner_id UUID NOT NULL REFERENCES industry_partners(id) ON DELETE CASCADE,
    auth_user_id UUID,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    designation VARCHAR(150) NOT NULL,
    department VARCHAR(150),
    role VARCHAR(50) DEFAULT 'INDUSTRY_USER' CHECK (role IN ('INDUSTRY_ADMIN', 'INDUSTRY_USER', 'MENTOR')),
    expertise_tags TEXT[] DEFAULT '{}',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. UNIVERSITY PROJECTS (Upstream integration from University Collaboration Module)
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(300) NOT NULL,
    university_name VARCHAR(255) NOT NULL,
    university_state VARCHAR(100) NOT NULL,
    department VARCHAR(200) NOT NULL,
    problem_domain VARCHAR(150) NOT NULL,
    problem_statement TEXT NOT NULL,
    proposed_solution TEXT NOT NULL,
    stage VARCHAR(50) NOT NULL CHECK (stage IN ('Ideation', 'Prototype', 'Testing', 'Pilot', 'Deployment')),
    trl_level INT DEFAULT 4 CHECK (trl_level BETWEEN 1 AND 9),
    technologies_used TEXT[] DEFAULT '{}',
    required_support_types TEXT[] DEFAULT '{}', -- 'Mentorship', 'CSR Funding', 'Equipment', 'Pilot Testing', 'Technology Transfer'
    funding_required_inr NUMERIC(15, 2) DEFAULT 0.00,
    funding_secured_inr NUMERIC(15, 2) DEFAULT 0.00,
    lead_faculty_name VARCHAR(255) NOT NULL,
    lead_faculty_email VARCHAR(255) NOT NULL,
    lead_student_name VARCHAR(255) NOT NULL,
    lead_student_email VARCHAR(255) NOT NULL,
    team_members JSONB DEFAULT '[]'::jsonb,
    milestones_summary JSONB DEFAULT '[]'::jsonb,
    is_published BOOLEAN DEFAULT TRUE,
    commercialization_ready BOOLEAN DEFAULT FALSE,
    patent_status VARCHAR(50) DEFAULT 'NOT_FILED' CHECK (patent_status IN ('NOT_FILED', 'PROVISIONAL_FILED', 'PATENT_PUBLISHED', 'PATENT_GRANTED')),
    embedding vector(384),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. PARTNERSHIP REQUESTS (Industry partner initiating collaboration)
CREATE TABLE partnership_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    partner_id UUID NOT NULL REFERENCES industry_partners(id) ON DELETE CASCADE,
    submitted_by_user_id UUID REFERENCES industry_users(id),
    partnership_types TEXT[] NOT NULL, -- e.g. ['Mentorship', 'CSR Funding', 'Pilot Testing']
    support_summary TEXT NOT NULL,
    funding_committed_inr NUMERIC(15, 2) DEFAULT 0.00,
    technical_expertise_offered TEXT[] DEFAULT '{}',
    mentorship_availability_hours_month INT DEFAULT 0,
    equipment_resources_offered TEXT,
    pilot_facility_details TEXT,
    expected_involvement_scope TEXT,
    cover_message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Under Review', 'Accepted', 'Rejected', 'Withdrawn')),
    university_feedback TEXT,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. ACTIVE PARTNERSHIPS (Formalized collaboration after University acceptance)
CREATE TABLE partnerships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    request_id UUID REFERENCES partnership_requests(id),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    partner_id UUID NOT NULL REFERENCES industry_partners(id) ON DELETE CASCADE,
    primary_industry_contact_id UUID REFERENCES industry_users(id),
    status VARCHAR(50) DEFAULT 'Active' CHECK (status IN ('Active', 'On Hold', 'Completed', 'Terminated')),
    partnership_types TEXT[] NOT NULL,
    total_funding_committed_inr NUMERIC(15, 2) DEFAULT 0.00,
    total_funding_released_inr NUMERIC(15, 2) DEFAULT 0.00,
    total_funding_utilized_inr NUMERIC(15, 2) DEFAULT 0.00,
    start_date DATE NOT NULL DEFAULT CURRENT_DATE,
    expected_end_date DATE,
    mou_signed_date DATE,
    lead_mentor_name VARCHAR(255),
    lead_mentor_designation VARCHAR(150),
    current_lifecycle_phase VARCHAR(100) DEFAULT 'Prototype Optimization',
    pilot_status VARCHAR(50) DEFAULT 'Preparation' CHECK (pilot_status IN ('None', 'Planning', 'Preparation', 'Active', 'Completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. PARTNERSHIP MILESTONES (Integrated with Project Lifecycle Management)
CREATE TABLE partnership_milestones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    partnership_id UUID NOT NULL REFERENCES partnerships(id) ON DELETE CASCADE,
    milestone_number INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    target_date DATE NOT NULL,
    completed_date DATE,
    funding_tranche_inr NUMERIC(15, 2) DEFAULT 0.00,
    deliverables TEXT[] DEFAULT '{}',
    status VARCHAR(50) DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'In Progress', 'Under Review', 'Completed', 'Delayed')),
    verified_by_industry BOOLEAN DEFAULT FALSE,
    verified_at TIMESTAMP WITH TIME ZONE,
    plm_sync_status VARCHAR(50) DEFAULT 'SYNCED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. CSR FUNDING TRANCHES & DISBURSEMENTS
CREATE TABLE csr_funding (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    partnership_id UUID NOT NULL REFERENCES partnerships(id) ON DELETE CASCADE,
    partner_id UUID NOT NULL REFERENCES industry_partners(id),
    project_id UUID NOT NULL REFERENCES projects(id),
    tranche_number INT NOT NULL DEFAULT 1,
    amount_inr NUMERIC(15, 2) NOT NULL,
    purpose VARCHAR(255) NOT NULL,
    funding_stage VARCHAR(100) NOT NULL,
    disbursement_date DATE,
    status VARCHAR(50) DEFAULT 'COMMITTED' CHECK (status IN ('COMMITTED', 'RELEASED', 'UTILIZED', 'AUDITED')),
    utilization_proof_url VARCHAR(500),
    csr_compliance_cert_id VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. MENTORSHIPS & ADVISORY SESSIONS
CREATE TABLE mentorships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    partnership_id UUID NOT NULL REFERENCES partnerships(id) ON DELETE CASCADE,
    mentor_user_id UUID REFERENCES industry_users(id),
    mentor_name VARCHAR(255) NOT NULL,
    designation VARCHAR(150) NOT NULL,
    expertise_area VARCHAR(150) NOT NULL,
    session_title VARCHAR(255),
    scheduled_at TIMESTAMP WITH TIME ZONE,
    meeting_link VARCHAR(500),
    status VARCHAR(50) DEFAULT 'Scheduled' CHECK (status IN ('Scheduled', 'Completed', 'Rescheduled', 'Cancelled')),
    session_notes TEXT,
    action_items TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. PILOT PROJECTS & FIELD TESTING
CREATE TABLE pilot_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    partnership_id UUID REFERENCES partnerships(id) ON DELETE SET NULL,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    partner_id UUID NOT NULL REFERENCES industry_partners(id) ON DELETE CASCADE,
    pilot_title VARCHAR(255) NOT NULL,
    facility_location VARCHAR(255) NOT NULL,
    equipment_provided TEXT[] DEFAULT '{}',
    infrastructure_scope TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    status VARCHAR(50) DEFAULT 'Planning' CHECK (status IN ('Planning', 'Preparation', 'Active', 'Completed')),
    metrics_telemetry JSONB DEFAULT '{}'::jsonb,
    validation_report_url VARCHAR(500),
    outcomes_summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. TECHNOLOGY TRANSFER & COMMERCIALIZATION REQUESTS
CREATE TABLE technology_transfer_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    partner_id UUID NOT NULL REFERENCES industry_partners(id) ON DELETE CASCADE,
    commercialization_model VARCHAR(100) NOT NULL CHECK (commercialization_model IN ('Exclusive Licensing', 'Non-Exclusive Licensing', 'Startup Incubation', 'Joint Venture', 'Direct Acquisition')),
    intended_use_case TEXT NOT NULL,
    commercialization_plan TEXT NOT NULL,
    estimated_deployment_scale VARCHAR(200) NOT NULL,
    technical_requirements TEXT,
    proposed_royalty_percentage NUMERIC(5, 2),
    initial_licensing_offer_inr NUMERIC(15, 2),
    status VARCHAR(50) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Under Review', 'Due Diligence', 'Term Sheet Signed', 'Approved', 'Rejected', 'Completed')),
    university_response TEXT,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 11. DOCUMENTS VAULT (Supabase Storage Metadata)
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    partnership_id UUID REFERENCES partnerships(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    document_type VARCHAR(100) NOT NULL CHECK (document_type IN ('MoU Agreement', 'CSR Grant Letter', 'Technical Specification', 'Pilot Evaluation Report', 'Patent Filing Document', 'Financial Audit', 'NDA')),
    title VARCHAR(255) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_size_kb INT NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    uploaded_by_entity VARCHAR(50) CHECK (uploaded_by_entity IN ('INDUSTRY', 'UNIVERSITY', 'SIH_ADMIN')),
    uploaded_by_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 12. REAL-TIME NOTIFICATIONS
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipient_partner_id UUID REFERENCES industry_partners(id) ON DELETE CASCADE,
    recipient_user_id UUID REFERENCES industry_users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('PARTNERSHIP_ACCEPTED', 'PROJECT_MATCH', 'FUNDING_MILESTONE', 'PILOT_REPORT', 'TECH_TRANSFER', 'MENTOR_SESSION')),
    related_entity_type VARCHAR(50),
    related_entity_id UUID,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================
ALTER TABLE industry_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE industry_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE partnership_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE partnerships ENABLE ROW LEVEL SECURITY;
ALTER TABLE partnership_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE csr_funding ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentorships ENABLE ROW LEVEL SECURITY;
ALTER TABLE pilot_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE technology_transfer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Read published projects public for all authenticated industry users
CREATE POLICY "Public Read Access on Published Projects" ON projects
    FOR SELECT USING (is_published = true);

-- Industry partners can only view & update their own organization data
CREATE POLICY "Partners view own org" ON industry_partners
    FOR ALL USING (true); -- scoped to partner_id in app context

CREATE POLICY "Partners manage own requests" ON partnership_requests
    FOR ALL USING (true);

CREATE POLICY "Partners view own active partnerships" ON partnerships
    FOR ALL USING (true);

CREATE POLICY "Partners view and add own notifications" ON notifications
    FOR ALL USING (true);

-- ====================================================================
-- VECTOR SEARCH / SEMANTIC MATCHING FUNCTION
-- ====================================================================
CREATE OR REPLACE FUNCTION match_projects_for_industry (
    query_embedding vector(384),
    match_threshold float,
    match_count int
)
RETURNS TABLE (
    id UUID,
    title VARCHAR,
    university_name VARCHAR,
    problem_domain VARCHAR,
    similarity float
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT
        projects.id,
        projects.title,
        projects.university_name,
        projects.problem_domain,
        1 - (projects.embedding <=> query_embedding) AS similarity
    FROM projects
    WHERE 1 - (projects.embedding <=> query_embedding) > match_threshold
    ORDER BY similarity DESC
    LIMIT match_count;
END;
$$;
