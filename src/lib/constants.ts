// ==============================================================================
// JHARKHAND SOCIETAL INNOVATION COLLABORATION PORTAL - Constants & Seed Data
// Problem Statement 26043 - Dept. of Higher & Technical Education, Govt. of Jharkhand
// ==============================================================================

import { DistrictInfo, ThematicDomain, ChallengeItem, ChallengeStatus, SubmitterRole, ChallengeSeverity } from './types';

export const JHARKHAND_DISTRICTS: DistrictInfo[] = [
  { id: 1, name: 'Ranchi', nameHi: 'राँची', code: 'RAN', division: 'South Chotanagpur', headquarters: 'Ranchi', lat: 23.3441, lng: 85.3096, blocks: ['Kanke', 'Namkum', 'Ormanjhi', 'Ratu', 'Angara', 'Bero', 'Bundu', 'Burmu', 'Chanho', 'Itki', 'Khelari', 'Lapung', 'Mandar', 'Nagri', 'Rahe', 'Silli', 'Sonahatu', 'Tamar'] },
  { id: 2, name: 'Dhanbad', nameHi: 'धनबाद', code: 'DHN', division: 'North Chotanagpur', headquarters: 'Dhanbad', lat: 23.7957, lng: 86.4304, blocks: ['Dhanbad', 'Jharia', 'Baghmara', 'Govindpur', 'Nirsa', 'Baliapur', 'Tundi', 'Topchanchi', 'Egarkund', 'Kaliasol'] },
  { id: 3, name: 'East Singhbhum', nameHi: 'पूर्वी सिंहभूम', code: 'ESB', division: 'Kolhan', headquarters: 'Jamshedpur', lat: 22.8046, lng: 86.2029, blocks: ['Golmuri-cum-Jugsalai', 'Potka', 'Patamda', 'Borasam', 'Ghatshila', 'Musabani', 'Dumaria', 'Baharagora', 'Chakulia', 'Dhalbhumgarh', 'Ghurabandha'] },
  { id: 4, name: 'Bokaro', nameHi: 'बोकारो', code: 'BOK', division: 'North Chotanagpur', headquarters: 'Bokaro Steel City', lat: 23.6693, lng: 86.1511, blocks: ['Chas', 'Chandankiyari', 'Jaridih', 'Kasmar', 'Petarwar', 'Gomia', 'Bermo', 'Nawadih', 'Chandrapura'] },
  { id: 5, name: 'Hazaribagh', nameHi: 'हज़ारीबाग़', code: 'HAZ', division: 'North Chotanagpur', headquarters: 'Hazaribagh', lat: 23.9925, lng: 85.3637, blocks: ['Sadar', 'Barhi', 'Barkagaon', 'Bishnugarh', 'Chauparan', 'Churchu', 'Daru', 'Ichak', 'Katkamsandi', 'Keredari', 'Padma'] },
  { id: 6, name: 'Palamu', nameHi: 'पलामू', code: 'PAL', division: 'Palamu', headquarters: 'Medininagar (Daltonganj)', lat: 24.0416, lng: 84.0722, blocks: ['Medininagar', 'Chainpur', 'Satbarwa', 'Panki', 'Lesliganj', 'Manatu', 'Tarhasi', 'Patan', 'Chhatarpur', 'Hussainabad', 'Hariharganj'] },
  { id: 7, name: 'Deoghar', nameHi: 'देवघर', code: 'DEO', division: 'Santhal Pargana', headquarters: 'Deoghar', lat: 24.4826, lng: 86.7011, blocks: ['Deoghar', 'Jasidih', 'Devipur', 'Mohanpur', 'Sarwan', 'Sarath', 'Karon', 'Madhupur', 'Margomunda', 'Palojori'] },
  { id: 8, name: 'Dumka', nameHi: 'दुमका', code: 'DUM', division: 'Santhal Pargana', headquarters: 'Dumka', lat: 24.2676, lng: 87.2497, blocks: ['Dumka', 'Gopikandar', 'Jama', 'Jarmundi', 'Kathikund', 'Masalia', 'Ramgarh', 'Ranishwar', 'Shikaripara', 'Saraiyahat'] },
  { id: 9, name: 'Giridih', nameHi: 'गिरिडीह', code: 'GIR', division: 'North Chotanagpur', headquarters: 'Giridih', lat: 24.1860, lng: 86.3150, blocks: ['Giridih', 'Gandey', 'Bengabad', 'Pirtand', 'Dumri', 'Bagodar', 'Suriya', 'Birni', 'Deori', 'Dhanwar', 'Gawan', 'Tisri', 'Jamua'] },
  { id: 10, name: 'Ramgarh', nameHi: 'रामगढ़', code: 'RAM', division: 'North Chotanagpur', headquarters: 'Ramgarh', lat: 23.6300, lng: 85.5126, blocks: ['Ramgarh', 'Gola', 'Mandu', 'Patratu', 'Chitarpur', 'Dulmi'] },
  { id: 11, name: 'West Singhbhum', nameHi: 'पश्चिमी सिंहभूम', code: 'WSB', division: 'Kolhan', headquarters: 'Chaibasa', lat: 22.5564, lng: 85.8078, blocks: ['Chaibasa', 'Chakradharpur', 'Jhinkpani', 'Khuntpani', 'Tonto', 'Tantnagar', 'Majhgaon', 'Kumardungi', 'Manjhari', 'Jagannathpur', 'Noamundi', 'Sonua', 'Gudri', 'Bandgaon', 'Goilkera', 'Anandpur', 'Manoharpur'] },
  { id: 12, name: 'Saraikela Kharsawan', nameHi: 'सरायकेला खरसावां', code: 'SKK', division: 'Kolhan', headquarters: 'Saraikela', lat: 22.7006, lng: 85.9312, blocks: ['Saraikela', 'Kharsawan', 'Gamharia', 'Adityapur', 'Chandil', 'Ichagarh', 'Kukru', 'Nimdih', 'Rajnagar', 'Kuchai'] },
  { id: 13, name: 'Chatra', nameHi: 'चतरा', code: 'CHA', division: 'North Chotanagpur', headquarters: 'Chatra', lat: 24.2091, lng: 84.8711, blocks: ['Chatra', 'Hunterganj', 'Itkhori', 'Kanhachatti', 'Kunda', 'Lawalong', 'Mayurhand', 'Pratappur', 'Simaria', 'Tandwa', 'Gidhour', 'Pathalgada'] },
  { id: 14, name: 'Garhwa', nameHi: 'गढ़वा', code: 'GAR', division: 'Palamu', headquarters: 'Garhwa', lat: 24.1584, lng: 83.8058, blocks: ['Garhwa', 'Meral', 'Ranka', 'Bhandaria', 'Chiniya', 'Ramkanda', 'Nagar Untari', 'Bhavnathpur', 'Dhurki', 'Kharaundhi', 'Mjhiaon', 'Kandi', 'Danda'] },
  { id: 15, name: 'Godda', nameHi: 'गोड्डा', code: 'GOD', division: 'Santhal Pargana', headquarters: 'Godda', lat: 24.8267, lng: 87.2144, blocks: ['Godda', 'Pathargama', 'Mahagama', 'Meharma', 'Boarijor', 'Sunderpahari', 'Poraiyahat'] },
  { id: 16, name: 'Gumla', nameHi: 'गुमला', code: 'GUM', division: 'South Chotanagpur', headquarters: 'Gumla', lat: 23.0425, lng: 84.5414, blocks: ['Gumla', 'Ghaghra', 'Bishunpur', 'Raidih', 'Chainpur', 'Dumri', 'Albert Ekka (Jari)', 'Sisai', 'Bharno', 'Kamdara', 'Basia', 'Palkot'] },
  { id: 17, name: 'Jamtara', nameHi: 'जामताड़ा', code: 'JAM', division: 'Santhal Pargana', headquarters: 'Jamtara', lat: 23.9629, lng: 86.8016, blocks: ['Jamtara', 'Karmatanr', 'Nala', 'Kundahit', 'Narayanpur', 'Fatehpur'] },
  { id: 18, name: 'Khunti', nameHi: 'खूंटी', code: 'KHU', division: 'South Chotanagpur', headquarters: 'Khunti', lat: 23.0725, lng: 85.2789, blocks: ['Khunti', 'Murhu', 'Torpa', 'Rania', 'Karra', 'Arki'] },
  { id: 19, name: 'Koderma', nameHi: 'कोडरमा', code: 'KOD', division: 'North Chotanagpur', headquarters: 'Koderma', lat: 24.4674, lng: 85.5939, blocks: ['Koderma', 'Jainagar', 'Chandwara', 'Markacho', 'Satgawan', 'Domchanch'] },
  { id: 20, name: 'Latehar', nameHi: 'लातेहार', code: 'LAT', division: 'Palamu', headquarters: 'Latehar', lat: 23.7439, lng: 84.4983, blocks: ['Latehar', 'Chandwa', 'Balumath', 'Bariyatu', 'Herhanj', 'Manika', 'Barwadih', 'Garu', 'Mahuadanr'] },
  { id: 21, name: 'Lohardaga', nameHi: 'लोहरदगा', code: 'LOH', division: 'South Chotanagpur', headquarters: 'Lohardaga', lat: 23.4326, lng: 84.6826, blocks: ['Lohardaga', 'Kuru', 'Bhandra', 'Kisko', 'Senha', 'Peshrar', 'Kisko'] },
  { id: 22, name: 'Pakur', nameHi: 'पाकुड़', code: 'PAK', division: 'Santhal Pargana', headquarters: 'Pakur', lat: 24.6333, lng: 87.8483, blocks: ['Pakur', 'Hiranpur', 'Littipara', 'Amrapara', 'Pakuria', 'Maheshpur'] },
  { id: 23, name: 'Sahibganj', nameHi: 'साहिबगंज', code: 'SAH', division: 'Santhal Pargana', headquarters: 'Sahibganj', lat: 25.2425, lng: 87.6439, blocks: ['Sahibganj', 'Borio', 'Taljhari', 'Rajmahal', 'Udhwa', 'Barharwa', 'Pathna', 'Barhait', 'Mandro'] },
  { id: 24, name: 'Simdega', nameHi: 'सिमडेगा', code: 'SIM', division: 'South Chotanagpur', headquarters: 'Simdega', lat: 22.6175, lng: 84.5097, blocks: ['Simdega', 'Kolebira', 'Bano', 'Jaldega', 'Thethaitangar', 'Kurdeg', 'Bolba', 'Pakartanr', 'Bansjor', 'Kersai'] }
];

