export interface Pillar {
  id: string;
  title: string;
  description: string;
  features: string[];
  metric: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  priceSub: string;
  description: string;
  features: string[];
  ctaText: string;
  isPopular: boolean;
  deliveryTime: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ROIResult {
  estimatedViews: number;
  expectedLeadRate: number;
  avgLeadValue: number;
  monthlyRevenue: number;
  roiMultiplier: number;
}
