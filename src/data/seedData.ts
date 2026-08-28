import { 
  IndustryPartner, 
  IndustryUser, 
  Project, 
  PartnershipRequest, 
  Partnership, 
  CSRFundingRecord, 
  MentorshipOpportunity, 
  PilotProject, 
  TechTransferItem, 
  DocumentItem, 
  NotificationItem 
} from '@/types';

// ==========================================
// 1. INDUSTRY PARTNERS (5 Realistic Entities)
// ==========================================
export const SEED_INDUSTRY_PARTNERS: IndustryPartner[] = [
  {
    id: 'partner-tata-sustainability',
    organizationName: 'Tata Sustainability & CleanTech Labs',
    organizationType: 'Corporate CSR',
    cinRegistration: 'L28920MH1945PLC004520',
    industryDomain: 'CleanTech & Sustainable Agriculture',
    description: 'Corporate innovation division supporting rural water conservation, renewable energy, and precision agriculture technology startups and university research.',
    website: 'https://sustainability.tata.com',
    headquartersCity: 'Mumbai',
    headquartersState: 'Maharashtra',
    areasOfExpertise: ['IoT & Smart Sensors', 'Water Resource Management', 'Solar PV Systems', 'Embedded Systems', 'Precision Agriculture', 'Supply Chain Logistics'],
    csrFocusAreas: ['Agriculture & Rural Development', 'Water Conservation', 'Clean Energy', 'Skill Development'],
    preferredProjectDomains: ['Agriculture / Water Management', 'Clean Energy & Environment', 'Smart IoT'],
    availableResources: ['Mentorship', 'CSR Funding', 'Equipment / Resources', 'Pilot Testing', 'Technology Transfer'],
    mentorshipCapacity: 8,
    annualCsrBudgetInr: 25000000, // 2.5 Crore
    allocatedCsrBudgetInr: 14200000, // 1.42 Crore
    verificationStatus: 'VERIFIED'
  },
  {
    id: 'partner-infosys-foundation',
    organizationName: 'Infosys Foundation for Science & AI',
    organizationType: 'Enterprise',
    cinRegistration: 'L85110KA1981PLC013115',
    industryDomain: 'Artificial Intelligence & Healthcare Tech',
    description: 'Empowering academic research in applied machine learning, computer vision for diagnostics, and digital healthcare delivery across underserved regions.',
    website: 'https://infosys.org/foundation',
    headquartersCity: 'Bengaluru',
    headquartersState: 'Karnataka',
    areasOfExpertise: ['Artificial Intelligence', 'Computer Vision', 'Cloud Computing', 'Data Analytics', 'HealthTech Systems', 'Product Design'],
    csrFocusAreas: ['Healthcare Access', 'Digital Education', 'Rural Tech Enablement'],
    preferredProjectDomains: ['Healthcare / Biomedical', 'Artificial Intelligence', 'Smart Cities'],
    availableResources: ['Mentorship', 'CSR Funding', 'Cloud Credits', 'Pilot Testing'],
    mentorshipCapacity: 12,
    annualCsrBudgetInr: 40000000,
    allocatedCsrBudgetInr: 21000000,
    verificationStatus: 'VERIFIED'
  },
  {
    id: 'partner-bharat-biotech',
    organizationName: 'Bharat BioInnovations & Diagnostics',
    organizationType: 'Research Lab',
    cinRegistration: 'U24239TG1996PLC024156',
    industryDomain: 'Biotechnology & Medical Devices',
    description: 'Accelerating affordable biomedical diagnostics, point-of-care medical hardware, and vaccine cold-chain innovations from university labs.',
    website: 'https://bharatbioinnovations.in',
    headquartersCity: 'Hyderabad',
    headquartersState: 'Telangana',
    areasOfExpertise: ['Biomedical Engineering', 'Regulatory Compliance (CDSCO/FDA)', 'Clinical Trials', 'Point-of-Care Diagnostics', 'Product Design'],
    csrFocusAreas: ['Public Health Diagnostics', 'Affordable Prosthetics', 'Medical Device Incubation'],
    preferredProjectDomains: ['Healthcare / Biomedical', 'Biotechnology'],
    availableResources: ['Mentorship', 'Equipment / Resources', 'Pilot Testing', 'Technology Transfer', 'CSR Funding'],
    mentorshipCapacity: 6,
    annualCsrBudgetInr: 18000000,
    allocatedCsrBudgetInr: 9500000,
    verificationStatus: 'VERIFIED'
  },
  {
    id: 'partner-mahindra-mobility',
    organizationName: 'Mahindra Mobility & EV Innovation Hub',
    organizationType: 'Enterprise',
    cinRegistration: 'L65990MH1945PLC004558',
    industryDomain: 'Automotive & EV Mobility',
    description: 'Partnering with universities to accelerate battery thermal management, intelligent traffic telematics, and light electric vehicle prototypes.',
    website: 'https://mahindrainnovation.com',
    headquartersCity: 'Pune',
    headquartersState: 'Maharashtra',
    areasOfExpertise: ['Battery Technology', 'Embedded Systems', 'Thermal Engineering', 'Automotive IoT', 'Manufacturing', 'Supply Chain'],
    csrFocusAreas: ['Green Transportation', 'Road Safety', 'Vocational Tech Training'],
    preferredProjectDomains: ['Electric Mobility / EV', 'Smart Transportation', 'Robotics'],
    availableResources: ['Mentorship', 'Equipment / Resources', 'Pilot Testing', 'Technology Transfer'],
    mentorshipCapacity: 10,
    annualCsrBudgetInr: 30000000,
    allocatedCsrBudgetInr: 16500000,
    verificationStatus: 'VERIFIED'
  },
  {
    id: 'partner-reliance-green',
    organizationName: 'Reliance Green Energy & Circular Tech',
    organizationType: 'Enterprise',
    cinRegistration: 'L17110MH1973PLC019786',
    industryDomain: 'Renewable Energy & Circular Economy',
    description: 'Fostering scalable academic breakthroughs in bio-plastics, agro-waste recycling, and smart microgrid infrastructure.',
    website: 'https://reliancegreentech.in',
    headquartersCity: 'Ahmedabad',
    headquartersState: 'Gujarat',
    areasOfExpertise: ['Materials Science', 'Circular Economy', 'Renewable Energy', 'Manufacturing Scaleup', 'Chemical Engineering'],
    csrFocusAreas: ['Waste to Wealth', 'Circular Materials', 'Rural Electrification'],
    preferredProjectDomains: ['Clean Energy & Environment', 'Materials Science', 'Waste Management'],
    availableResources: ['CSR Funding', 'Equipment / Resources', 'Pilot Testing', 'Technology Transfer'],
    mentorshipCapacity: 5,
    annualCsrBudgetInr: 35000000,
    allocatedCsrBudgetInr: 18000000,
    verificationStatus: 'VERIFIED'
  }
];

// ==========================================
// 2. CURRENT ACTIVE INDUSTRY USER
// ==========================================
export const CURRENT_INDUSTRY_USER: IndustryUser = {
  id: 'user-rajesh-tata',
  partnerId: 'partner-tata-sustainability',
  fullName: 'Dr. Rajesh Deshmukh',
  email: 'rajesh.deshmukh@tatasustainability.com',
  phone: '+91 98201 45678',
  designation: 'Head of CSR Innovation & Partnerships',
  department: 'Strategic Corporate Social Responsibility',
  role: 'INDUSTRY_ADMIN',
  expertiseTags: ['IoT & Smart Sensors', 'Water Resource Management', 'Clean Energy', 'Agritech Scaleup'],
};

