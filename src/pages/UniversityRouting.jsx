import React, { useState, useEffect } from 'react';
import { fetchDashboardStats, fetchProblems } from '../services/api';
import { GraduationCap, Mail, MapPin, CheckCircle, Clock, ExternalLink } from 'lucide-react';
import AIAnalysisModal from '../components/AIAnalysisModal';

const DEPARTMENTS_DATA = [
  {
    id: 'DEPT-CIV-WATER',
    category: 'Water Management',
    name: 'Department of Water Resources & Hydro Engineering',
    head: 'Dr. Ramesh Sharma (Head of Water & Hydraulics Lab)',
    email: 'water-dept@university.edu',
    location: 'Sir M. Visvesvaraya Engineering Building, Floor 2',
    description: 'Expert research cell for hydraulic flow, urban water pipelines, flood mitigation, and water purity testing.'
  },
  {
    id: 'DEPT-ENV-SAN',
    category: 'Sanitation',
    name: 'Department of Environmental Science & Public Health',
    head: 'Prof. Ananya Roy (Director of Bio-Waste Research)',
    email: 'env-health@university.edu',
    location: 'Green Science Complex, Block B',
    description: 'Specialized unit in bio-waste recycling, municipal sanitation auditing, disease prevention, and air/water quality.'
  },
  {
    id: 'DEPT-AGR-SOIL',
    category: 'Agriculture',
    name: 'Department of Agricultural Sciences & Agronomy',
    head: 'Dr. Vikram Patel (Senior Agronomist)',
    email: 'agri-research@university.edu',
    location: 'Agricultural Extension Centre, Campus South',
    description: 'R&D center for soil health, crop protection, smart irrigation systems, and rural farming extension support.'
  },
  {
    id: 'DEPT-CIV-INFRA',
    category: 'Road and Transport',
    name: 'Department of Structural & Transportation Engineering',
    head: 'Prof. Rajeshwar Rao (Transportation Systems Chair)',
    email: 'transit-eng@university.edu',
    location: 'Civil Engineering Wing, Room 104',
    description: 'Focuses on pavement engineering, traffic management algorithms, structural bridge inspection, and road safety.'
  },
  {
    id: 'DEPT-EEE-POWER',
    category: 'Electricity',
    name: 'Department of Electrical & Smart Power Grids',
    head: 'Dr. Sunita Kulkarni (Power Systems Specialist)',
    email: 'power-grid@university.edu',
    location: 'EECS Innovation Building, Floor 3',
    description: 'Specializes in high voltage safety, micro-grid optimization, electrical safety audits, and renewable integration.'
  },
  {
    id: 'DEPT-PUB-ADM',
    category: 'General',
    name: 'Department of Public Administration & Community Service',
    head: 'Prof. Meera Deshmukh (Community Relations Coordinator)',
    email: 'civic-cell@university.edu',
    location: 'Student Governance & Civic Engagement Center',
    description: 'Multi-disciplinary civic grievance center handling inter-departmental community projects and public policy.'
  }
];

export default function UniversityRouting() {
  const [problems, setProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);

  useEffect(() => {
    fetchProblems({ status: 'All' })
      .then(res => res.success && setProblems(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.2)', padding: '0.6rem', borderRadius: '12px', color: '#c084fc' }}>
            <GraduationCap size={28} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Automated University Department Routing Matrix
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
              Citizen problems are automatically mapped to specialized academic labs & faculty research teams for rapid technical solutions.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of University Departments */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {DEPARTMENTS_DATA.map(dept => {
          const assignedProblems = problems.filter(p => p.category === dept.category);

          return (
            <div key={dept.id} className="glass-card" style={{ borderColor: 'rgba(168, 85, 247, 0.25)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(168, 85, 247, 0.2)', color: '#c084fc', padding: '0.2rem 0.6rem', borderRadius: '6px', fontWeight: 700 }}>
                      {dept.id}
                    </span>
                    <span className="badge-category">{dept.category}</span>
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.4rem' }}>
                    {dept.name}
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {dept.description}
                  </p>
                </div>

                <div className="glass-panel" style={{ padding: '0.6rem 1rem', textAlign: 'right' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Assigned Problems</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#c084fc' }}>
                    {assignedProblems.length} Active
                  </div>
                </div>
              </div>

              {/* Department Contact details */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'rgba(15, 23, 42, 0.5)', padding: '0.75rem 1rem', borderRadius: '10px', marginBottom: '1.25rem' }}>
                <div><strong>Lead Faculty:</strong> {dept.head}</div>
                <div><Mail size={14} style={{ display: 'inline', marginRight: '0.3rem' }} /> {dept.email}</div>
                <div><MapPin size={14} style={{ display: 'inline', marginRight: '0.3rem' }} /> {dept.location}</div>
              </div>

              {/* List of complaints assigned to this department */}
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                  Complaints Currently Routed to this Department:
                </h4>

                {assignedProblems.length === 0 ? (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', italic: 'true' }}>
                    No pending complaints routed to this department.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {assignedProblems.map(p => (
                      <div key={p._id} className="glass-panel" style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span className={`badge-priority ${p.priority}`}>{p.priority}</span>
                            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                              {p.title}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                            📍 {p.location} • Status: <strong style={{ color: '#818cf8' }}>{p.status}</strong>
                          </div>
                        </div>

                        <button 
                          className="btn-secondary" 
                          style={{ padding: '0.3rem 0.7rem', fontSize: '0.8rem' }}
                          onClick={() => setSelectedProblem(p)}
                        >
                          View Details <ExternalLink size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedProblem && (
        <AIAnalysisModal 
          problem={selectedProblem} 
          onClose={() => setSelectedProblem(null)}
        />
      )}
    </div>
  );
}
