export type Language = 'ku' | 'en';

export interface ServiceItem {
  id: string;
  titleKu: string;
  titleEn: string;
  descriptionKu: string;
  descriptionEn: string;
  iconName: string;
  badgeKu: string;
  badgeEn: string;
  featuresKu: string[];
  featuresEn: string[];
  techStack: string[];
}

export interface PortfolioProject {
  id: string;
  titleKu: string;
  titleEn: string;
  category: 'prototypes' | 'architectural' | 'industrial' | 'figures';
  categoryLabelKu: string;
  categoryLabelEn: string;
  clientKu: string;
  clientEn: string;
  descriptionKu: string;
  descriptionEn: string;
  image: string;
  tags: string[];
  metricsKu: string;
  metricsEn: string;
  detailsKu: string[];
  detailsEn: string[];
}

export interface Print3DQuoteSelection {
  technology?: 'fdm' | 'sla' | 'sls';
  material: 'PLA' | 'PETG' | 'ABS' | 'SLA_Resin' | 'CarbonFiber';
  estimatedGramWeight: number;
  infillPercentage: number;
  layerHeightMm: number;
  finishOption: 'standard' | 'sanded' | 'painted' | 'electroplated';
  quantity: number;
  urgentService?: boolean;
}

export interface Print3DQuoteResult {
  estimatedUSD: number;
  estimatedIQD: string;
  estimatedHours: string;
  gramWeight: number;
}


export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface PricingPlan {
  id: string;
  nameKu: string;
  nameEn: string;
  taglineKu: string;
  taglineEn: string;
  priceUSD: number;
  popular?: boolean;
  featuresKu: string[];
  featuresEn: string[];
}

export interface Testimonial {
  id: string;
  nameKu: string;
  nameEn: string;
  roleKu: string;
  roleEn: string;
  companyKu: string;
  companyEn: string;
  contentKu: string;
  contentEn: string;
  avatar: string;
  rating: number;
}

export interface PrinterStatus {
  id: string;
  name: string;
  type: string;
  status: 'printing' | 'idle' | 'calibrating' | 'maintenance';
  currentJobName: string;
  progressPercent: number;
  nozzleTemp: number;
  bedTemp: number;
  timeRemainingMinutes: number;
  material: string;
}