// ==========================================
// 3. UNIVERSITY PROJECTS (10+ Realistic Projects)
// ==========================================
export const SEED_PROJECTS: Project[] = [
  {
    id: 'proj-smart-irrigation',
    title: 'Smart Irrigation and Water Monitoring',
    universityName: 'ABC University / IIT Bombay Collaborative',
    universityState: 'Maharashtra',
    department: 'Department of Electrical & Agricultural Engineering',
    problemDomain: 'Agriculture / Water Management',
    problemStatement: 'Over 65% of agricultural freshwater in India is lost due to flood irrigation and non-predictive watering cycles. Smallholder farmers lack cost-effective soil moisture telemetry and automated drip controls.',
    proposedSolution: 'Solar-powered IoT mesh sensor nodes that monitor soil moisture, soil temperature, and NPK levels, feeding a local edge-ML microcontroller that regulates drip irrigation valves and sends SMS/app advisories in Marathi/Hindi.',
    stage: 'Prototype',
    trlLevel: 5,
    technologiesUsed: ['IoT', 'Sensors', 'Machine Learning', 'Edge Computing', 'Solar Micro-Power', 'LoRaWAN'],
    requiredSupportTypes: ['Mentorship', 'CSR Funding', 'Pilot Testing'],
    fundingRequiredInr: 500000,
    fundingSecuredInr: 0,
    leadFacultyName: 'Dr. Anjali Patil',
    leadFacultyEmail: 'anjali.patil@iitb.ac.in',
    leadStudentName: 'Rohan Kulkarni',
    leadStudentEmail: 'rohan.kulkarni@student.iitb.ac.in',
    location: 'Mumbai / Nashik, Maharashtra',
    teamMembers: [
      { name: 'Dr. Anjali Patil', role: 'Principal Investigator', type: 'Faculty', skills: ['Agritech', 'Sensor Networks'] },
      { name: 'Rohan Kulkarni', role: 'Lead Firmware Developer', type: 'Student', skills: ['Embedded C', 'LoRaWAN', 'PCB Design'] },
      { name: 'Priya Sharma', role: 'ML Engineer', type: 'Student', skills: ['Python', 'TensorFlow Lite', 'Time Series'] },
      { name: 'Karthik Rao', role: 'Hardware & Solar Integrator', type: 'Student', skills: ['CAD', 'Solar Circuitry', 'Fabrication'] }
    ],
    commercializationReady: false,
    patentStatus: 'PROVISIONAL_FILED',
    createdAt: '2026-06-15T10:00:00Z',
    matchPercentage: 94
  },
  {
    id: 'proj-crop-disease-ai',
    title: 'AI-Based Crop Disease Detection & Autonomous Spraying',
    universityName: 'Tamil Nadu Agricultural University (TNAU) & Anna University',
    universityState: 'Tamil Nadu',
    department: 'School of Computer Science & Agronomy',
    problemDomain: 'Agriculture / AI Diagnostics',
    problemStatement: 'Pest and fungal infestations destroy 20-30% of paddy and cotton crops before manual scouting detects them. Blanket pesticide spraying causes ecological runoff and health hazards.',
    proposedSolution: 'Lightweight computer vision model deployable on low-cost edge cameras and handheld drones to detect 48 crop diseases in real-time with 96.4% precision and guide targeted micro-dosing.',
    stage: 'Testing',
    trlLevel: 6,
    technologiesUsed: ['Artificial Intelligence', 'Computer Vision', 'Edge AI', 'Mobile Telematics', 'Drone Integration'],
    requiredSupportTypes: ['Technology Transfer', 'Commercialization', 'Pilot Testing', 'CSR Funding'],
    fundingRequiredInr: 850000,
    fundingSecuredInr: 300000,
    leadFacultyName: 'Prof. R. Soundararajan',
    leadFacultyEmail: 'r.soundar@annauniv.edu',
    leadStudentName: 'Vigneshwaran M.',
    leadStudentEmail: 'vignesh.m@student.annauniv.edu',
    location: 'Coimbatore, Tamil Nadu',
    teamMembers: [
      { name: 'Prof. R. Soundararajan', role: 'Faculty Mentor', type: 'Faculty', skills: ['Computer Vision', 'Deep Learning'] },
      { name: 'Vigneshwaran M.', role: 'Team Lead', type: 'Student', skills: ['YOLOv8', 'PyTorch', 'Edge Devices'] },
      { name: 'Lavanya S.', role: 'Agronomy Specialist', type: 'Student', skills: ['Plant Pathology', 'Field Data Collection'] }
    ],
    commercializationReady: true,
    patentStatus: 'PATENT_PUBLISHED',
    createdAt: '2026-05-10T09:30:00Z',
    matchPercentage: 91
  },
  {
    id: 'proj-lowcost-prosthetics',
    title: 'Affordable Multi-Grip Bionic Prosthetic Arm',
    universityName: 'College of Engineering Pune (COEP Tech)',
    universityState: 'Maharashtra',
    department: 'Department of Biomedical & Mechanical Engineering',
    problemDomain: 'Healthcare / Biomedical',
    problemStatement: 'Imported myoelectric prosthetic limbs cost ₹4 to 12 Lakhs, making upper-limb rehabilitation unaffordable for over 92% of amputees in rural and semi-urban India.',
    proposedSolution: '3D-printed modular myoelectric arm with surface EMG signal processing, customizable grip patterns, and haptic vibration feedback priced under ₹25,000.',
    stage: 'Prototype',
    trlLevel: 5,
    technologiesUsed: ['Biomedical Sensors', 'EMG Signal Processing', '3D Printing', 'Embedded Systems', 'Robotics'],
    requiredSupportTypes: ['Mentorship', 'CSR Funding', 'Equipment / Resources', 'Pilot Testing'],
    fundingRequiredInr: 600000,
    fundingSecuredInr: 150000,
    leadFacultyName: 'Dr. S. N. Joshi',
    leadFacultyEmail: 'snj.mech@coep.ac.in',
    leadStudentName: 'Tanvi Bhosale',
    leadStudentEmail: 'bhosale.tanvi@coep.ac.in',
    location: 'Pune, Maharashtra',
    teamMembers: [
      { name: 'Dr. S. N. Joshi', role: 'Faculty Lead', type: 'Faculty', skills: ['Biomechanics', 'Rehabilitation Tech'] },
      { name: 'Tanvi Bhosale', role: 'EMG Signal Analyst', type: 'Student', skills: ['DSP', 'Biopotential Amplifiers'] },
      { name: 'Aditya Shinde', role: 'Mechanical Designer', type: 'Student', skills: ['SolidWorks', 'Additive Mfg'] }
    ],
    commercializationReady: false,
    patentStatus: 'PROVISIONAL_FILED',
    createdAt: '2026-06-20T14:15:00Z',
    matchPercentage: 86
  },
  {
    id: 'proj-solar-microgrid',
    title: 'Solar-Powered Rural Water Pump & Decentralized Microgrid',
    universityName: 'NIT Trichy',
    universityState: 'Tamil Nadu',
    department: 'Department of Electrical & Electronics Engineering',
    problemDomain: 'Clean Energy & Environment',
    problemStatement: 'Off-grid agricultural pump sets experience frequent inverter failures and lack power sharing when pumping is not required during daylight hours.',
    proposedSolution: 'Modular BLDC solar pump driver with dynamic dual-mode power redirection to rural mini-grids, supporting remote cloud diagnostics and smart metering.',
    stage: 'Testing',
    trlLevel: 6,
    technologiesUsed: ['Power Electronics', 'BLDC Motor Drives', 'IoT', 'Solar Inverters', 'Cloud Telemetry'],
    requiredSupportTypes: ['CSR Funding', 'Pilot Testing', 'Equipment / Resources'],
    fundingRequiredInr: 1000000,
    fundingSecuredInr: 700000,
    leadFacultyName: 'Dr. M. Venkatakrishna',
    leadFacultyEmail: 'mvk@nitt.edu',
    leadStudentName: 'Siddharth Nair',
    leadStudentEmail: 'sid.nair@nitt.edu',
    location: 'Tiruchirappalli, Tamil Nadu',
    teamMembers: [
      { name: 'Dr. M. Venkatakrishna', role: 'Principal Investigator', type: 'Faculty', skills: ['Power Electronics', 'Renewable Energy'] },
      { name: 'Siddharth Nair', role: 'Hardware Lead', type: 'Student', skills: ['Motor Drives', 'PCB Layout', 'IoT'] }
    ],
    commercializationReady: true,
    patentStatus: 'PATENT_GRANTED',
    createdAt: '2026-04-18T11:00:00Z',
    matchPercentage: 88
  },
  {
    id: 'proj-traffic-ai',
    title: 'Adaptive AI Traffic Congestion Management System',
    universityName: 'Delhi Technological University (DTU)',
    universityState: 'Delhi',
    department: 'Department of Computer Science & Transportation Engineering',
    problemDomain: 'Smart Cities / Mobility',
    problemStatement: 'Fixed-timer traffic lights cause severe fuel waste and emergency vehicle delays in Tier-1 Indian metropolitan intersections.',
    proposedSolution: 'Real-time multi-camera density estimation system using edge-vision algorithms with dynamic green-light wave synchronization for emergency corridors.',
    stage: 'Testing',
    trlLevel: 6,
    technologiesUsed: ['Computer Vision', 'Deep Learning', 'Edge Computing', 'Traffic Telematics', 'IoT'],
    requiredSupportTypes: ['Mentorship', 'Pilot Testing', 'Commercialization'],
    fundingRequiredInr: 450000,
    fundingSecuredInr: 200000,
    leadFacultyName: 'Prof. Alok Gupta',
    leadFacultyEmail: 'alok.gupta@dtu.ac.in',
    leadStudentName: 'Devansh Verma',
    leadStudentEmail: 'devansh.v@dtu.ac.in',
    location: 'New Delhi, Delhi-NCR',
    teamMembers: [
      { name: 'Prof. Alok Gupta', role: 'Faculty Advisor', type: 'Faculty', skills: ['Smart Mobility', 'Distributed Systems'] },
      { name: 'Devansh Verma', role: 'Algorithm Engineer', type: 'Student', skills: ['OpenCV', 'Reinforcement Learning'] }
    ],
    commercializationReady: false,
    patentStatus: 'NOT_FILED',
    createdAt: '2026-05-28T16:00:00Z',
    matchPercentage: 78
  },
  {
    id: 'proj-blood-analyzer',
    title: 'Affordable Point-of-Care Microfluidic Blood Analyzer',
    universityName: 'IIT Madras Healthcare Tech Innovation Centre',
    universityState: 'Tamil Nadu',
    department: 'Department of Biotechnology & Electrical Engineering',
    problemDomain: 'Healthcare / Biomedical',
    problemStatement: 'Primary Health Centres (PHCs) in remote villages must transport blood samples to district hospitals, taking 48-72 hours for basic CBC reports.',
    proposedSolution: 'Disposable microfluidic disc with miniaturized optical sensor array delivering 14-parameter hematology results in 8 minutes for under ₹50 per test.',
    stage: 'Prototype',
    trlLevel: 5,
    technologiesUsed: ['Microfluidics', 'Optoelectronics', 'Embedded Systems', 'Lab-on-a-Chip', 'Bluetooth LE'],
    requiredSupportTypes: ['Mentorship', 'CSR Funding', 'Pilot Testing', 'Equipment / Resources'],
    fundingRequiredInr: 1200000,
    fundingSecuredInr: 400000,
    leadFacultyName: 'Dr. Mohanasankar Sivaprakasam',
    leadFacultyEmail: 'mohan@htic.iitm.ac.in',
    leadStudentName: 'Akash Sundaram',
    leadStudentEmail: 'akash.s@smail.iitm.ac.in',
    location: 'Chennai, Tamil Nadu',
    teamMembers: [
      { name: 'Dr. Mohanasankar S.', role: 'Chief Mentor', type: 'Faculty', skills: ['Medical Devices', 'Sensors'] },
      { name: 'Akash Sundaram', role: 'Lead Researcher', type: 'Student', skills: ['Microfluidics', 'Bio-instrumentation'] }
    ],
    commercializationReady: false,
    patentStatus: 'PROVISIONAL_FILED',
    createdAt: '2026-06-05T08:20:00Z',
    matchPercentage: 82
  },
  {
    id: 'proj-bioplastic-agrowaste',
    title: '100% Biodegradable Packaging Film from Agricultural Stubble',
    universityName: 'Punjab Agricultural University (PAU) & IIT Ropar',
    universityState: 'Punjab',
    department: 'Department of Chemical Engineering & Agro-Processing',
    problemDomain: 'Materials Science / Waste Management',
    problemStatement: 'Paddy straw burning in Northern India generates catastrophic winter smog, while single-use plastic packaging pollutes waterways.',
    proposedSolution: 'Green chemical extraction process converting cellulose from crop residue into water-resistant, food-grade biodegradable packaging films that degrade in 45 days in soil.',
    stage: 'Testing',
    trlLevel: 6,
    technologiesUsed: ['Green Chemistry', 'Polymer Science', 'Agro-processing', 'Material Testing'],
    requiredSupportTypes: ['Technology Transfer', 'Equipment / Resources', 'Pilot Testing', 'CSR Funding'],
    fundingRequiredInr: 1500000,
    fundingSecuredInr: 500000,
    leadFacultyName: 'Dr. Harpreet Kaur',
    leadFacultyEmail: 'hkaur@pau.edu',
    leadStudentName: 'Simranjit Singh',
    leadStudentEmail: 'simran.singh@iitrpr.ac.in',
    location: 'Ludhiana, Punjab',
    teamMembers: [
      { name: 'Dr. Harpreet Kaur', role: 'Lead Scientist', type: 'Faculty', skills: ['Biopolymers', 'Process Engineering'] },
      { name: 'Simranjit Singh', role: 'Polymer Chemist', type: 'Student', skills: ['Synthesis', 'Extrusion', 'Tensile Testing'] }
    ],
    commercializationReady: true,
    patentStatus: 'PATENT_GRANTED',
    createdAt: '2026-04-12T13:45:00Z',
    matchPercentage: 89
  },
  {
    id: 'proj-railway-track-ai',
    title: 'Autonomous Railway Track Crack & Obstacle Detection Drone',
    universityName: 'BITS Pilani, Hyderabad Campus',
    universityState: 'Telangana',
    department: 'Department of Mechanical & Mechatronics Engineering',
    problemDomain: 'Robotics / Transportation Safety',
    problemStatement: 'Manual foot patrol inspection of railway tracks misses microscopic ultrasonic fissures, leading to derailment risks and slow inspection speeds.',
    proposedSolution: 'Tetherless autonomous rail-crawler drone with eddy-current sensors and multi-spectral cameras inspecting 25 km of track per hour with sub-millimeter flaw detection.',
    stage: 'Prototype',
    trlLevel: 5,
    technologiesUsed: ['Mechatronics', 'Eddy Current Testing', 'Computer Vision', 'Robotics', 'GPS-RTK'],
    requiredSupportTypes: ['Mentorship', 'Equipment / Resources', 'Pilot Testing'],
    fundingRequiredInr: 750000,
    fundingSecuredInr: 250000,
    leadFacultyName: 'Dr. Sanket Deshpande',
    leadFacultyEmail: 'sanket.d@hyderabad.bits-pilani.ac.in',
    leadStudentName: 'Meera Nambiar',
    leadStudentEmail: 'meera.nambiar@pilani.bits-pilani.ac.in',
    location: 'Hyderabad, Telangana',
    teamMembers: [
      { name: 'Dr. Sanket Deshpande', role: 'Faculty Advisor', type: 'Faculty', skills: ['Robotics', 'NDT Testing'] },
      { name: 'Meera Nambiar', role: 'Mechatronics Lead', type: 'Student', skills: ['Autonomous Navigation', 'CAD'] }
    ],
    commercializationReady: false,
    patentStatus: 'PROVISIONAL_FILED',
    createdAt: '2026-06-18T15:30:00Z',
    matchPercentage: 74
  },
  {
    id: 'proj-forest-fire-drone',
    title: 'Early Forest Fire Detection & Autonomous Extinguishing Swarm',
    universityName: 'PES University Bengaluru',
    universityState: 'Karnataka',
    department: 'Department of Electronics & Aerospace Engineering',
    problemDomain: 'Disaster Management / Aerospace',
    problemStatement: 'Wildfires in national parks go unnoticed until they engulf hundreds of hectares, rendering ground fire-fighting ineffective and hazardous.',
    proposedSolution: 'Swarm drone network equipped with long-wave infrared sensors and thermal hotspot mapping that detects early smoldering fires and drops targeted fire-retardant pods.',
    stage: 'Prototype',
    trlLevel: 4,
    technologiesUsed: ['Thermal Imaging', 'Drone Swarm AI', 'LoRa Mesh', 'Aerospace Dynamics'],
    requiredSupportTypes: ['Mentorship', 'CSR Funding', 'Equipment / Resources'],
    fundingRequiredInr: 900000,
    fundingSecuredInr: 200000,
    leadFacultyName: 'Dr. V. K. Ramanathan',
    leadFacultyEmail: 'vk.raman@pes.edu',
    leadStudentName: 'Arjun Krishnan',
    leadStudentEmail: 'arjun.k@pesu.pes.edu',
    location: 'Bengaluru, Karnataka',
    teamMembers: [
      { name: 'Dr. V. K. Ramanathan', role: 'Aerospace Mentor', type: 'Faculty', skills: ['UAV Avionics', 'Sensor Fusion'] },
      { name: 'Arjun Krishnan', role: 'Swarm Algorithm Developer', type: 'Student', skills: ['ROS2', 'Thermal Image Processing'] }
    ],
    commercializationReady: false,
    patentStatus: 'NOT_FILED',
    createdAt: '2026-05-19T10:10:00Z',
    matchPercentage: 71
  },
  {
    id: 'proj-ev-battery-thermal',
    title: 'Phase Change Material (PCM) Thermal Management for 2-Wheeler EVs',
    universityName: 'National Institute of Technology Karnataka (NITK Surathkal)',
    universityState: 'Karnataka',
    department: 'Department of Mechanical & Chemical Engineering',
    problemDomain: 'Electric Mobility / EV',
    problemStatement: 'Tropical peak summer temperatures above 45°C in India cause severe lithium-ion battery degradation and thermal runaway in 2-wheeler delivery fleets.',
    proposedSolution: 'Bio-wax composite PCM jacket with micro-channel cooling keeping battery cell pack temperature under 38°C during 15-minute ultra-fast charging cycles.',
    stage: 'Testing',
    trlLevel: 6,
    technologiesUsed: ['Thermal Management', 'Phase Change Materials', 'Battery Management Systems (BMS)', 'Material Testing'],
    requiredSupportTypes: ['Technology Transfer', 'Pilot Testing', 'Manufacturing Support'],
    fundingRequiredInr: 800000,
    fundingSecuredInr: 350000,
    leadFacultyName: 'Dr. B. Ashok Kumar',
    leadFacultyEmail: 'ashok.kumar@nitk.edu.in',
    leadStudentName: 'Neha Hegde',
    leadStudentEmail: 'neha.hegde@nitk.edu.in',
    location: 'Mangalore, Karnataka',
    teamMembers: [
      { name: 'Dr. B. Ashok Kumar', role: 'Thermal Specialist', type: 'Faculty', skills: ['Battery Thermal Systems', 'CFD'] },
      { name: 'Neha Hegde', role: 'Lead Materials Researcher', type: 'Student', skills: ['PCM Formulation', 'Calorimetry'] }
    ],
    commercializationReady: true,
    patentStatus: 'PATENT_PUBLISHED',
    createdAt: '2026-03-25T11:40:00Z',
    matchPercentage: 85
  }
];

