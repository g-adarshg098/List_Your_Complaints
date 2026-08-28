import { IndustryPartner, Project } from '@/types';

export interface MatchScoreDetails {
  totalScore: number;
  domainScore: number;
  expertiseScore: number;
  supportScore: number;
  locationScore: number;
  budgetScore: number;
  reasons: string[];
}

export function calculateProjectMatch(partner: IndustryPartner, project: Project): MatchScoreDetails {
  const reasons: string[] = [];

  // 1. Domain Alignment (Weight: 30%)
  let domainScore = 0;
  const projectDomainLower = project.problemDomain.toLowerCase();
  const domainMatched = partner.preferredProjectDomains.some(d => 
    projectDomainLower.includes(d.toLowerCase()) || d.toLowerCase().includes(projectDomainLower)
  ) || partner.industryDomain.toLowerCase().includes(projectDomainLower);

  if (domainMatched) {
    domainScore = 30;
    reasons.push(`Strong alignment with company's core focus on ${project.problemDomain}`);
  } else if (partner.csrFocusAreas.some(csr => projectDomainLower.includes(csr.toLowerCase()))) {
    domainScore = 24;
    reasons.push(`Direct match with your Corporate CSR priorities`);
  } else {
    domainScore = 12;
  }

  // 2. Technical Expertise Alignment (Weight: 25%)
  let expertiseScore = 0;
  const techMatches = project.technologiesUsed.filter(tech => 
    partner.areasOfExpertise.some(exp => exp.toLowerCase().includes(tech.toLowerCase()) || tech.toLowerCase().includes(exp.toLowerCase()))
  );
  if (techMatches.length >= 2) {
    expertiseScore = 25;
    reasons.push(`Overlapping technical competencies in ${techMatches.slice(0, 2).join(', ')}`);
  } else if (techMatches.length === 1) {
    expertiseScore = 18;
    reasons.push(`Matching technical capability in ${techMatches[0]}`);
  } else {
    expertiseScore = 10;
  }

  // 3. Required Support Types vs Available Resources (Weight: 20%)
  let supportScore = 0;
  const supportMatches = project.requiredSupportTypes.filter(req => 
    partner.availableResources.some(res => res.toLowerCase().includes(req.toLowerCase()) || req.toLowerCase().includes(res.toLowerCase()))
  );
  if (supportMatches.length >= 2) {
    supportScore = 20;
    reasons.push(`Company possesses capabilities to provide ${supportMatches.join(' and ')}`);
  } else if (supportMatches.length === 1) {
    supportScore = 14;
    reasons.push(`Able to fulfill critical need: ${supportMatches[0]}`);
  } else {
    supportScore = 8;
  }

  // 4. Geographic Alignment (Weight: 15%)
  let locationScore = 0;
  if (project.universityState.toLowerCase() === partner.headquartersState.toLowerCase()) {
    locationScore = 15;
    reasons.push(`Same state deployment feasibility in ${partner.headquartersState}`);
  } else {
    locationScore = 9;
    reasons.push(`Regional pan-India deployment model`);
  }

  // 5. Funding Ticket Fit (Weight: 10%)
  let budgetScore = 0;
  const remainingCsr = partner.annualCsrBudgetInr - partner.allocatedCsrBudgetInr;
  if (remainingCsr >= project.fundingRequiredInr) {
    budgetScore = 10;
    reasons.push(`Project funding requirement is well within current unallocated CSR budget`);
  } else {
    budgetScore = 6;
  }

  const totalScore = Math.min(99, Math.max(50, domainScore + expertiseScore + supportScore + locationScore + budgetScore));

  return {
    totalScore,
    domainScore,
    expertiseScore,
    supportScore,
    locationScore,
    budgetScore,
    reasons
  };
}
