export interface User {
  email: string;
  name: string;
  businessName: string;
  isLoggedIn: boolean;
  avatarUrl?: string;
}

export type ActiveTab = 'dashboard' | 'design-studio' | 'captions' | 'website' | 'settings';

export interface DesignTemplate {
  id: 'studio' | 'minimalist' | 'promo' | 'pilot' | 'organic';
  title: string;
  tagline: string;
  badge: string;
  bgGradientFrom: string;
  bgGradientTo: string;
  textColor: string;
  accentColor: string;
  placement: 'top' | 'bottom' | 'center';
}

export interface DesignAnalysisResult {
  productName: string;
  category: string;
  description: string;
  templates: DesignTemplate[];
}

export interface CaptionVariant {
  variant: number;
  caption: string;
  highlights: string[];
}

export interface WebFeature {
  icon: string;
  title: string;
  description: string;
}

export interface WebProduct {
  name: string;
  price: string;
  description: string;
}

export interface WebsiteData {
  heroTitle: string;
  heroSubtitle: string;
  whatsappLink: string;
  whatsappNumber?: string;
  headerBannerUrl?: string;
  showHeaderBanner?: boolean;
  headerBannerText?: string;
  showHeroImageBanner?: boolean;
  themeColor: 'indigo' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'sky' | string;
  features: WebFeature[];
  products: WebProduct[];
  aboutTitle: string;
  aboutStory: string;
}