// ==========================================
// 4. PARTNERSHIP REQUESTS (8+ Realistic Records)
// ==========================================
export const SEED_PARTNERSHIP_REQUESTS: PartnershipRequest[] = [
  {
    id: 'req-001',
    projectId: 'proj-smart-irrigation',
    partnerId: 'partner-tata-sustainability',
    partnershipTypes: ['Mentorship', 'CSR Funding', 'Pilot Testing'],
    supportSummary: 'Tata Sustainability Labs offers ₹5,00,000 CSR funding tranche, dedicated IoT mentorship by Principal Engineer Arvind K., and field validation on our 50-acre agri-tech testbed in Nashik.',
    fundingCommittedInr: 500000,
    technicalExpertiseOffered: ['IoT & Smart Sensors', 'Water Resource Management', 'Field Deployment'],
    mentorshipAvailabilityHoursMonth: 12,
    equipmentResourcesOffered: '50-acre testbed access, solar calibration rig, LoRaWAN base station',
    pilotFacilityDetails: 'Tata Agri Research Centre, Nashik Facility (Block C)',
    expectedInvolvementScope: 'Bi-weekly sprint reviews, joint field trials, data sharing',
    coverMessage: 'We are impressed by the team’s pragmatic approach to low-cost soil moisture telemetry. Our CSR team is keen to co-sponsor the pilot and mentor the students through commercial scaleup.',
    status: 'Pending',
    submittedAt: '2026-08-25T14:30:00Z'
  },
  {
    id: 'req-002',
    projectId: 'proj-solar-microgrid',
    partnerId: 'partner-tata-sustainability',
    partnershipTypes: ['CSR Funding', 'Pilot Testing'],
    supportSummary: 'Support for decentralized solar pump grid installation in Palghar rural cluster.',
    fundingCommittedInr: 700000,
    technicalExpertiseOffered: ['Power Electronics', 'Solar Inverters'],
    mentorshipAvailabilityHoursMonth: 8,
    equipmentResourcesOffered: 'Grid simulation analyzers, high-power test load banks',
    pilotFacilityDetails: 'Palghar Gram Panchayat Model Farm',
    expectedInvolvementScope: 'Equipment installation, safety audit, telemetry monitoring',
    coverMessage: 'Our CSR rural electrification wing has accepted your proposal.',
    status: 'Accepted',
    submittedAt: '2026-07-10T11:15:00Z'
  },
  {
    id: 'req-003',
    projectId: 'proj-crop-disease-ai',
    partnerId: 'partner-infosys-foundation',
    partnershipTypes: ['Mentorship', 'CSR Funding'],
    supportSummary: 'Cloud AI compute sponsorship of $10,000 and 15 hours/month AI mentorship.',
    fundingCommittedInr: 300000,
    technicalExpertiseOffered: ['Computer Vision', 'Cloud Deployment'],
    mentorshipAvailabilityHoursMonth: 15,
    equipmentResourcesOffered: 'GPU cluster credits, edge TPU hardware dev kits',
    pilotFacilityDetails: 'Infosys Agri Tech Sandbox, Mangaluru',
    expectedInvolvementScope: 'Model quantization, dataset curation, mobile app UI review',
    coverMessage: 'Excited to support Tamil Nadu Agricultural University in scaling this AI vision pipeline.',
    status: 'Accepted',
    submittedAt: '2026-06-12T09:00:00Z'
  },
  {
    id: 'req-004',
    projectId: 'proj-lowcost-prosthetics',
    partnerId: 'partner-bharat-biotech',
    partnershipTypes: ['Mentorship', 'Equipment / Resources', 'Pilot Testing'],
    supportSummary: 'Biomedical regulatory guidance and access to 3D biocompatible resin printing lab.',
    fundingCommittedInr: 150000,
    technicalExpertiseOffered: ['Regulatory Compliance (CDSCO/FDA)', 'Biomedical Engineering'],
    mentorshipAvailabilityHoursMonth: 10,
    equipmentResourcesOffered: 'Medical-grade SLA 3D Printers, EMG signal test benches',
    pilotFacilityDetails: 'Bharat Bio Rehab Centre, Hyderabad',
    expectedInvolvementScope: 'Safety testing, patient fitment trials with certified prosthetists',
    coverMessage: 'We are eager to help COEP bring this low-cost myoelectric prosthetic to clinical trial readiness.',
    status: 'Under Review',
    submittedAt: '2026-08-18T16:20:00Z'
  },
  {
    id: 'req-005',
    projectId: 'proj-bioplastic-agrowaste',
    partnerId: 'partner-reliance-green',
    partnershipTypes: ['CSR Funding', 'Equipment / Resources', 'Pilot Testing', 'Technology Transfer'],
    supportSummary: 'Joint pilot scale-up with ₹5,00,000 funding and industrial film extrusion line testing.',
    fundingCommittedInr: 500000,
    technicalExpertiseOffered: ['Materials Science', 'Polymer Extrusion', 'Manufacturing Scaleup'],
    mentorshipAvailabilityHoursMonth: 16,
    equipmentResourcesOffered: 'Pilot twin-screw extruder access, ASTM biodegradation lab',
    pilotFacilityDetails: 'Reliance Circular Polymer Pilot Plant, Dahej, Gujarat',
    expectedInvolvementScope: 'Process parameter optimization, commercial barrier film testing',
    coverMessage: 'Stubble-to-packaging fits our net-zero circular materials mandate. Let us discuss licensing terms.',
    status: 'Under Review',
    submittedAt: '2026-08-01T10:45:00Z'
  },
  {
    id: 'req-006',
    projectId: 'proj-ev-battery-thermal',
    partnerId: 'partner-mahindra-mobility',
    partnershipTypes: ['Pilot Testing', 'Technology Transfer'],
    supportSummary: 'EV battery pack integration on Mahindra 2-wheeler chassis and thermal wind tunnel trials.',
    fundingCommittedInr: 350000,
    technicalExpertiseOffered: ['Battery Technology', 'Thermal Engineering'],
    mentorshipAvailabilityHoursMonth: 10,
    equipmentResourcesOffered: 'Climatic thermal chamber, battery cyclers',
    pilotFacilityDetails: 'Mahindra R&D Centre, Chakan, Pune',
    expectedInvolvementScope: 'Vehicle integration, 45°C stress testing, telemetry logging',
    coverMessage: 'We want to validate your PCM thermal jacket on our test fleet.',
    status: 'Accepted',
    submittedAt: '2026-06-25T12:00:00Z'
  },
  {
    id: 'req-007',
    projectId: 'proj-blood-analyzer',
    partnerId: 'partner-bharat-biotech',
    partnershipTypes: ['Mentorship', 'CSR Funding', 'Pilot Testing'],
    supportSummary: 'Diagnostics kit development support and validation against standard clinical hematology analyzers.',
    fundingCommittedInr: 400000,
    technicalExpertiseOffered: ['Clinical Trials', 'Point-of-Care Diagnostics'],
    mentorshipAvailabilityHoursMonth: 12,
    equipmentResourcesOffered: 'Optical microfluidic testing rigs, reagents supply',
    pilotFacilityDetails: 'Community Health Clinics Network, Telangana',
    expectedInvolvementScope: 'Clinical protocol design, ethical clearance advisory',
    status: 'Pending',
    submittedAt: '2026-08-20T17:00:00Z',
    coverMessage: 'We would like to support IIT Madras in testing this in 10 rural Primary Health Centres.'
  },
  {
    id: 'req-008',
    projectId: 'proj-traffic-ai',
    partnerId: 'partner-mahindra-mobility',
    partnershipTypes: ['Pilot Testing'],
    supportSummary: 'Integration with connected vehicle telematics.',
    fundingCommittedInr: 200000,
    technicalExpertiseOffered: ['Automotive IoT', 'Traffic Telematics'],
    mentorshipAvailabilityHoursMonth: 6,
    equipmentResourcesOffered: 'V2X on-board communication modules',
    pilotFacilityDetails: 'Delhi Ring Road Corridor Test Section',
    expectedInvolvementScope: 'Camera deployment, latency benchmarking',
    status: 'Rejected',
    universityFeedback: 'Scope mismatch with ongoing municipal traffic tender.',
    submittedAt: '2026-07-02T11:00:00Z',
    coverMessage: 'Interested in running trials in urban intersections.'
  }
];