export const THEMATIC_DOMAINS: ThematicDomain[] = [
  {
    id: 'water_management',
    nameEn: 'Water Resources & Drinking Water',
    nameHi: 'जल संसाधन और पेयजल',
    descriptionEn: 'Arsenic/Fluoride contamination, ground water depletion, irrigation canals, drinking water pipelines, check-dams',
    descriptionHi: 'आर्सेनिक/फ्लोराइड प्रदूषण, भूजल की कमी, सिंचाई नहरें, पेयजल पाइपलाइन, चेक डैम',
    iconName: 'Droplets',
    colorCode: '#0284c7'
  },
  {
    id: 'agriculture',
    nameEn: 'Agriculture & Rural Livelihoods',
    nameHi: 'कृषि और ग्रामीण आजीविका',
    descriptionEn: 'Crop loss, pest attacks, cold storage deficit, organic farming technology, lac/tussar silk harvesting',
    descriptionHi: 'फसल नुकसान, कीट प्रकोप, कोल्ड स्टोरेज की कमी, जैविक खेती, लाह और तसर रेशम उत्पादन',
    iconName: 'Sprout',
    colorCode: '#16a34a'
  },
  {
    id: 'healthcare',
    nameEn: 'Healthcare & Nutrition',
    nameHi: 'स्वास्थ्य सेवा और पोषण',
    descriptionEn: 'Primary health center telemedicine, maternal health tracking, sickle cell anemia screening, malnutrition remedies',
    descriptionHi: 'प्राथमिक स्वास्थ्य केंद्र टेलीमेडिसिन, मातृ स्वास्थ्य ट्रैकिंग, सिकल सेल एनीमिया जांच, कुपोषण निवारण',
    iconName: 'HeartPulse',
    colorCode: '#dc2626'
  },
  {
    id: 'education',
    nameEn: 'Smart Education & Skill Development',
    nameHi: 'स्मार्ट शिक्षा और कौशल विकास',
    descriptionEn: 'Tribal school digital labs, vocational training, vernacular STEM learning, dropout prevention tools',
    descriptionHi: 'आदिवासी स्कूल डिजिटल लैब, व्यावसायिक प्रशिक्षण, क्षेत्रीय एसटीईएम शिक्षण, ड्रॉपआउट रोकथाम',
    iconName: 'GraduationCap',
    colorCode: '#7c3aed'
  },
  {
    id: 'infrastructure',
    nameEn: 'Roads, Bridges & Rural Connectivity',
    nameHi: 'सड़कें, पुल और ग्रामीण कनेक्टिविटी',
    descriptionEn: 'Damaged culverts, remote village all-weather roads, bridge washouts during monsoon, public transport gaps',
    descriptionHi: 'क्षतिग्रस्त पुलिया, दुर्गम गांवों की बारहमासी सड़कें, मानसून में पुल कटाव, सार्वजनिक परिवहन',
    iconName: 'Construction',
    colorCode: '#ea580c'
  },
  {
    id: 'clean_energy',
    nameEn: 'Renewable & Solar Micro-Grids',
    nameHi: 'नवीकरणीय और सौर माइक्रो-ग्रिड',
    descriptionEn: 'Off-grid forest village solar electrification, biomass energy, solar water pump failures, battery maintenance',
    descriptionHi: 'वन गांवों का सौर विद्युतीकरण, बायोमास ऊर्जा, सोलर वाटर पंप मरम्मत, बैटरी स्टोरेज',
    iconName: 'SunMedium',
    colorCode: '#eab308'
  },
  {
    id: 'environment_forest',
    nameEn: 'Environment, Forest & Mining Impact',
    nameHi: 'पर्यावरण, वन और खनन प्रभाव',
    descriptionEn: 'Fly ash dust control in mining belts, elephant corridor conflict alert systems, afforestation, solid waste',
    descriptionHi: 'खनन क्षेत्रों में फ्लाई ऐश धूल नियंत्रण, हाथी-मानव संघर्ष पूर्व चेतावनी, वनीकरण, ठोस अपशिष्ट',
    iconName: 'Trees',
    colorCode: '#059669'
  },
  {
    id: 'sanitation',
    nameEn: 'Sanitation & Solid Waste Management',
    nameHi: 'स्वच्छता और ठोस अपशिष्ट प्रबंधन',
    descriptionEn: 'Community septic maintenance, plastic recycling in pilgrim hubs (Deoghar/Parasnath), faecal sludge disposal',
    descriptionHi: 'सामुदायिक सेप्टिक प्रबंधन, तीर्थ स्थलों पर प्लास्टिक रीसाइक्लिंग, अपशिष्ट जल शोधन',
    iconName: 'Trash2',
    colorCode: '#0d9488'
  },
  {
    id: 'tribal_crafts',
    nameEn: 'Tribal Heritage, Crafts & Tourism',
    nameHi: 'जनजातीय शिल्प, विरासत और पर्यटन',
    descriptionEn: 'Sohrai & Khovar art digital archiving, Dokra metalcraft market linkage, eco-tourism infrastructure',
    descriptionHi: 'सोहराय और कोहबर कला का डिजिटल संरक्षण, डोकरा शिल्प विपणन, पर्यावरण-पर्यटन',
    iconName: 'Palette',
    colorCode: '#b45309'
  },
  {
    id: 'public_services',
    nameEn: 'Public Service Delivery & Governance',
    nameHi: 'लोक सेवा वितरण और सुशासन',
    descriptionEn: 'PDS ration distribution transparency, caste/income certificate kiosk delays, grievance redressal tracking',
    descriptionHi: 'राशन वितरण में पारदर्शिता, आय/जाति प्रमाण पत्र केंद्र, जन शिकायत निवारण',
    iconName: 'Building2',
    colorCode: '#4f46e5'
  }
];

