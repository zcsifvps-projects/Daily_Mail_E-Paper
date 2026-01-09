// src/components/dashboard/UserDashboardTypes.ts

/* ------------------------------------------------------------------ */
/* USER & SUBSCRIPTION TYPES                                          */
/* ------------------------------------------------------------------ */
export type SubscriptionStatus = 'active' | 'expired' | 'pending';

export interface UserSubscription {
  plan: string;
  isCorporate: boolean;
  purchasedAt: string;
  expiresAt: string;
  expiresInDays: number;
  duration: string;
  status: SubscriptionStatus;
  autoRenew: boolean;
  paymentMethod: string;
  nextBillingDate?: string;
  companyName?: string;
  readerCount?: number;
}

export interface UserData {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  subscription: UserSubscription;
}

/* ------------------------------------------------------------------ */
/* EPAPER ISSUE TYPES                                                 */
/* ------------------------------------------------------------------ */
export interface EpaperIssue {
  id: string;
  title: string;
  date: string;
  edition: string;
  thumbnailUrl: string;
  progress: number;
  isBookmarked: boolean;
  accessStatus: 'subscribed' | 'free' | 'locked';
  readingTime: string;
  isFavorite: boolean;
}

/* ------------------------------------------------------------------ */
/* READING STATS TYPES                                                */
/* ------------------------------------------------------------------ */
export interface ReadingStats {
  totalPapers: number;
  completedPapers: number;
  totalReadingHours: number;
  dailyAverage: number; 
}

/* ------------------------------------------------------------------ */
/* MOCK DATA EXPORTS                                                  */
/* ------------------------------------------------------------------ */

export const MOCK_READING_STATS: ReadingStats = {
  totalPapers: 124,
  completedPapers: 97,
  totalReadingHours: 86,
  dailyAverage: 45,
};

export const MOCK_EPAPERS: EpaperIssue[] = [
  {
    id: '1',
    title: 'Zambia Daily Mail',
    date: 'Jan 08, 2026',
    edition: 'National',
    thumbnailUrl: 'https://placehold.co/600x800/005aab/ffffff?text=Daily+Mail+Jan+8',
    progress: 65,
    isBookmarked: true,
    accessStatus: 'subscribed',
    readingTime: '18 min',
    isFavorite: true,
  },
  {
    id: '2',
    title: 'Zambia Daily Mail',
    date: 'Jan 07, 2026',
    edition: 'National',
    thumbnailUrl: 'https://placehold.co/600x800/e31e24/ffffff?text=Daily+Mail+Jan+7',
    progress: 10,
    isBookmarked: false,
    accessStatus: 'subscribed',
    readingTime: '25 min',
    isFavorite: false,
  },
];