// ==========================================
// 5. ACTIVE PARTNERSHIPS (5+ Records)
// ==========================================
export const SEED_PARTNERSHIPS: Partnership[] = [
  {
    id: 'part-001',
    requestId: 'req-002',
    projectId: 'proj-solar-microgrid',
    partnerId: 'partner-tata-sustainability',
    project: SEED_PROJECTS[3],
    partner: SEED_INDUSTRY_PARTNERS[0],
    status: 'Active',
    partnershipTypes: ['CSR Funding', 'Pilot Testing', 'Mentorship'],
    totalFundingCommittedInr: 700000,
    totalFundingReleasedInr: 450000,
    totalFundingUtilizedInr: 450000,
    startDate: '2026-07-15',
    expectedEndDate: '2027-01-30',
    mouSignedDate: '2026-07-20',
    leadMentorName: 'Er. Arvind Kulkarni',
    leadMentorDesignation: 'Principal Energy Systems Architect',
    leadMentorExpertise: 'Solar Microgrids & Power Inverters',
    currentMilestone: 'Field Pilot Deployment in Palghar',
    currentLifecyclePhase: 'Pilot Field Trials',
    pilotStatus: 'Active',
    milestones: [
      {
        id: 'ms-001',
        partnershipId: 'part-001',
        milestoneNumber: 1,
        title: 'Prototype Driver Circuit Review & Lab Validation',
        description: 'Design verification of the BLDC solar motor drive and harmonic distortion testing under varying solar irradiance.',
        targetDate: '2026-08-05',
        completedDate: '2026-08-02',
        fundingTrancheInr: 250000,
        deliverables: ['Lab Test Report', 'Thermal Performance Curves', 'PCB Gerber V2.1'],
        status: 'Completed',
        verifiedByIndustry: true
      },
      {
        id: 'ms-002',
        partnershipId: 'part-001',
        milestoneNumber: 2,
        title: 'Palghar Village Testbed Installation',
        description: 'Physical installation of 5 HP solar pump set and microgrid synchronization switch at Model Farm.',
        targetDate: '2026-09-15',
        fundingTrancheInr: 200000,
        deliverables: ['Site Commissioning Certificate', 'Grid Safety Audit', 'Live Cloud Telemetry Feed'],
        status: 'In Progress',
        verifiedByIndustry: false
      },
      {
        id: 'ms-003',
        partnershipId: 'part-001',
        milestoneNumber: 3,
        title: '3-Month Continuous Seasonal Operation & Telemetry Report',
        description: 'Evaluation of seasonal water pumping uptime, power sharing efficiency, and remote fault detection.',
        targetDate: '2026-12-15',
        fundingTrancheInr: 250000,
        deliverables: ['Final Comprehensive Pilot Report', 'Farmer Usability Survey', 'Tech Transfer Dossier'],
        status: 'Upcoming',
        verifiedByIndustry: false
      }
    ]
  },
  {
    id: 'part-002',
    requestId: 'req-003',
    projectId: 'proj-crop-disease-ai',
    partnerId: 'partner-infosys-foundation',
    project: SEED_PROJECTS[1],
    partner: SEED_INDUSTRY_PARTNERS[1],
    status: 'Active',
    partnershipTypes: ['Mentorship', 'CSR Funding', 'Technology Transfer'],
    totalFundingCommittedInr: 300000,
    totalFundingReleasedInr: 200000,
    totalFundingUtilizedInr: 180000,
    startDate: '2026-06-20',
    expectedEndDate: '2026-12-31',
    mouSignedDate: '2026-06-25',
    leadMentorName: 'Dr. Sudha Ramakrishnan',
    leadMentorDesignation: 'Chief AI Research Scientist',
    leadMentorExpertise: 'Computer Vision & Edge Model Quantization',
    currentMilestone: 'Field Validation in Coimbatore Paddy Farms',
    currentLifecyclePhase: 'Technology Transfer Due Diligence',
    pilotStatus: 'Active',
    milestones: [
      {
        id: 'ms-004',
        partnershipId: 'part-002',
        milestoneNumber: 1,
        title: 'Edge AI Model Optimization & 8-bit Quantization',
        description: 'Compressing YOLOv8 model for Raspberry Pi 4 and smartphone NPU execution without losing mAP.',
        targetDate: '2026-07-20',
        completedDate: '2026-07-18',
        fundingTrancheInr: 150000,
        deliverables: ['Optimized Model Binary (TFLite/ONNX)', 'Benchmark Benchmark Sheet (>30 FPS)'],
        status: 'Completed',
        verifiedByIndustry: true
      },
      {
        id: 'ms-005',
        partnershipId: 'part-002',
        milestoneNumber: 2,
        title: 'Mobile App & Agronomist Dashboard Beta Deployment',
        description: 'Deploying multi-lingual mobile app to 100 pilot farmers in Coimbatore.',
        targetDate: '2026-09-30',
        fundingTrancheInr: 100000,
        deliverables: ['Android APK Build', 'User Feedback Data', 'Detection Accuracy Report'],
        status: 'In Progress',
        verifiedByIndustry: false
      },
      {
        id: 'ms-006',
        partnershipId: 'part-002',
        milestoneNumber: 3,
        title: 'Technology Licensing & Commercial Handover',
        description: 'Executing Non-Exclusive IP licensing to Indian agritech enterprise consortium.',
        targetDate: '2026-12-20',
        fundingTrancheInr: 50000,
        deliverables: ['Licensing Agreement Signed', 'Patent Term Sheet', 'Commercial Handover Docs'],
        status: 'Upcoming',
        verifiedByIndustry: false
      }
    ]
  },
  {
    id: 'part-003',
    requestId: 'req-006',
    projectId: 'proj-ev-battery-thermal',
    partnerId: 'partner-mahindra-mobility',
    project: SEED_PROJECTS[9],
    partner: SEED_INDUSTRY_PARTNERS[3],
    status: 'Active',
    partnershipTypes: ['Pilot Testing', 'Technology Transfer'],
    totalFundingCommittedInr: 350000,
    totalFundingReleasedInr: 350000,
    totalFundingUtilizedInr: 310000,
    startDate: '2026-07-01',
    expectedEndDate: '2026-11-30',
    mouSignedDate: '2026-07-08',
    leadMentorName: 'Prashant Kapse',
    leadMentorDesignation: 'VP - EV Powertrain & Thermal Systems',
    leadMentorExpertise: 'Thermal Engineering & Battery Pack Safety',
    currentMilestone: 'Chakan Facility Climatic Chamber Testing',
    currentLifecyclePhase: 'Field Testing',
    pilotStatus: 'Active',
    milestones: [
      {
        id: 'ms-007',
        partnershipId: 'part-003',
        milestoneNumber: 1,
        title: 'Custom PCM Battery Casing Fabrication',
        description: 'Manufacturing 5 prototype battery packs with integrated bio-wax PCM sleeves for Mahindra test e-scooters.',
        targetDate: '2026-07-30',
        completedDate: '2026-07-28',
        fundingTrancheInr: 200000,
        deliverables: ['Physical Battery Packs (5 units)', 'Thermal Stress Initial Telemetry'],
        status: 'Completed',
        verifiedByIndustry: true
      },
      {
        id: 'ms-008',
        partnershipId: 'part-003',
        milestoneNumber: 2,
        title: '45°C Ambient Fast-Charging Rigorous Stress Cycles',
        description: 'Executing 250 consecutive fast-charge cycles in environmental simulation chamber.',
        targetDate: '2026-09-20',
        fundingTrancheInr: 150000,
        deliverables: ['Degradation Telemetry Log', 'Thermal Runaway Safety Certificate'],
        status: 'In Progress',
        verifiedByIndustry: false
      }
    ]
  },
  {
    id: 'part-004',
    requestId: 'req-005',
    projectId: 'proj-bioplastic-agrowaste',
    partnerId: 'partner-reliance-green',
    project: SEED_PROJECTS[6],
    partner: SEED_INDUSTRY_PARTNERS[4],
    status: 'Under Review',
    partnershipTypes: ['CSR Funding', 'Pilot Testing', 'Technology Transfer'],
    totalFundingCommittedInr: 500000,
    totalFundingReleasedInr: 0,
    totalFundingUtilizedInr: 0,
    startDate: '2026-08-01',
    expectedEndDate: '2027-02-28',
    leadMentorName: 'Dr. Ketan Parekh',
    leadMentorDesignation: 'Head of Circular Polymer R&D',
    leadMentorExpertise: 'Polymer Extrusion & Bio-plastics',
    currentMilestone: 'MoU Finalization & IP Due Diligence',
    currentLifecyclePhase: 'Partnership Agreement',
    pilotStatus: 'Preparation',
    milestones: []
  },
  {
    id: 'part-005',
    requestId: 'req-004',
    projectId: 'proj-lowcost-prosthetics',
    partnerId: 'partner-bharat-biotech',
    project: SEED_PROJECTS[2],
    partner: SEED_INDUSTRY_PARTNERS[2],
    status: 'Under Review',
    partnershipTypes: ['Mentorship', 'Equipment / Resources'],
    totalFundingCommittedInr: 150000,
    totalFundingReleasedInr: 0,
    totalFundingUtilizedInr: 0,
    startDate: '2026-08-15',
    expectedEndDate: '2027-03-31',
    leadMentorName: 'Dr. G. V. Rao',
    leadMentorDesignation: 'Director of Clinical Engineering',
    leadMentorExpertise: 'Medical Devices & CDSCO Compliance',
    currentMilestone: 'Ethical Committee Clearance',
    currentLifecyclePhase: 'Regulatory Review',
    pilotStatus: 'Planning',
    milestones: []
  }
];