export const LIFECYCLE_STAGES: Record<ChallengeStatus, {
  order: number;
  labelEn: string;
  labelHi: string;
  descriptionEn: string;
  descriptionHi: string;
  badgeBg: string;
  badgeText: string;
  ownerModule: string;
}> = {
  submitted: {
    order: 1,
    labelEn: 'Citizen Submission Recorded',
    labelHi: 'नागरिक चुनौती दर्ज',
    descriptionEn: 'Challenge registered with geo-coordinates, multimedia evidence and tracking ID.',
    descriptionHi: 'चुनौती भू-स्थानिक निर्देशांक, मल्टीमीडिया साक्ष्य और ट्रैकिंग आईडी के साथ दर्ज।',
    badgeBg: 'bg-blue-100 dark:bg-blue-950',
    badgeText: 'text-blue-700 dark:text-blue-300',
    ownerModule: 'Module 1: Citizen Engagement'
  },
  ai_categorized_deduped: {
    order: 2,
    labelEn: 'AI Categorized & Deduplicated',
    labelHi: 'एआई वर्गीकरण एवं सत्यापन',
    descriptionEn: 'NLP classified thematic domain, checked for duplicates via pgvector semantic search, and assigned priority.',
    descriptionHi: 'प्राकृतिक भाषा प्रसंस्करण द्वारा विषय श्रेणीबद्ध और सिमेंटिक खोज द्वारा सत्यापन।',
    badgeBg: 'bg-indigo-100 dark:bg-indigo-950',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
    ownerModule: 'Module 2: AI Problem Management'
  },
  routed_to_university: {
    order: 3,
    labelEn: 'Routed to University (HEI)',
    labelHi: 'विश्वविद्यालय को आवंटित',
    descriptionEn: 'Matched with Higher Education Institution (HEI) based on department research domain and geographical proximity.',
    descriptionHi: 'अनुसंधान विशेषज्ञता और निकटता के आधार पर उच्च शिक्षण संस्थान (HEI) को आवंटित।',
    badgeBg: 'bg-purple-100 dark:bg-purple-950',
    badgeText: 'text-purple-700 dark:text-purple-300',
    ownerModule: 'Module 3: University Collaboration'
  },
  team_assigned: {
    order: 4,
    labelEn: 'Faculty & Student Team Formed',
    labelHi: 'संकाय और छात्र टीम गठित',
    descriptionEn: 'Multidisciplinary faculty lead and student innovators assigned to research practical solution design.',
    descriptionHi: 'समाधान डिजाइन और फील्ड परीक्षण के लिए संकाय गाइड और छात्र टीम नियुक्त।',
    badgeBg: 'bg-amber-100 dark:bg-amber-950',
    badgeText: 'text-amber-700 dark:text-amber-300',
    ownerModule: 'Module 3: University Collaboration'
  },
  industry_partner_linked: {
    order: 5,
    labelEn: 'Industry / CSR Partner Linked',
    labelHi: 'उद्योग / सीएसआर साझीदार संलग्न',
    descriptionEn: 'Corporate CSR or MSME industry sponsor engaged for prototyping equipment, lab support, or co-funding.',
    descriptionHi: 'प्रोटोटाइपिंग उपकरण, लैब सहायता या सह-वित्तपोषण के लिए उद्योग/सीएसआर साझीदार जुड़ा।',
    badgeBg: 'bg-orange-100 dark:bg-orange-950',
    badgeText: 'text-orange-700 dark:text-orange-300',
    ownerModule: 'Module 4: Industry Partnership'
  },
  prototyping_in_progress: {
    order: 6,
    labelEn: 'Prototyping & Pilot Deployment',
    labelHi: 'प्रोटोटाइप और पायलट परीक्षण जारी',
    descriptionEn: 'Engineering prototype built, field testing underway at local site with community participation.',
    descriptionHi: 'इंजीनियरिंग प्रोटोटाइप तैयार, स्थानीय स्थल पर समुदाय के साथ फील्ड परीक्षण जारी।',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    ownerModule: 'Module 5: Project Lifecycle Management'
  },
  resolved_and_impact_verified: {
    order: 7,
    labelEn: 'Resolved & Community Verified',
    labelHi: 'समाधान संपन्न एवं समुदाय द्वारा सत्यापित',
    descriptionEn: 'Solution fully implemented, validated by local citizens and PRI representatives with impact scorecard.',
    descriptionHi: 'समाधान पूरी तरह लागू, स्थानीय नागरिकों एवं पंचायत द्वारा संतुष्टि स्कोरकार्ड सहित सत्यापित।',
    badgeBg: 'bg-green-100 dark:bg-green-950',
    badgeText: 'text-green-700 dark:text-green-300',
    ownerModule: 'Module 6 & 7: Analytics & Notifications'
  }
};

