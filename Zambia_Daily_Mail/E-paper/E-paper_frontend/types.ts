// types.ts

// --- Newspaper / Paper Types ---
export interface PaperEdition {
  id: string;
  date: string;
  thumbnail: string;
  title: string;
  headline: string;
  issueNumber: string;
  price: string;
  isLatest: boolean;
  
  // New fields for search/filtering
  isPremium?: boolean;
  category?: string;
  description?: string; // Short excerpt for search results

  // NEW: Sections of the paper with content
  sections?: {
    [sectionName: string]: string; // Or could be JSX.Element if you prefer rich content
  };
}

// --- Subscription Types ---
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  duration: string;
  isRecommended: boolean;
  features: string[];
  isCorporate?: boolean; // Added corporate flag for enterprise plans
}

// Add new type for corporate form data
export interface CorporateFormData {
  companyName: string;
  companyEmail: string;
  contactPerson: string;
  phoneNumber: string;
  estimatedReaders: number;
  companySize: string;
  additionalNotes: string;
}

// --- Application State Types ---
export type ViewState =
  | 'landing'
  | 'new_landing'
  | 'reader'
  | 'sub_plans'
  | 'sub_email'
  | 'sub_payment'
  | 'sub_success'
  | 'signin'
  | 'signup'
  | 'search'
  | 'bus_tickets';

export type SubscriptionStep = 'plans' | 'email' | 'payment';