// ==========================================
// 6. CSR FUNDING RECORDS (5+ Records)
// ==========================================
export const SEED_CSR_RECORDS: CSRFundingRecord[] = [
  {
    id: 'csr-001',
    partnershipId: 'part-001',
    partnerId: 'partner-tata-sustainability',
    projectId: 'proj-solar-microgrid',
    projectTitle: 'Solar-Powered Rural Water Pump & Decentralized Microgrid',
    universityName: 'NIT Trichy',
    requestedInr: 1000000,
    committedInr: 700000,
    releasedInr: 450000,
    utilizedInr: 450000,
    remainingInr: 250000,
    purpose: 'Procurement of 5HP BLDC motors, solar arrays, and high-efficiency inverter test setups for rural Palghar cluster.',
    fundingStage: 'Pilot Deployment (Tranche 2)',
    complianceCertId: 'CSR-TATA-2026-0891',
    disbursementDate: '2026-07-22',
    status: 'UTILIZED'
  },
  {
    id: 'csr-002',
    partnershipId: 'part-002',
    partnerId: 'partner-infosys-foundation',
    projectId: 'proj-crop-disease-ai',
    projectTitle: 'AI-Based Crop Disease Detection & Autonomous Spraying',
    universityName: 'Anna University & TNAU',
    requestedInr: 850000,
    committedInr: 300000,
    releasedInr: 200000,
    utilizedInr: 180000,
    remainingInr: 100000,
    purpose: 'Edge AI hardware development, dataset curation across 48 crop disease categories, and mobile app deployment.',
    fundingStage: 'Field Testing (Tranche 1)',
    complianceCertId: 'CSR-INFY-2026-0442',
    disbursementDate: '2026-06-28',
    status: 'UTILIZED'
  },
  {
    id: 'csr-003',
    partnershipId: 'part-003',
    partnerId: 'partner-mahindra-mobility',
    projectId: 'proj-ev-battery-thermal',
    projectTitle: 'PCM Thermal Management for 2-Wheeler EVs',
    universityName: 'NITK Surathkal',
    requestedInr: 800000,
    committedInr: 350000,
    releasedInr: 350000,
    utilizedInr: 310000,
    remainingInr: 0,
    purpose: 'Fabrication of bio-wax composite thermal jackets and battery chamber endurance test instrumentation.',
    fundingStage: 'Testing & Validation (Final Tranche)',
    complianceCertId: 'CSR-MM-2026-1104',
    disbursementDate: '2026-07-10',
    status: 'AUDITED'
  },
  {
    id: 'csr-004',
    partnershipId: 'part-004',
    partnerId: 'partner-reliance-green',
    projectId: 'proj-bioplastic-agrowaste',
    projectTitle: '100% Biodegradable Packaging Film from Agricultural Stubble',
    universityName: 'Punjab Agricultural University & IIT Ropar',
    requestedInr: 1500000,
    committedInr: 500000,
    releasedInr: 0,
    utilizedInr: 0,
    remainingInr: 500000,
    purpose: 'Scale-up of chemical extraction reactors and ASTM degradation testing lab consumables.',
    fundingStage: 'MoU Signoff Committed',
    complianceCertId: 'CSR-REL-2026-0319',
    disbursementDate: '2026-08-15',
    status: 'COMMITTED'
  },
  {
    id: 'csr-005',
    partnershipId: 'part-005',
    partnerId: 'partner-bharat-biotech',
    projectId: 'proj-lowcost-prosthetics',
    projectTitle: 'Affordable Multi-Grip Bionic Prosthetic Arm',
    universityName: 'COEP Tech University Pune',
    requestedInr: 600000,
    committedInr: 150000,
    releasedInr: 0,
    utilizedInr: 0,
    remainingInr: 150000,
    purpose: 'Procurement of medical-grade biocompatible 3D printing resin and EMG surface electrode test kits.',
    fundingStage: 'Initial Grant Commitment',
    complianceCertId: 'CSR-BB-2026-0775',
    disbursementDate: '2026-08-20',
    status: 'COMMITTED'
  }
];