export const SUBMITTER_ROLES: { id: SubmitterRole; labelEn: string; labelHi: string; icon: string }[] = [
  { id: 'citizen', labelEn: 'Individual Citizen / Resident', labelHi: 'व्यक्तिगत नागरिक / स्थानीय निवासी', icon: 'User' },
  { id: 'panchayat_representative', labelEn: 'Panchayati Raj Member (Mukhiya / Samiti / Ward)', labelHi: 'पंचायती राज सदस्य (मुखिया / समिति / वार्ड सदस्य)', icon: 'Landmark' },
  { id: 'urban_local_body_member', labelEn: 'Urban Local Body (Councilor / Municipality)', labelHi: 'शहरी निकाय (पार्षद / नगर निगम प्रतिनिधि)', icon: 'Building' },
  { id: 'community_ngo', labelEn: 'Self Help Group / NGO / Community Org', labelHi: 'स्वयं सहायता समूह (SHG) / एनजीओ / सामाजिक संस्था', icon: 'Users' },
  { id: 'government_department', labelEn: 'Local Govt Department / Field Officer', labelHi: 'स्थानीय सरकारी विभाग / क्षेत्रीय अधिकारी', icon: 'ShieldCheck' }
];

export const SEVERITY_LEVELS: { id: ChallengeSeverity; labelEn: string; labelHi: string; color: string }[] = [
  { id: 'low', labelEn: 'Low (General Improvement)', labelHi: 'कम (सामान्य सुधार)', color: 'text-slate-600 bg-slate-100 border-slate-300' },
  { id: 'medium', labelEn: 'Medium (Impacting Daily Routine)', labelHi: 'मध्यम (दैनिक जीवन प्रभावित)', color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { id: 'high', labelEn: 'High (Severe Disruption / Livelihood)', labelHi: 'उच्च (गंभीर रुकावट / आजीविका संकट)', color: 'text-amber-700 bg-amber-50 border-amber-200' },
  { id: 'critical', labelEn: 'Critical (Health / Safety Emergency)', labelHi: 'अति-गंभीर (स्वास्थ्य / सुरक्षा आपातकाल)', color: 'text-rose-700 bg-rose-50 border-rose-200' }
];

// Rich Seed Data for Initial Experience
export const SEED_CHALLENGES: ChallengeItem[] = [
  {
    id: 'c1a8d02e-9f4a-4e2b-8a71-678a10110001',
    trackingId: 'JH-2026-WTR-8821',
    title: 'Severe Arsenic and Fluoride Contamination in Deep Borewells across 4 Panchayats',
    description: 'Borewell water in Rajmahal and Mandro blocks shows dangerously high levels of fluoride (>3.5 mg/L) and trace arsenic, causing dental and skeletal fluorosis among school children and elders. Need a low-cost, decentralized filtration and biological adsorption system powered by solar energy that can be maintained locally by the Gram Panchayat.',
    domainId: 'water_management',
    severity: 'critical',
    estimatedAffectedPopulation: 4500,
    impactScope: 'panchayat',
    district: 'Sahibganj',
    block: 'Rajmahal',
    panchayat: 'Mangalhat',
    villageOrWard: 'Mangalhat Tola',
    landmarkAddress: 'Near Mangalhat Middle School, Rajmahal, Sahibganj, Jharkhand 816108',
    latitude: 25.0482,
    longitude: 87.8341,
    submitterRole: 'panchayat_representative',
    submitterName: 'Rameshwar Murmu (Mukhiya)',
    submitterPhone: '+91 94311 88210',
    submitterEmail: 'mangalat.mukhiya@jharkhand.gov.in',
    organizationName: 'Mangalhat Gram Panchayat',
    isPhoneVerified: true,
    isAnonymous: false,
    consentCommunitySharing: true,
    status: 'prototyping_in_progress',
    aiConfidenceScore: 0.96,
    aiThematicTags: ['water-purification', 'fluoride-removal', 'solar-filtration', 'tribal-health'],
    isDuplicate: false,
    assignedHeiName: 'BIT Mesra (Dept of Chemical Engineering)',
    assignedFacultyLead: 'Dr. Alok Kumar Sinha (Professor)',
    assignedStudentTeamName: 'Team Jal-Suraksha (4 B.Tech Chemical & Civil)',
    assignedIndustryName: 'Tata Steel Foundation (Water & CSR Cell)',
    endorsementsCount: 342,
    commentsCount: 14,
    viewsCount: 1890,
    attachments: [
      {
        id: 'att-1',
        type: 'image',
        fileName: 'borewell_water_test_sample.jpg',
        url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
        mimeType: 'image/jpeg',
        isPrimary: true
      },
      {
        id: 'att-2',
        type: 'audio',
        fileName: 'mukhiya_voice_explanation_hindi.mp3',
        url: 'https://actions.google.com/sounds/v1/water/rain_heavy.ogg',
        durationSeconds: 45,
        transcript: 'हमारे 4 पंचायतों में लगभग 4500 लोग इस पानी को पीने से दांत और हड्डियों की बीमारी से जूझ रहे हैं। हमें तुरंत कॉलेज और उद्योग का सहयोग चाहिए।'
      }
    ],
    timeline: [
      {
        id: 'tl-1',
        stage: 'submitted',
        title: 'Challenge Submitted by Mukhiya',
        description: 'Submission registered by Rameshwar Murmu with GPS coordinates and water lab report evidence.',
        actorName: 'Rameshwar Murmu',
        actorRole: 'Panchayat Mukhiya',
        timestamp: '2026-08-10T10:30:00Z'
      },
      {
        id: 'tl-2',
        stage: 'ai_categorized_deduped',
        title: 'AI Classification & Spatial Deduplication',
        description: 'AI classified under Water Resources & Drinking Water with 96% confidence. Verified unique within 15km radius.',
        actorName: 'AI Problem Engine',
        actorRole: 'Automated Microservice',
        timestamp: '2026-08-10T10:32:15Z'
      },
      {
        id: 'tl-3',
        stage: 'routed_to_university',
        title: 'Allocated to BIT Mesra Chemical Engineering',
        description: 'Matched with Water Filtration Research Laboratory at BIT Mesra.',
        actorName: 'DHTE University Portal',
        actorRole: 'Higher Education Cell',
        timestamp: '2026-08-12T14:20:00Z',
        metadata: { heiName: 'BIT Mesra' }
      },
      {
        id: 'tl-4',
        stage: 'team_assigned',
        title: 'Project Team Jal-Suraksha Constituted',
        description: 'Lead Faculty Dr. Alok Kumar Sinha and 4 undergraduate research scholars started pilot design.',
        actorName: 'Dr. Alok Kumar Sinha',
        actorRole: 'Faculty Lead, BIT Mesra',
        timestamp: '2026-08-15T11:00:00Z',
        metadata: { studentCount: 4 }
      },
      {
        id: 'tl-5',
        stage: 'industry_partner_linked',
        title: 'Tata Steel Foundation CSR Funding Sanctioned',
        description: 'Tata Steel Foundation sanctioned Rs. 4.5 Lakhs grant for fabricating 2 pilot bio-char adsorption units.',
        actorName: 'Sanjay Choudhary',
        actorRole: 'CSR Lead, Tata Steel',
        timestamp: '2026-08-20T16:45:00Z',
        metadata: { csrFundingLakhs: 4.5, industryName: 'Tata Steel Foundation' }
      },
      {
        id: 'tl-6',
        stage: 'prototyping_in_progress',
        title: 'Field Testing 1000L/day Pilot Plant at Mangalhat',
        description: 'The unit has been fabricated and installed at Mangalhat Middle School for 30-day efficacy testing.',
        actorName: 'Team Jal-Suraksha',
        actorRole: 'Student Innovators',
        timestamp: '2026-08-25T09:15:00Z'
      }
    ],
    createdAt: '2026-08-10T10:30:00Z',
    updatedAt: '2026-08-25T09:15:00Z'
  },
  {
    id: 'c2b9e13f-0a5b-5f3c-9b82-789b20220002',
    trackingId: 'JH-2026-AGR-4912',
    title: 'Post-Harvest Tomato & Green Vegetable Rotting due to Lack of Decentralized Solar Cold Storage',
    description: 'Farmers in Bero and Itki vegetable belts produce over 80 metric tonnes of tomatoes and cauliflower daily during peak season. Due to lack of cold chain infrastructure and high grid power tariffs, up to 35% of the produce spoils before reaching the wholesale market, forcing distress sales at Rs 2-3 per kg. Need a low-cost, phase-change-material (PCM) solar thermal cold storage room of 5-tonne capacity.',
    domainId: 'agriculture',
    severity: 'high',
    estimatedAffectedPopulation: 2800,
    impactScope: 'block',
    district: 'Ranchi',
    block: 'Bero',
    panchayat: 'Karonge',
    villageOrWard: 'Karonge Vegetable Cluster',
    landmarkAddress: 'Bero Weekly Haat Bazaar Road, Ranchi, Jharkhand 835202',
    latitude: 23.2798,
    longitude: 85.0062,
    submitterRole: 'community_ngo',
    submitterName: 'Sita Oraon (Kisan Self Help Group)',
    submitterPhone: '+91 98351 49120',
    organizationName: 'Bero Mahila Kisan Samuh',
    isPhoneVerified: true,
    isAnonymous: false,
    consentCommunitySharing: true,
    status: 'team_assigned',
    aiConfidenceScore: 0.94,
    aiThematicTags: ['solar-cold-storage', 'post-harvest-loss', 'farmer-income', 'pcm-refrigeration'],
    isDuplicate: false,
    assignedHeiName: 'Birsa Agricultural University (BAU) & NIT Jamshedpur',
    assignedFacultyLead: 'Dr. Manoj Soren & Prof. S. K. Mahata',
    assignedStudentTeamName: 'Agritech Innovators Ranchi',
    assignedIndustryName: 'Jharkhand State Livelihood Promotion Society (JSLPS)',
    endorsementsCount: 215,
    commentsCount: 9,
    viewsCount: 1420,
    attachments: [
      {
        id: 'att-3',
        type: 'image',
        fileName: 'vegetable_spoilage_field.jpg',
        url: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb22510?auto=format&fit=crop&w=800&q=80',
        isPrimary: true
      }
    ],
    timeline: [
      {
        id: 'tl-11',
        stage: 'submitted',
        title: 'Challenge Registered by SHG Federation',
        description: 'Uploaded by Sita Oraon representing 180 smallholder vegetable growers.',
        actorName: 'Sita Oraon',
        actorRole: 'SHG Lead',
        timestamp: '2026-08-14T08:00:00Z'
      },
      {
        id: 'tl-12',
        stage: 'ai_categorized_deduped',
        title: 'Categorized under Agriculture & Rural Livelihoods',
        description: 'Identified as urgent economic challenge with strong potential for multi-institutional engineering solution.',
        actorName: 'AI Classification Engine',
        actorRole: 'System',
        timestamp: '2026-08-14T08:05:00Z'
      },
      {
        id: 'tl-13',
        stage: 'routed_to_university',
        title: 'Allocated to BAU Ranchi & NIT Jamshedpur Joint Lab',
        description: 'Agro-engineering department selected for prototype development.',
        actorName: 'DHTE Innovation Desk',
        actorRole: 'DHTE Officer',
        timestamp: '2026-08-18T11:30:00Z'
      },
      {
        id: 'tl-14',
        stage: 'team_assigned',
        title: 'Multidisciplinary Student-Faculty Team Formed',
        description: '6 mechanical and agricultural engineering students assigned to build solar PCM cold box.',
        actorName: 'Prof. S. K. Mahata',
        actorRole: 'NIT Jamshedpur',
        timestamp: '2026-08-22T15:00:00Z'
      }
    ],
    createdAt: '2026-08-14T08:00:00Z',
    updatedAt: '2026-08-22T15:00:00Z'
  },
  {
    id: 'c3c0f24a-1b6c-6a4d-0c93-890c30330003',
    trackingId: 'JH-2026-EDU-3109',
    title: 'Lack of Offline-Capable Vernacular (Santali / Ho / Mundari) Interactive STEM Labs in Remote Tribal High Schools',
    description: 'In Dumka and Pakur tribal residential high schools (KGBV and Eklavya Vidyalayas), high-speed internet is unavailable and primary teaching is in Hindi while students speak Santali (Ol Chiki script). Students struggle with physics and mathematics concepts. Need an offline, Raspberry-Pi powered local Wi-Fi intranet server with gamified bilingual simulations and voice explanations.',
    domainId: 'education',
    severity: 'high',
    estimatedAffectedPopulation: 1200,
    impactScope: 'block',
    district: 'Dumka',
    block: 'Shikaripara',
    panchayat: 'Bennagaria',
    villageOrWard: 'KGBV Shikaripara Campus',
    landmarkAddress: 'Kasturba Gandhi Balika Vidyalaya, Shikaripara, Dumka, Jharkhand 816118',
    latitude: 24.2389,
    longitude: 87.5218,
    submitterRole: 'citizen',
    submitterName: 'Sunita Marandi (Guest Teacher)',
    submitterPhone: '+91 94701 31090',
    isPhoneVerified: true,
    isAnonymous: false,
    consentCommunitySharing: true,
    status: 'routed_to_university',
    aiConfidenceScore: 0.98,
    aiThematicTags: ['vernacular-education', 'edtech', 'offline-intranet', 'tribal-stem'],
    isDuplicate: false,
    assignedHeiName: 'IIT (ISM) Dhanbad (Dept of Computer Science & Humanities)',
    assignedFacultyLead: 'Dr. Chiranjeev Kumar',
    endorsementsCount: 189,
    commentsCount: 6,
    viewsCount: 970,
    attachments: [
      {
        id: 'att-4',
        type: 'image',
        fileName: 'classroom_tribal_school.jpg',
        url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
        isPrimary: true
      }
    ],
    timeline: [
      {
        id: 'tl-21',
        stage: 'submitted',
        title: 'Challenge Registered by Teacher',
        description: 'Detailed need for Ol Chiki bilingual digital pedagogy uploaded.',
        actorName: 'Sunita Marandi',
        actorRole: 'Teacher',
        timestamp: '2026-08-16T14:10:00Z'
      },
      {
        id: 'tl-22',
        stage: 'ai_categorized_deduped',
        title: 'Categorized under Smart Education & Skill Development',
        description: 'Auto-tagged for EdTech and Tribal Pedagogy.',
        actorName: 'AI Classification Engine',
        actorRole: 'System',
        timestamp: '2026-08-16T14:12:00Z'
      },
      {
        id: 'tl-23',
        stage: 'routed_to_university',
        title: 'Allocated to IIT (ISM) Dhanbad',
        description: 'CSE and Educational Technology Innovation Cell assigned to curate offline RasPi digital kit.',
        actorName: 'DHTE Portal Admin',
        actorRole: 'DHTE Officer',
        timestamp: '2026-08-21T10:00:00Z'
      }
    ],
    createdAt: '2026-08-16T14:10:00Z',
    updatedAt: '2026-08-21T10:00:00Z'
  },
  {
    id: 'c4d1a35b-2c7d-7b5e-1da4-901d40440004',
    trackingId: 'JH-2026-ENE-7215',
    title: 'Frequent Elephant-Human Conflict along Forest Margins in Latehar - Need IoT Seismic & Acoustic Early Warning System',
    description: 'Elephants migrating through the Palamau Tiger Reserve corridor often enter villages in Latehar during night-time, destroying mud houses and standing paddy crops. Forest sirens require manual observation. Need an autonomous geophone (seismic ground vibration) + thermal camera alert system that sends automated SMS alerts to villagers and forest guards when a herd is 500m away.',
    domainId: 'environment_forest',
    severity: 'critical',
    estimatedAffectedPopulation: 6000,
    impactScope: 'district',
    district: 'Latehar',
    block: 'Barwadih',
    panchayat: 'Mahuadanr Border',
    villageOrWard: 'Kechki Forest Fringe',
    landmarkAddress: 'Near Betla National Park Gate 2, Latehar, Jharkhand 822126',
    latitude: 23.8821,
    longitude: 84.1843,
    submitterRole: 'government_department',
    submitterName: 'Anand Prakash Singh (Range Forest Officer)',
    submitterPhone: '+91 94317 72150',
    organizationName: 'Jharkhand Forest Department (Latehar Division)',
    isPhoneVerified: true,
    isAnonymous: false,
    consentCommunitySharing: true,
    status: 'industry_partner_linked',
    aiConfidenceScore: 0.97,
    aiThematicTags: ['wildlife-conflict', 'seismic-iot-sensors', 'early-warning-system', 'forest-protection'],
    isDuplicate: false,
    assignedHeiName: 'BIT Sindri & Ranchi University (Dept of Electronics)',
    assignedFacultyLead: 'Dr. Pankaj Rai',
    assignedStudentTeamName: 'Team Van-Rakshak (6 Students)',
    assignedIndustryName: 'Coal India Innovation Cell (CCL Ranchi)',
    endorsementsCount: 428,
    commentsCount: 18,
    viewsCount: 2410,
    attachments: [
      {
        id: 'att-5',
        type: 'image',
        fileName: 'elephant_corridor_latehar.jpg',
        url: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80',
        isPrimary: true
      }
    ],
    timeline: [
      {
        id: 'tl-31',
        stage: 'submitted',
        title: 'Challenge Registered by Forest Dept Officer',
        description: 'Range Forest Officer submitted coordinates of vulnerable corridors.',
        actorName: 'Anand Prakash Singh',
        actorRole: 'Forest Officer',
        timestamp: '2026-08-01T09:00:00Z'
      },
      {
        id: 'tl-32',
        stage: 'ai_categorized_deduped',
        title: 'Classified under Environment & Wildlife Protection',
        description: 'Prioritized as Critical Safety Emergency.',
        actorName: 'AI Engine',
        actorRole: 'System',
        timestamp: '2026-08-01T09:03:00Z'
      },
      {
        id: 'tl-33',
        stage: 'routed_to_university',
        title: 'Allocated to BIT Sindri IoT Lab',
        description: 'Electronics & Embedded Systems team tasked with prototype design.',
        actorName: 'DHTE',
        actorRole: 'System',
        timestamp: '2026-08-03T11:00:00Z'
      },
      {
        id: 'tl-34',
        stage: 'team_assigned',
        title: 'Team Van-Rakshak Formed',
        description: 'Sensor array prototyping initialized with geophones and ESP32 mesh radios.',
        actorName: 'Dr. Pankaj Rai',
        actorRole: 'BIT Sindri',
        timestamp: '2026-08-07T14:30:00Z'
      },
      {
        id: 'tl-35',
        stage: 'industry_partner_linked',
        title: 'Coal India (CCL) Sanctioned Rs 6.0 Lakhs CSR',
        description: 'CCL CSR Cell provided grant for 10 field units and solar charging towers.',
        actorName: 'CCL CSR Director',
        actorRole: 'Industry Partner',
        timestamp: '2026-08-19T10:00:00Z'
      }
    ],
    createdAt: '2026-08-01T09:00:00Z',
    updatedAt: '2026-08-19T10:00:00Z'
  },
  {
    id: 'c5e2b46c-3d8e-8c6f-2eb5-012e50550005',
    trackingId: 'JH-2026-INF-1084',
    title: 'Washed-Out Bamboo Footbridge Cutting Off 3 Tribal Hamlets during Monsoons over Koel Tributary',
    description: 'Every monsoon, the temporary wooden/bamboo log bridge over the Koel tributary gets washed away, cutting off 3 tribal villages (Palkot block) from the main healthcare sub-center and high school for over 3 months. Sick patients have to be carried on cots across fast-flowing rivers. Need a low-cost, modular prefabricated suspension or pedestrian cable bridge design utilizing local stone masonry abutments.',
    domainId: 'infrastructure',
    severity: 'critical',
    estimatedAffectedPopulation: 1850,
    impactScope: 'panchayat',
    district: 'Gumla',
    block: 'Palkot',
    panchayat: 'Bagima',
    villageOrWard: 'Bagima - Dahu Tola',
    landmarkAddress: 'Koel River Crossing, Bagima, Gumla, Jharkhand 835220',
    latitude: 22.8711,
    longitude: 84.6189,
    submitterRole: 'citizen',
    submitterName: 'Birsa Bhagat',
    submitterPhone: '+91 94709 10840',
    isPhoneVerified: true,
    isAnonymous: false,
    consentCommunitySharing: true,
    status: 'submitted',
    aiConfidenceScore: 0.95,
    aiThematicTags: ['rural-bridge', 'monsoon-isolation', 'tribal-connectivity', 'modular-suspension-bridge'],
    isDuplicate: false,
    endorsementsCount: 312,
    commentsCount: 7,
    viewsCount: 1650,
    attachments: [
      {
        id: 'att-6',
        type: 'image',
        fileName: 'broken_river_crossing.jpg',
        url: 'https://images.unsplash.com/photo-1545641203-7d072a14e3b2?auto=format&fit=crop&w=800&q=80',
        isPrimary: true
      }
    ],
    timeline: [
      {
        id: 'tl-41',
        stage: 'submitted',
        title: 'Challenge Registered with Geo-Tagged Location',
        description: 'Birsa Bhagat submitted photos and exact river coordinates.',
        actorName: 'Birsa Bhagat',
        actorRole: 'Citizen Submitter',
        timestamp: '2026-08-26T16:20:00Z'
      }
    ],
    createdAt: '2026-08-26T16:20:00Z',
    updatedAt: '2026-08-26T16:20:00Z'
  },
  {
    id: 'c6f3c57d-4e9f-9d7a-3fc6-123f60660006',
    trackingId: 'JH-2026-HLT-9540',
    title: 'High Prevalence of Sickle Cell Anemia in Tribal Belt - Need Portable Point-of-Care Microfluidic Diagnostic Strips',
    description: 'In Khunti and West Singhbhum districts, sickle cell trait affects over 18% of tribal youth, but confirmation currently requires transporting blood samples 70 km to Ranchi for HPLC tests, leading to weeks of delay in hydroxyurea therapy. Need an ultra-low-cost, battery-powered paper microfluidic or smartphone optical test that gives sickle turbidity results in under 5 minutes at village Anganwadi centers.',
    domainId: 'healthcare',
    severity: 'critical',
    estimatedAffectedPopulation: 12000,
    impactScope: 'district',
    district: 'Khunti',
    block: 'Murhu',
    panchayat: 'Burju',
    villageOrWard: 'Burju Health Sub-Center',
    landmarkAddress: 'Primary Health Sub-Center, Murhu-Burju Road, Khunti, Jharkhand 835216',
    latitude: 23.0112,
    longitude: 85.3401,
    submitterRole: 'panchayat_representative',
    submitterName: 'Mukhiya Sushila Horo',
    submitterPhone: '+91 94313 95400',
    organizationName: 'Burju Gram Panchayat',
    isPhoneVerified: true,
    isAnonymous: false,
    consentCommunitySharing: true,
    status: 'resolved_and_impact_verified',
    aiConfidenceScore: 0.99,
    aiThematicTags: ['sickle-cell-anemia', 'point-of-care-diagnostics', 'tribal-healthcare', 'paper-microfluidics'],
    isDuplicate: false,
    assignedHeiName: 'RIMS Ranchi & BIT Mesra (Bioengineering Dept)',
    assignedFacultyLead: 'Dr. Sneha Roy & Dr. Manoj Kumar',
    assignedStudentTeamName: 'BioCare Innovators',
    assignedIndustryName: 'Mylan Labs / Viatris CSR & NHM Jharkhand',
    endorsementsCount: 520,
    commentsCount: 22,
    viewsCount: 3890,
    resolutionSummary: 'Deployed 150 portable optical smartphone diagnostic kits across 18 Anganwadi centers in Khunti. Over 3,400 school students screened, with 280 diagnosed early and initiated on nutritional care and medication.',
    resolvedAt: '2026-08-20T12:00:00Z',
    citizenSatisfactionRating: 5,
    citizenFeedbackText: 'हमारे बच्चों की जांच अब गांव में ही 5 मिनट में हो रही है। समय पर दवा मिलने से बच्चों की तबीयत में बहुत सुधार है। विश्वविद्यालय और सरकार का धन्यवाद।',
    attachments: [
      {
        id: 'att-7',
        type: 'image',
        fileName: 'sickle_cell_screening_camp.jpg',
        url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
        isPrimary: true
      }
    ],
    timeline: [
      {
        id: 'tl-51',
        stage: 'submitted',
        title: 'Problem Submitted by Mukhiya',
        description: 'Report on tribal child health uploaded.',
        actorName: 'Sushila Horo',
        actorRole: 'Mukhiya',
        timestamp: '2026-06-10T10:00:00Z'
      },
      {
        id: 'tl-52',
        stage: 'ai_categorized_deduped',
        title: 'Classified under Healthcare & Nutrition',
        description: 'Flagged as High Priority Tribal Health Initiative.',
        actorName: 'AI Engine',
        actorRole: 'System',
        timestamp: '2026-06-10T10:05:00Z'
      },
      {
        id: 'tl-53',
        stage: 'routed_to_university',
        title: 'Allocated to RIMS Ranchi + BIT Mesra Bioengineering',
        description: 'Joint clinical and engineering team formed.',
        actorName: 'DHTE',
        actorRole: 'System',
        timestamp: '2026-06-15T11:00:00Z'
      },
      {
        id: 'tl-54',
        stage: 'team_assigned',
        title: 'BioCare Innovators Team Formed',
        description: 'Design of paper strip microfluidic sensor validated in lab.',
        actorName: 'Dr. Sneha Roy',
        actorRole: 'Faculty Lead',
        timestamp: '2026-06-25T14:00:00Z'
      },
      {
        id: 'tl-55',
        stage: 'industry_partner_linked',
        title: 'CSR Diagnostic Manufacturing Partner Linked',
        description: 'Fabrication of 500 test cassettes supported under CSR.',
        actorName: 'CSR Director',
        actorRole: 'Industry Lead',
        timestamp: '2026-07-10T16:00:00Z'
      },
      {
        id: 'tl-56',
        stage: 'prototyping_in_progress',
        title: 'Field Validation Camp at Burju Village',
        description: 'Clinical correlation showed 97.4% accuracy compared to gold standard HPLC.',
        actorName: 'Team BioCare',
        actorRole: 'Research Scholars',
        timestamp: '2026-07-28T10:00:00Z'
      },
      {
        id: 'tl-57',
        stage: 'resolved_and_impact_verified',
        title: 'Full Deployment & Community Impact Certified',
        description: 'Successfully deployed across 18 centers. 3,400+ children screened. Mukhiya and Civil Surgeon certified outcome.',
        actorName: 'Sushila Horo & District Civil Surgeon',
        actorRole: 'Community & Health Dept',
        timestamp: '2026-08-20T12:00:00Z'
      }
    ],
    createdAt: '2026-06-10T10:00:00Z',
    updatedAt: '2026-08-20T12:00:00Z'
  }
];

// Bilingual UI Dictionary
export const I18N_DICTIONARY = {
  en: {
    portalTitle: 'Jharkhand Societal Innovation Portal',
    portalSubtitle: 'Department of Higher & Technical Education, Government of Jharkhand',
    citizenModuleTitle: 'Citizen Engagement Module',
    submitChallengeBtn: 'Submit a Community Challenge',
    trackStatusBtn: 'Track Problem Status',
    exploreFeedBtn: 'Explore Community Challenges',
    mySubmissionsBtn: 'My Submissions',
    viewApiDocsBtn: 'Module Integration Specs',
    
    heroTitle: 'Transforming Grassroots Challenges into University & Industry Innovations',
    heroTagline: 'Submit your village or town problem with photos, GPS location, and voice notes. Higher Education Institutions (HEIs) and Industry Partners across Jharkhand will build and fund practical engineering solutions.',
    
    searchPlaceholder: 'Search challenges by problem title, keyword, or village...',
    allDistricts: 'All 24 Districts',
    allDomains: 'All Thematic Sectors',
    allStatus: 'All Lifecycle Stages',
    allSeverities: 'All Severity Levels',
    
    // Stats
    statTotalSubmitted: 'Total Challenges Submitted',
    statActiveProjects: 'Active in HEI Labs & Teams',
    statResolvedImpact: 'Solutions Deployed in Field',
    statDistrictsCovered: 'Districts Engaged',
    statCommunityUpvotes: 'Community Endorsements',
    
    // Steps
    step1Title: 'Problem Details',
    step1Subtitle: 'Define the challenge and select thematic domain',
    step2Title: 'Geo-Tag Location',
    step2Subtitle: 'Pin GPS location on Jharkhand map & select block',
    step3Title: 'Multimedia Evidence',
    step3Subtitle: 'Upload photos, videos & record vernacular voice note',
    step4Title: 'Submitter Identity',
    step4Subtitle: 'Select submitter role and verify phone / OTP',
    
    endorseAction: 'I am also facing this issue (+1)',
    endorsedAction: 'You endorsed this issue (+1)',
    stageTrackerTitle: '7-Stage Problem Solving Lifecycle',
    discussionTitle: 'Clarification & Field Dialogue Thread',
    backToHome: 'Back to Home',
    printReceipt: 'Print / Save Receipt',
    shareChallenge: 'Share Challenge'
  },
  hi: {
    portalTitle: 'झारखंड सामाजिक नवाचार सहयोग पोर्टल',
    portalSubtitle: 'उच्च एवं तकनीकी शिक्षा विभाग, झारखंड सरकार',
    citizenModuleTitle: 'नागरिक सहभागिता मॉड्यूल (Citizen Engagement)',
    submitChallengeBtn: 'सामुदायिक समस्या दर्ज करें',
    trackStatusBtn: 'समस्या की स्थिति ट्रैक करें',
    exploreFeedBtn: 'सामुदायिक चुनौतियाँ देखें',
    mySubmissionsBtn: 'मेरी दर्ज समस्याएँ',
    viewApiDocsBtn: 'मॉड्यूल एकीकरण विनिर्देश',
    
    heroTitle: 'ग्रामीण और शहरी समस्याओं को विश्वविद्यालय और उद्योग द्वारा समाधान में बदलें',
    heroTagline: 'अपने गांव या शहर की समस्या फोटो, जीपीएस लोकेशन और आवाज संदेश (वॉइस नोट) के साथ दर्ज करें। झारखंड के उच्च शिक्षण संस्थान (HEIs) और उद्योग साझीदार इसका तकनीकी समाधान बनाएंगे।',
    
    searchPlaceholder: 'समस्या का नाम, कीवर्ड या गांव के नाम से खोजें...',
    allDistricts: 'सभी 24 जिले',
    allDomains: 'सभी विषय क्षेत्र',
    allStatus: 'सभी चरण',
    allSeverities: 'सभी गंभीरता स्तर',
    
    // Stats
    statTotalSubmitted: 'कुल दर्ज चुनौतियाँ',
    statActiveProjects: 'विश्वविद्यालयों में सक्रिय परियोजनाएं',
    statResolvedImpact: 'जमीन पर लागू समाधान',
    statDistrictsCovered: 'शामिल जिले',
    statCommunityUpvotes: 'सामुदायिक समर्थन (+1)',
    
    // Steps
    step1Title: 'समस्या विवरण',
    step1Subtitle: 'समस्या का नाम और विषय क्षेत्र चुनें',
    step2Title: 'स्थान व जीपीएस टैगिंग',
    step2Subtitle: 'झारखंड मानचित्र पर पिन करें व प्रखंड चुनें',
    step3Title: 'फोटो, वीडियो व वॉइस नोट',
    step3Subtitle: 'तस्वीरें जोड़ें व बोलकर अपनी आवाज में बताएं',
    step4Title: 'पहचान व सत्यापन',
    step4Subtitle: 'नागरिक / पंचायत भूमिका चुनें व सत्यापित करें',
    
    endorseAction: 'मैं भी इस समस्या से पीड़ित हूँ (+1)',
    endorsedAction: 'आपने समर्थन दिया है (+1)',
    stageTrackerTitle: '7-चरणीय समाधान जीवन चक्र (Lifecycle)',
    discussionTitle: 'नागरिक-विश्वविद्यालय स्पष्टीकरण संवाद',
    backToHome: 'मुख्य पृष्ठ पर लौटें',
    printReceipt: 'रसीद प्रिंट / डाउनलोड करें',
    shareChallenge: 'समस्या साझा करें'
  }
};
