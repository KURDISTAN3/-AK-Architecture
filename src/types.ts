export type Language = 'ku' | 'en' | 'ar';

export interface ServiceItem {
  id: string;
  titleKu: string;
  titleAr?: string;
  titleEn: string;
  descriptionKu: string;
  descriptionAr?: string;
  descriptionEn: string;
  iconName: string;
  badgeKu: string;
  badgeAr?: string;
  badgeEn: string;
  featuresKu: string[];
  featuresAr?: string[];
  featuresEn: string[];
  techStack: string[];
  image?: string;
}

export interface PortfolioProject {
  id: string;
  titleKu: string;
  titleAr?: string;
  titleEn: string;
  category: 'prototypes' | 'architectural' | 'industrial' | 'figures';
  categoryLabelKu: string;
  categoryLabelAr?: string;
  categoryLabelEn: string;
  clientKu: string;
  clientAr?: string;
  clientEn: string;
  descriptionKu: string;
  descriptionAr?: string;
  descriptionEn: string;
  image: string;
  tags: string[];
  metricsKu: string;
  metricsAr?: string;
  metricsEn: string;
  detailsKu: string[];
  detailsAr?: string[];
  detailsEn: string[];
}

export interface Print3DQuoteSelection {
  technology?: 'fdm';
  material: 'PLA';
  estimatedGramWeight: number;
  infillPercentage: number;
  layerHeightMm: number;
  finishOption: 'standard' | 'sanded' | 'painted';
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
  nameAr?: string;
  nameEn: string;
  taglineKu: string;
  taglineAr?: string;
  taglineEn: string;
  priceUSD: number;
  popular?: boolean;
  featuresKu: string[];
  featuresAr?: string[];
  featuresEn: string[];
}

export interface Testimonial {
  id: string;
  nameKu: string;
  nameAr?: string;
  nameEn: string;
  roleKu: string;
  roleAr?: string;
  roleEn: string;
  companyKu: string;
  companyAr?: string;
  companyEn: string;
  contentKu: string;
  contentAr?: string;
  contentEn: string;
  avatar: string;
  rating: number;
}

export interface CustomerFeedback {
  id: string;
  name: string;
  contact?: string;
  rating: number;
  comment: string;
  createdAt: string;
  status?: 'new' | 'reviewed';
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