// ==========================================
// 7. MENTORSHIP OPPORTUNITIES (5+ Records)
// ==========================================
export const SEED_MENTORSHIPS: MentorshipOpportunity[] = [
  {
    id: 'ment-001',
    projectId: 'proj-smart-irrigation',
    projectTitle: 'Smart Irrigation and Water Monitoring',
    universityName: 'ABC University / IIT Bombay',
    domain: 'Agriculture / Water Management',
    requiredExpertise: ['IoT & Smart Sensors', 'Embedded Systems', 'Water Resource Management', 'Field Deployment'],
    description: 'Seeking industry guide to mentor students on low-power battery optimization (sleep modes) for solar nodes and LoRaWAN gateway range in rural terrains.',
    estimatedHoursMonth: 8,
    matchScore: 94,
    status: 'Open'
  },
  {
    id: 'ment-002',
    projectId: 'proj-lowcost-prosthetics',
    projectTitle: 'Affordable Multi-Grip Bionic Prosthetic Arm',
    universityName: 'COEP Tech University Pune',
    domain: 'Healthcare / Biomedical',
    requiredExpertise: ['Biomedical Engineering', 'Regulatory Compliance (CDSCO/FDA)', 'Product Design'],
    description: 'Looking for a senior biomedical engineer to review EMG noise filtering algorithms and advise on medical safety compliance.',
    estimatedHoursMonth: 10,
    matchScore: 86,
    assignedMentor: 'Dr. G. V. Rao',
    status: 'In Progress'
  },
  {
    id: 'ment-003',
    projectId: 'proj-railway-track-ai',
    projectTitle: 'Autonomous Railway Track Crack Detection Drone',
    universityName: 'BITS Pilani Hyderabad',
    domain: 'Robotics / Transportation',
    requiredExpertise: ['Manufacturing', 'Embedded Systems', 'Supply Chain', 'Robotics'],
    description: 'Mentorship needed on vibration-dampening chassis design for railway crawler mechanisms operating at 30 km/h.',
    estimatedHoursMonth: 6,
    matchScore: 74,
    status: 'Open'
  },
  {
    id: 'ment-004',
    projectId: 'proj-traffic-ai',
    projectTitle: 'Adaptive AI Traffic Congestion Management System',
    universityName: 'Delhi Technological University',
    domain: 'Smart Cities / AI',
    requiredExpertise: ['Artificial Intelligence', 'Computer Vision', 'Cloud Computing', 'Business Strategy'],
    description: 'Guidance required on municipal smart city tender integration and fail-safe traffic controller protocols.',
    estimatedHoursMonth: 6,
    matchScore: 78,
    status: 'Open'
  },
  {
    id: 'ment-005',
    projectId: 'proj-blood-analyzer',
    projectTitle: 'Point-of-Care Microfluidic Blood Analyzer',
    universityName: 'IIT Madras HTIC',
    domain: 'Healthcare / Diagnostics',
    requiredExpertise: ['Point-of-Care Diagnostics', 'Regulatory Compliance', 'Clinical Trials'],
    description: 'Seeking medical diagnostics veteran to guide microfluidic cartridge sterilization and optical calibration protocols.',
    estimatedHoursMonth: 12,
    matchScore: 82,
    status: 'Open'
  }
];

