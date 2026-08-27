// ==============================================================================
// JHARKHAND SOCIETAL INNOVATION COLLABORATION PORTAL - Data Store
// Robust store supporting both Server-Side (API routes) and Client-Side operations
// ==============================================================================

import { SEED_CHALLENGES, JHARKHAND_DISTRICTS, THEMATIC_DOMAINS } from './constants';
import { 
  ChallengeItem, 
  ChallengeSubmissionInput, 
  FilterOptions, 
  CommentItem, 
  TimelineEvent, 
  ChallengeStatus 
} from './types';
import { createChallengeSubmittedEvent, dispatchChallengeEvent } from './events';

// Global in-memory cache for the server process
declare global {
  var __JHARKHAND_CHALLENGES_STORE: ChallengeItem[] | undefined;
  var __JHARKHAND_COMMENTS_STORE: CommentItem[] | undefined;
  var __JHARKHAND_ENDORSEMENTS_STORE: Set<string> | undefined;
}

function initializeStores() {
  if (!global.__JHARKHAND_CHALLENGES_STORE) {
    global.__JHARKHAND_CHALLENGES_STORE = JSON.parse(JSON.stringify(SEED_CHALLENGES));
  }
  if (!global.__JHARKHAND_COMMENTS_STORE) {
    global.__JHARKHAND_COMMENTS_STORE = [
      {
        id: 'comm-1',
        challengeId: 'c1a8d02e-9f4a-4e2b-8a71-678a10110001',
        authorName: 'Dr. Alok Kumar Sinha',
        authorRole: 'university_faculty',
        authorOrg: 'BIT Mesra Chemical Engg',
        text: 'Our student team visited the Mangalhat Middle School site yesterday. The groundwater sample has 3.8 mg/L fluoride. We have calibrated the pilot biochar adsorption unit to reduce it below 0.5 mg/L.',
        isOfficialClarification: true,
        createdAt: '2026-08-22T14:30:00Z'
      },
      {
        id: 'comm-2',
        challengeId: 'c1a8d02e-9f4a-4e2b-8a71-678a10110001',
        authorName: 'Rameshwar Murmu (Mukhiya)',
        authorRole: 'citizen_submitter',
        authorOrg: 'Mangalhat Gram Panchayat',
        text: 'धन्यवाद सर। ग्राम सभा ने स्कूल के बगल में सोलर पैनल लगाने के लिए जगह चिन्हित कर दी है। ग्रामीण बहुत खुश हैं।',
        isOfficialClarification: false,
        createdAt: '2026-08-23T10:15:00Z'
      },
      {
        id: 'comm-3',
        challengeId: 'c2b9e13f-0a5b-5f3c-9b82-789b20220002',
        authorName: 'Prof. S. K. Mahata',
        authorRole: 'university_faculty',
        authorOrg: 'NIT Jamshedpur',
        text: 'We are designing a 5-tonne phase change material chamber that maintains 10°C to 12°C for 48 hours without grid power. Can the SHG provide local roof space at the Bero haat bazaar?',
        isOfficialClarification: true,
        createdAt: '2026-08-23T16:00:00Z'
      }
    ];
  }
  if (!global.__JHARKHAND_ENDORSEMENTS_STORE) {
    global.__JHARKHAND_ENDORSEMENTS_STORE = new Set<string>();
  }
}

initializeStores();

function generateTrackingId(domainId: string): string {
  const domainPrefixMap: Record<string, string> = {
    water_management: 'WTR',
    agriculture: 'AGR',
    healthcare: 'HLT',
    education: 'EDU',
    infrastructure: 'INF',
    clean_energy: 'ENE',
    environment_forest: 'ENV',
    sanitation: 'SAN',
    tribal_crafts: 'TRB',
    public_services: 'GOV'
  };
  const prefix = domainPrefixMap[domainId] || 'SOC';
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `JH-${year}-${prefix}-${randomNum}`;
}

export async function getAllChallenges(filters?: FilterOptions): Promise<ChallengeItem[]> {
  initializeStores();
  let items = [...(global.__JHARKHAND_CHALLENGES_STORE || [])];

  if (!filters) return items;

  if (filters.search) {
    const q = filters.search.toLowerCase();
    items = items.filter(
      item =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.trackingId.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        (item.block && item.block.toLowerCase().includes(q)) ||
        (item.villageOrWard && item.villageOrWard.toLowerCase().includes(q)) ||
        (item.submitterName && item.submitterName.toLowerCase().includes(q))
    );
  }

  if (filters.district && filters.district !== 'all') {
    items = items.filter(item => item.district.toLowerCase() === filters.district?.toLowerCase());
  }

  if (filters.domainId && filters.domainId !== 'all') {
    items = items.filter(item => item.domainId === filters.domainId);
  }

  if (filters.status && filters.status !== 'all') {
    items = items.filter(item => item.status === filters.status);
  }

  if (filters.severity && filters.severity !== 'all') {
    items = items.filter(item => item.severity === filters.severity);
  }

  if (filters.submitterRole && filters.submitterRole !== 'all') {
    items = items.filter(item => item.submitterRole === filters.submitterRole);
  }

  // Sort
  if (filters.sortBy === 'most_endorsed') {
    items.sort((a, b) => b.endorsementsCount - a.endorsementsCount);
  } else if (filters.sortBy === 'affected_population') {
    items.sort((a, b) => b.estimatedAffectedPopulation - a.estimatedAffectedPopulation);
  } else if (filters.sortBy === 'severity') {
    const weight = { critical: 4, high: 3, medium: 2, low: 1 };
    items.sort((a, b) => weight[b.severity] - weight[a.severity]);
  } else {
    // Default newest
    items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return items;
}

export async function getChallengeById(idOrTrackingId: string): Promise<ChallengeItem | null> {
  initializeStores();
  const list = global.__JHARKHAND_CHALLENGES_STORE || [];
  const found = list.find(
    c => c.id === idOrTrackingId || c.trackingId.toLowerCase() === idOrTrackingId.toLowerCase()
  );
  return found || null;
}

export async function createNewChallenge(input: ChallengeSubmissionInput): Promise<ChallengeItem> {
  initializeStores();
  
  const id = `c_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  const trackingId = generateTrackingId(input.domainId);
  const now = new Date().toISOString();

  // Initial timeline event
  const initialTimeline: TimelineEvent[] = [
    {
      id: `tl_${Date.now()}`,
      stage: 'submitted',
      title: 'Challenge Registered with Geo-Tagged Location & Multimedia',
      titleHi: 'चुनौती भू-स्थानिक जीपीएस और मल्टीमीडिया साक्ष्य के साथ दर्ज',
      description: `Submission registered by ${input.isAnonymous ? 'Verified Citizen (Anonymous)' : input.submitterName} from ${input.district} district.`,
      descriptionHi: `${input.district} जिले से नागरिक द्वारा चुनौती सफलतापूर्वक पंजीकृत की गई।`,
      actorName: input.isAnonymous ? 'Citizen Submitter' : input.submitterName,
      actorRole: input.submitterRole,
      timestamp: now
    }
  ];

  const newChallenge: ChallengeItem = {
    id,
    trackingId,
    title: input.title,
    description: input.description,
    domainId: input.domainId,
    severity: input.severity,
    estimatedAffectedPopulation: input.estimatedAffectedPopulation || 50,
    impactScope: input.impactScope || 'village',
    district: input.district,
    block: input.block,
    panchayat: input.panchayat,
    villageOrWard: input.villageOrWard,
    landmarkAddress: input.landmarkAddress,
    latitude: input.latitude,
    longitude: input.longitude,
    submitterRole: input.submitterRole,
    submitterName: input.submitterName,
    submitterPhone: input.submitterPhone,
    submitterEmail: input.submitterEmail,
    organizationName: input.organizationName,
    isPhoneVerified: true,
    isAnonymous: input.isAnonymous,
    consentCommunitySharing: input.consentCommunitySharing,
    status: 'submitted',
    aiConfidenceScore: 0.95,
    aiThematicTags: [input.domainId, input.district.toLowerCase()],
    endorsementsCount: 1,
    commentsCount: 0,
    viewsCount: 1,
    attachments: input.attachments || [],
    timeline: initialTimeline,
    createdAt: now,
    updatedAt: now
  };

  global.__JHARKHAND_CHALLENGES_STORE = [newChallenge, ...(global.__JHARKHAND_CHALLENGES_STORE || [])];

  // Dispatch integration event to Module 2 & 7
  const integrationEvent = createChallengeSubmittedEvent(newChallenge);
  await dispatchChallengeEvent(integrationEvent);

  return newChallenge;
}

export async function toggleChallengeEndorsement(
  challengeId: string, 
  userIdentifier: string
): Promise<{ endorsementsCount: number; isEndorsed: boolean }> {
  initializeStores();
  const store = global.__JHARKHAND_CHALLENGES_STORE || [];
  const challenge = store.find(c => c.id === challengeId);

  if (!challenge) {
    throw new Error('Challenge not found');
  }

  const key = `${challengeId}:${userIdentifier}`;
  const endorsementsSet = global.__JHARKHAND_ENDORSEMENTS_STORE || new Set<string>();

  let isEndorsed = false;
  if (endorsementsSet.has(key)) {
    endorsementsSet.delete(key);
    challenge.endorsementsCount = Math.max(1, challenge.endorsementsCount - 1);
    isEndorsed = false;
  } else {
    endorsementsSet.add(key);
    challenge.endorsementsCount += 1;
    isEndorsed = true;
  }

  challenge.updatedAt = new Date().toISOString();
  return { endorsementsCount: challenge.endorsementsCount, isEndorsed };
}

export async function getChallengeComments(challengeId: string): Promise<CommentItem[]> {
  initializeStores();
  const allComments = global.__JHARKHAND_COMMENTS_STORE || [];
  return allComments
    .filter(c => c.challengeId === challengeId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export async function addChallengeComment(
  challengeId: string,
  data: {
    authorName: string;
    authorRole: CommentItem['authorRole'];
    authorOrg?: string;
    text: string;
    isOfficialClarification?: boolean;
  }
): Promise<CommentItem> {
  initializeStores();
  const comment: CommentItem = {
    id: `comm_${Date.now()}`,
    challengeId,
    authorName: data.authorName,
    authorRole: data.authorRole,
    authorOrg: data.authorOrg,
    text: data.text,
    isOfficialClarification: data.isOfficialClarification || false,
    createdAt: new Date().toISOString()
  };

  global.__JHARKHAND_COMMENTS_STORE = [...(global.__JHARKHAND_COMMENTS_STORE || []), comment];

  // Increment comments count on challenge
  const challenge = (global.__JHARKHAND_CHALLENGES_STORE || []).find(c => c.id === challengeId);
  if (challenge) {
    challenge.commentsCount = (challenge.commentsCount || 0) + 1;
  }

  return comment;
}

export async function submitChallengeFeedback(
  challengeId: string,
  rating: number,
  feedbackText: string
): Promise<ChallengeItem> {
  initializeStores();
  const challenge = (global.__JHARKHAND_CHALLENGES_STORE || []).find(c => c.id === challengeId);
  if (!challenge) throw new Error('Challenge not found');

  challenge.citizenSatisfactionRating = rating;
  challenge.citizenFeedbackText = feedbackText;
  challenge.updatedAt = new Date().toISOString();

  return challenge;
}

export async function getPortalStats() {
  initializeStores();
  const list = global.__JHARKHAND_CHALLENGES_STORE || [];
  const total = list.length;
  const resolved = list.filter(c => c.status === 'resolved_and_impact_verified').length;
  const activeInHei = list.filter(
    c => ['routed_to_university', 'team_assigned', 'industry_partner_linked', 'prototyping_in_progress'].includes(c.status)
  ).length;
  const districts = new Set(list.map(c => c.district)).size;
  const totalEndorsements = list.reduce((acc, curr) => acc + (curr.endorsementsCount || 1), 0);

  return {
    totalChallenges: total,
    resolvedChallenges: resolved,
    activeInHei,
    districtsCovered: districts,
    totalEndorsements,
    totalDistrictsInJharkhand: 24
  };
}