// ==========================================
// 8. PILOT PROJECTS (3+ Records)
// ==========================================
export const SEED_PILOT_PROJECTS: PilotProject[] = [
  {
    id: 'pilot-001',
    partnershipId: 'part-001',
    projectId: 'proj-solar-microgrid',
    projectTitle: 'Solar-Powered Rural Water Pump & Decentralized Microgrid',
    universityName: 'NIT Trichy',
    pilotTitle: 'Palghar Gram Panchayat 50-Acre Agricultural Testbed Trial',
    facilityLocation: 'Tata Sustainability Model Farm, Palghar Cluster, Maharashtra',
    equipmentProvided: ['5 HP BLDC Solar Pump Set', 'Grid Power Analyzer', 'Weather Station', 'Cloud Gateway'],
    startDate: '2026-08-01',
    endDate: '2026-11-30',
    status: 'Active',
    resultsSummary: 'Zero grid breakdown across 45 operating days. Over 3.2 million litres of water delivered with 28% solar energy surplus fed back to local lighting grid.',
    telemetryData: {
      efficiencyGainPct: 34.2,
      testsCompleted: 128,
      uptimePct: 99.4,
      readingsLogged: 48920
    }
  },
  {
    id: 'pilot-002',
    partnershipId: 'part-003',
    projectId: 'proj-ev-battery-thermal',
    projectTitle: 'Phase Change Material Thermal Management for 2-Wheeler EVs',
    universityName: 'NITK Surathkal',
    pilotTitle: 'High-Temperature 45°C Fast-Charge Stress Validation',
    facilityLocation: 'Mahindra R&D Center Climatic Simulation Chamber, Chakan, Pune',
    equipmentProvided: ['Climatic Wind Tunnel', 'Thermal Imaging Spectrometer', '10kW DC Fast Charger'],
    startDate: '2026-07-15',
    endDate: '2026-10-15',
    status: 'Active',
    resultsSummary: 'Peak cell core temperature maintained at 36.8°C (safe threshold < 42°C) during 3C fast charge cycle. Battery degradation reduced by 41%.',
    telemetryData: {
      efficiencyGainPct: 41.5,
      testsCompleted: 310,
      uptimePct: 98.9,
      readingsLogged: 124500
    }
  },
  {
    id: 'pilot-003',
    partnershipId: 'part-002',
    projectId: 'proj-crop-disease-ai',
    projectTitle: 'AI-Based Crop Disease Detection & Autonomous Spraying',
    universityName: 'Anna University & TNAU',
    pilotTitle: 'Coimbatore District Paddy & Cotton Field Validation',
    facilityLocation: 'TNAU Experimental Farms, Tamil Nadu',
    equipmentProvided: ['4K Optical Drone', 'Handheld Edge-AI Scanners (20 units)', 'Micro-Dosing Spray Nozzles'],
    startDate: '2026-06-15',
    endDate: '2026-09-30',
    status: 'Active',
    resultsSummary: 'Identified early blast disease 6 days before manual scouting. Pesticide usage reduced by 48% across 12 test plots.',
    telemetryData: {
      efficiencyGainPct: 48.0,
      testsCompleted: 85,
      uptimePct: 97.2,
      readingsLogged: 15400
    }
  },
  {
    id: 'pilot-004',
    projectId: 'proj-bioplastic-agrowaste',
    projectTitle: '100% Biodegradable Packaging Film from Stubble',
    universityName: 'Punjab Agricultural University & IIT Ropar',
    pilotTitle: 'Industrial Extrusion Line Trial for Food-Grade Stretch Wrap',
    facilityLocation: 'Reliance Polymer Tech Park, Dahej, Gujarat',
    equipmentProvided: ['Twin-Screw Extruder (50 kg/hr)', 'ASTM D6400 Composting Reactor'],
    startDate: '2026-09-01',
    endDate: '2026-12-15',
    status: 'Preparation',
    resultsSummary: 'Trial parameters configured. Raw paddy straw pellet delivery scheduled for first week of September.'
  }
];

// ==========================================
// 9. TECHNOLOGY TRANSFER & COMMERCIALIZATION (3+ Records)
// ==========================================
export const SEED_TECH_TRANSFER: TechTransferItem[] = [
  {
    id: 'tt-001',
    projectId: 'proj-crop-disease-ai',
    projectTitle: 'AI-Based Crop Disease Detection & Autonomous Spraying',
    universityName: 'Anna University & TNAU',
    domain: 'Agriculture / Artificial Intelligence',
    technologyReadiness: 'TRL 6 / Field Validated',
    trlLevel: 6,
    potential: 'High Commercial Value — Ready for Enterprise Agritech Licensing & Drone Integration',
    patentStatus: 'Patent Published (IN202541019842)',
    ipLicensingModel: 'Non-Exclusive Commercial Licensing with Royalty',
    description: 'Comprehensive software IP including quantized neural networks, curated 150,000 Indian crop image dataset, and SDK for DJI/ArduPilot spray drones.',
    keyFeatures: [
      'Detects 48 Indian crop diseases with 96.4% precision',
      'Runs locally on edge chips (Raspberry Pi 4, Jetson Nano, smartphones) without internet',
      'Direct PWM interface for variable-rate spray nozzles',
      'Validated over 120 field trial hours'
    ],
    status: 'Under Review',
    suggestedRoyaltyPct: 4.5,
    estimatedMarketSizeInr: '₹650 Crore Indian Agritech Market'
  },
  {
    id: 'tt-002',
    projectId: 'proj-solar-microgrid',
    projectTitle: 'Modular BLDC Solar Pump Driver with Dual Microgrid Redirection',
    universityName: 'NIT Trichy',
    domain: 'Clean Energy & Power Electronics',
    technologyReadiness: 'TRL 6 / Field Tested in Palghar',
    trlLevel: 6,
    potential: 'Commercial Product for Rural Solar Pump Manufacturers (PM-KUSUM Scheme)',
    patentStatus: 'Patent Granted (IN392810)',
    ipLicensingModel: 'Exclusive Manufacturing Rights & Technology Transfer',
    description: 'Hardware schematics, firmware source code, and PCB manufacturing dossiers for 3HP & 5HP solar-powered smart pump inverters with dynamic bi-directional power routing.',
    keyFeatures: [
      'MPPT efficiency > 99.2% with sensorless BLDC control',
      'Automatic power divert to domestic AC microgrid when pump is idle',
      'Built-in 4G LTE IoT telemetry with Over-the-Air (OTA) updates',
      'Meets Bureau of Energy Efficiency (BEE) 5-star solar standards'
    ],
    status: 'Term Sheet Signed',
    suggestedRoyaltyPct: 3.5,
    estimatedMarketSizeInr: '₹2,400 Crore PM-KUSUM Component Market'
  },
  {
    id: 'tt-003',
    projectId: 'proj-bioplastic-agrowaste',
    projectTitle: 'Cellulose-Based Biodegradable Film from Agricultural Stubble',
    universityName: 'Punjab Agricultural University & IIT Ropar',
    domain: 'Sustainable Materials & Packaging',
    technologyReadiness: 'TRL 6 / Laboratory & Pilot Scale Extruded',
    trlLevel: 6,
    potential: 'High Industrial Potential — Replacement for Single-Use E-Commerce and Agro-Mulch Plastic Films',
    patentStatus: 'Patent Granted (IN401822)',
    ipLicensingModel: 'Joint Venture / Spin-off Incubation with Industrial Co-Investment',
    description: 'Novel, green chemical dissolution and cross-linking protocol utilizing agricultural waste stubble to produce compostable films with high tensile strength and moisture barrier.',
    keyFeatures: [
      '100% biodegradable in 45 days in standard soil composting',
      'Tensile strength 38 MPa (comparable to Low-Density Polyethylene LDPE)',
      'Raw material cost 40% lower than imported PLA (Polylactic Acid)',
      'Utilizes stubble that would otherwise be burned causing winter air pollution'
    ],
    status: 'Due Diligence',
    suggestedRoyaltyPct: 5.0,
    estimatedMarketSizeInr: '₹4,800 Crore Indian Packaging Market'
  },
  {
    id: 'tt-004',
    projectId: 'proj-ev-battery-thermal',
    projectTitle: 'Bio-Wax Phase Change Material (PCM) Thermal Sleeves for Li-Ion Batteries',
    universityName: 'NITK Surathkal',
    domain: 'EV Mobility & Energy Storage',
    technologyReadiness: 'TRL 6 / Automotive Testing in Chakan',
    trlLevel: 6,
    potential: 'Commercial Licensing to EV 2-Wheeler & 3-Wheeler Battery Pack Assemblers',
    patentStatus: 'Patent Published (IN202521034812)',
    ipLicensingModel: 'Non-Exclusive OEM Licensing',
    description: 'Complete formulation and injection-molding tooling specifications for composite PCM jackets preventing battery thermal runaway.',
    keyFeatures: [
      'Latent heat capacity of 210 J/g with enhanced thermal conductivity graphite matrix',
      'Zero parasitic electrical power consumption (passive cooling)',
      'Flame-retardant UL94 V-0 certified formulation',
      'Tested up to 50°C Indian peak summer ambient conditions'
    ],
    status: 'Pending',
    suggestedRoyaltyPct: 4.0,
    estimatedMarketSizeInr: '₹1,200 Crore EV Battery Pack Thermal Market'
  }
];

// ==========================================
// 10. DOCUMENTS VAULT (Realistic MoUs, Reports)
// ==========================================
export const SEED_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-001',
    partnershipId: 'part-001',
    title: 'Bilateral Industry-Academia MoU Agreement (Tata & NIT Trichy)',
    documentType: 'MoU Agreement',
    fileName: 'MoU_TataCleanTech_NITTrichy_Signed.pdf',
    fileSizeKb: 1420,
    uploadedBy: 'Tata Sustainability Legal Cell',
    uploadedAt: '2026-07-20T11:00:00Z',
    fileUrl: '#'
  },
  {
    id: 'doc-002',
    partnershipId: 'part-001',
    title: 'CSR Grant Sanction Letter - Tranche 1 (₹2.5 Lakhs)',
    documentType: 'CSR Grant Letter',
    fileName: 'CSR_Grant_Sanction_Palghar_T1.pdf',
    fileSizeKb: 480,
    uploadedBy: 'Tata CSR Committee',
    uploadedAt: '2026-07-22T14:30:00Z',
    fileUrl: '#'
  },
  {
    id: 'doc-003',
    partnershipId: 'part-001',
    title: 'Mid-Term Pilot Field Telemetry & Power Logging Report',
    documentType: 'Pilot Evaluation Report',
    fileName: 'Palghar_SolarPump_Telemetry_Aug2026.pdf',
    fileSizeKb: 3150,
    uploadedBy: 'Dr. M. Venkatakrishna (NIT Trichy)',
    uploadedAt: '2026-08-20T09:15:00Z',
    fileUrl: '#'
  },
  {
    id: 'doc-004',
    partnershipId: 'part-002',
    title: 'AI Model Edge Benchmark & Quantization Specification',
    documentType: 'Technical Specification',
    fileName: 'YOLOv8_Quantization_Report_TNAU.pdf',
    fileSizeKb: 2100,
    uploadedBy: 'Dr. Sudha Ramakrishnan (Infosys)',
    uploadedAt: '2026-07-19T16:00:00Z',
    fileUrl: '#'
  },
  {
    id: 'doc-005',
    partnershipId: 'part-001',
    title: 'Indian Patent Office Grant Certificate (IN392810)',
    documentType: 'Patent Filing Document',
    fileName: 'Patent_Grant_IN392810_BLDCDriver.pdf',
    fileSizeKb: 890,
    uploadedBy: 'IP Cell, NIT Trichy',
    uploadedAt: '2026-04-18T10:00:00Z',
    fileUrl: '#'
  }
];

// ==========================================
// 11. NOTIFICATIONS
// ==========================================
export const SEED_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-001',
    title: 'Partnership Request Accepted!',
    message: 'NIT Trichy accepted your CSR Funding & Pilot partnership for "Solar-Powered Rural Water Pump".',
    category: 'PARTNERSHIP_ACCEPTED',
    relatedEntityId: 'part-001',
    isRead: false,
    createdAt: '2026-08-26T18:30:00Z'
  },
  {
    id: 'notif-002',
    title: 'High-Affinity Project Match (94%)',
    message: '"Smart Irrigation and Water Monitoring" from ABC University matches your CleanTech & IoT domain.',
    category: 'PROJECT_MATCH',
    relatedEntityId: 'proj-smart-irrigation',
    isRead: false,
    createdAt: '2026-08-27T09:15:00Z'
  },
  {
    id: 'notif-003',
    title: 'Funding Milestone Verified',
    message: 'Tranche 1 (₹2,50,000) utilization proof for Palghar solar microgrid has been verified and audited.',
    category: 'FUNDING_MILESTONE',
    relatedEntityId: 'csr-001',
    isRead: true,
    createdAt: '2026-08-22T11:45:00Z'
  },
  {
    id: 'notif-004',
    title: 'Pilot Telemetry Report Uploaded',
    message: 'Anna University uploaded 45-day pest control field trial results for AI-Based Crop Disease Detection.',
    category: 'PILOT_REPORT',
    relatedEntityId: 'pilot-003',
    isRead: true,
    createdAt: '2026-08-20T14:10:00Z'
  },
  {
    id: 'notif-005',
    title: 'Tech Transfer Term Sheet Update',
    message: 'PAU & IIT Ropar have initiated IP Due Diligence on the Biodegradable Packaging Film patent.',
    category: 'TECH_TRANSFER',
    relatedEntityId: 'tt-003',
    isRead: false,
    createdAt: '2026-08-24T16:00:00Z'
  }
];
