import React, { useState, useMemo } from 'react';
import {
  ChevronRight,
  CreditCard,
  SearchX,
  Search,
  Filter,
  Calendar,
  Download,
  ShieldCheck,
  BookOpen,
  AlertCircle,
  Bell,
  CheckCircle2
} from 'lucide-react';

import { EpaperCard, ActiveSubscriptionCard } from './DashboardUI';
import type { UserData, ReadingStats, EpaperIssue } from './UserDashboardTypes';
import { LOGO_URL, COLORS, PLANS } from '../constants';

/* ------------------------------------------------------------------ */
/* PERSONALIZED HERO CARD                                             */
/* ------------------------------------------------------------------ */
interface PersonalizedCardProps {
  user: UserData;
  onEditProfile?: () => void;
  onSubscribe?: () => void;
}

const PersonalizedCard: React.FC<PersonalizedCardProps> = ({
  user,
  onEditProfile = () => {},
  onSubscribe = () => {},
}) => (
  <div className="relative overflow-hidden shadow-2xl rounded-[32px] text-white" style={{ backgroundColor: COLORS.primary }}>
    {/* Decorative Background Circles */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
    <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 rounded-full -ml-10 -mb-10 blur-2xl" />

    <div className="grid grid-cols-1 lg:grid-cols-2 p-8 lg:p-12 min-h-[340px] items-center relative z-10">
      
      {/* Left: Logo Integration */}
      <div className="align-center flex justify-center lg:justify-start mb-8 lg:mb-0">
          <img 
            src={LOGO_URL} 
            alt="Zambia Daily Mail Logo" 
            className="h-70 w-auto object-contain select-none pointer-events-none" 
          />
      </div>

      {/* Right: Text Content */}
      <div className="flex flex-col justify-center space-y-6 lg:pl-12">
        <div>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight tracking-tight">
            Welcome back,
          </h2>
          <span className="text-2xl lg:text-3xl font-medium opacity-90 block mt-1">
            {user.firstName}
          </span>
        </div>

        <div className="space-y-2 bg-white/10 p-5 rounded-2xl backdrop-blur-md border border-white/10 inline-block w-fit">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-70 font-black">Account Profile</p>
          <div className="space-y-1">
            <p className="text-sm font-medium">Name: <span className="font-bold">{user.name}</span></p>
            <p className="text-sm font-medium">Email: <span className="font-bold">{user.email}</span></p>
            {user.phone && <p className="text-sm font-medium">Phone: <span className="font-bold">{user.phone}</span></p>}
          </div>
        </div>

        <div className="flex gap-4 pt-2">
          <button
            onClick={onEditProfile}
            className="px-8 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-slate-100 transition shadow-lg active:scale-95"
          >
            Edit Details
          </button>
          <button
            onClick={onSubscribe}
            className="px-8 py-3 rounded-xl text-white font-bold text-sm hover:brightness-110 transition shadow-lg active:scale-95"
            style={{ backgroundColor: COLORS.accent }}
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* OVERVIEW TAB                                                       */
/* ------------------------------------------------------------------ */
interface OverviewTabProps {
  user: UserData;
  stats: ReadingStats;
  epapers: EpaperIssue[];
  onOpenEpaper: (id: string) => void;
  onBrowseCatalog?: () => void;
  onEditProfile?: () => void;
  onSubscribe?: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  user,
  epapers,
  onOpenEpaper,
  onBrowseCatalog,
  onEditProfile,
  onSubscribe,
}) => {
  const currentIssue = epapers[0];

  return (
    <div className="space-y-12 animate-fade-in">
      <PersonalizedCard user={user} onEditProfile={onEditProfile} onSubscribe={onSubscribe} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-end px-2">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Recently Read</h3>
              <p className="text-sm text-slate-500 font-medium">Continue where you stopped</p>
            </div>

            <button
              className="px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 hover:bg-slate-100 transition-colors"
              style={{ color: COLORS.primary }}
            >
              VIEW ARCHIVE <ChevronRight size={14} />
            </button>
          </div>

          {currentIssue ? (
            <EpaperCard
              epaper={currentIssue}
              viewMode="list"
              onOpen={() => onOpenEpaper(currentIssue.id)}
            />
          ) : (
            <div className="p-16 border-2 border-dashed border-slate-200 text-center rounded-[32px] bg-slate-50/50">
              <p className="text-slate-400 font-bold">No recent papers yet.</p>
            </div>
          )}
        </div>

        <ActiveSubscriptionCard
          subscription={user.subscription}
          onBrowseCatalog={onBrowseCatalog || (() => {})}
        />
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* LIBRARY TAB                                                        */
/* ------------------------------------------------------------------ */
interface LibraryTabProps {
  epapers: EpaperIssue[];
  viewMode: 'grid' | 'list';
  onOpenEpaper: (id: string) => void;
}

export const LibraryTab: React.FC<LibraryTabProps> = ({ epapers, viewMode, onOpenEpaper }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredEpapers = useMemo(
    () =>
      epapers.filter(
        (paper) =>
          paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          paper.edition.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [searchQuery, epapers]
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or edition..."
            className="w-full pl-14 pr-6 py-4 bg-white border border-slate-200 text-sm font-medium rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-200 transition-all shadow-sm"
          />
        </div>

        <div className="flex gap-3">
          <button className="px-6 py-4 bg-white border border-slate-200 rounded-2xl text-xs font-bold flex gap-2 hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={16} /> FILTERS
          </button>
          <button className="px-6 py-4 bg-white border border-slate-200 rounded-2xl text-xs font-bold flex gap-2 hover:bg-slate-50 transition-colors shadow-sm">
            <Calendar size={16} /> JAN 2026
          </button>
        </div>
      </div>

      {filteredEpapers.length ? (
        <div
          className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8' : 'flex flex-col gap-6'}
        >
          {filteredEpapers.map((epaper) => (
            <EpaperCard key={epaper.id} epaper={epaper} viewMode={viewMode} onOpen={() => onOpenEpaper(epaper.id)} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center space-y-4 bg-white rounded-[32px] border border-slate-100 shadow-sm">
          <SearchX size={48} className="mx-auto text-slate-200" />
          <h4 className="text-xl font-bold text-slate-800">No issues found</h4>
          <p className="text-slate-400 text-sm">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* NOTIFICATIONS TAB                                                  */
/* ------------------------------------------------------------------ */
interface NotificationItem {
  id: string;
  type: 'edition' | 'billing' | 'alert' | 'success';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

export const NotificationsTab: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      type: 'edition',
      title: 'Today\'s Edition is Live',
      message: 'The Friday, Jan 09, 2026 National Edition is now available in your library.',
      time: '10 mins ago',
      isRead: false,
    },
    {
      id: '2',
      type: 'billing',
      title: 'Subscription Expiring Soon',
      message: 'Your Weekly plan will expire in 48 hours. Renew now to maintain uninterrupted access.',
      time: '3 hours ago',
      isRead: false,
    },
    {
      id: '3',
      type: 'alert',
      title: 'Breaking Archive Release',
      message: 'A special digital archive regarding the 1964 independence editions has been uploaded.',
      time: 'Yesterday',
      isRead: true,
    },
    {
      id: '4',
      type: 'success',
      title: 'Payment Successful',
      message: 'Your payment for the month of January was processed successfully. Thank you!',
      time: '2 days ago',
      isRead: true,
    },
  ]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  return (
    <div className="max-w-4xl space-y-8 animate-fade-in">
      <div className="flex justify-between items-center px-2">
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Notifications</h3>
          <p className="text-sm text-slate-500 font-medium">Stay updated with latest editions and account activity</p>
        </div>
        <button 
          onClick={markAllAsRead}
          className="text-xs font-black px-4 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
        >
          MARK ALL AS READ
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            className={`group relative p-6 rounded-[28px] border transition-all flex gap-5 ${
              n.isRead 
                ? 'bg-white border-slate-100 opacity-80' 
                : 'bg-white border-primary/20 shadow-md ring-1 ring-primary/5'
            }`}
          >
            <div className={`p-4 rounded-2xl h-fit flex-shrink-0 ${
              n.type === 'edition' ? 'bg-blue-50 text-blue-500' : 
              n.type === 'billing' ? 'bg-amber-50 text-amber-500' : 
              n.type === 'success' ? 'bg-green-50 text-green-500' : 'bg-rose-50 text-rose-500'
            }`}>
              {n.type === 'edition' && <BookOpen size={24} />}
              {n.type === 'billing' && <AlertCircle size={24} />}
              {n.type === 'success' && <CheckCircle2 size={24} />}
              {n.type === 'alert' && <Bell size={24} />}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-4">
                <h4 className={`font-black text-lg ${n.isRead ? 'text-slate-700' : 'text-slate-900'}`}>
                  {n.title}
                </h4>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap mt-1">
                  {n.time}
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1 leading-relaxed font-medium">
                {n.message}
              </p>
            </div>

            {!n.isRead && (
              <div className="absolute top-6 right-6 w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* BILLING TAB                                                        */
/* ------------------------------------------------------------------ */
interface Transaction {
  date: string;
  amount: string;
  plan: string;
  status: 'Paid' | 'Failed' | 'Pending';
}

export const BillingTab: React.FC<{ subscription?: UserData['subscription'] }> = ({ subscription }) => {
  const currentPlanDetails = useMemo(() => {
    return PLANS.find(p => p.name.toLowerCase() === subscription?.plan.toLowerCase()) || 
           PLANS.find(p => p.id === 'monthly');
  }, [subscription]);

  const MOCK_TRANSACTIONS: Transaction[] = [
    { date: '2026-01-01', amount: currentPlanDetails?.price || 'K280.00', plan: `${currentPlanDetails?.name || 'Monthly'} Plan`, status: 'Paid' },
    { date: '2025-12-01', amount: currentPlanDetails?.price || 'K280.00', plan: `${currentPlanDetails?.name || 'Monthly'} Plan`, status: 'Paid' },
    { date: '2025-11-01', amount: currentPlanDetails?.price || 'K280.00', plan: `${currentPlanDetails?.name || 'Monthly'} Plan`, status: 'Failed' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-100 rounded-[24px] p-7 shadow-sm">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Current Plan</h3>
          <p className="text-2xl font-black text-slate-900">{currentPlanDetails?.name || subscription?.plan || 'Free'}</p>
          <p className="text-slate-500 font-medium mt-1">
             {currentPlanDetails ? `${currentPlanDetails.price} / ${currentPlanDetails.duration}` : 'K0 / month'}
          </p>
        </div>
        <div className="bg-white border border-slate-100 rounded-[24px] p-7 shadow-sm">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Next Charge</h3>
          <p className="text-2xl font-black text-slate-900">{subscription?.expiresAt || 'N/A'}</p>
          <p className="text-green-500 font-bold mt-1 text-sm flex items-center gap-1">
            {subscription ? <><ShieldCheck size={14}/> Active Status</> : 'No Subscription'}
          </p>
        </div>
        <div className="bg-white border border-slate-100 rounded-[24px] p-7 shadow-sm flex flex-col justify-between">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Management</h3>
          <button className="px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-md active:scale-95">
            Upgrade / Cancel
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-[24px] p-7 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Payment Method</h3>
            <div className="flex items-center space-x-3 mt-2">
              <CreditCard className="w-5 h-5 text-slate-400" />
              <p className="font-semibold text-slate-600">{subscription?.paymentMethod || 'No method saved'}</p>
            </div>
          </div>
          <button className="text-sm font-black hover:underline transition-all" style={{ color: COLORS.primary }}>UPDATE METHOD</button>
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-[32px] shadow-sm overflow-hidden">
        <div className="p-7 border-b border-slate-50 bg-slate-50/30">
          <h3 className="text-lg font-black text-slate-900">Billing History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Plan</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_TRANSACTIONS.map((tx: Transaction, i: number) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5 text-sm font-bold text-slate-700">{tx.date}</td>
                  <td className="px-8 py-5 text-sm text-slate-500 font-medium">{tx.plan}</td>
                  <td className="px-8 py-5 text-sm font-black text-slate-900">{tx.amount}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      tx.status === 'Paid' ? 'bg-green-50 text-green-600' : 
                      tx.status === 'Failed' ? 'bg-red-50 text-red-600' : 'bg-yellow-50 text-yellow-600'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <button className="inline-flex items-center gap-1.5 font-bold hover:underline transition-all" style={{ color: COLORS.primary }}>
                      <Download size={14} />
                      <span className="text-xs">RECEIPT</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* SETTINGS TAB                                                       */
/* ------------------------------------------------------------------ */
export const SettingsTab: React.FC = () => (
  <div className="max-w-2xl space-y-8 animate-fade-in">
    <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
      <h3 className="text-xl font-black text-slate-900 mb-6 tracking-tight">Account Preferences</h3>
      <div className="space-y-4">
        <label className="flex items-center justify-between p-5 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer group">
          <div className="flex flex-col">
            <span className="font-bold text-slate-900">Email Notifications</span>
            <span className="text-xs text-slate-400 font-medium">Get updates on latest editions</span>
          </div>
          <input type="checkbox" className="w-6 h-6 rounded-lg accent-blue-500 cursor-pointer" defaultChecked />
        </label>
        <label className="flex items-center justify-between p-5 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer group">
          <div className="flex flex-col">
            <span className="font-bold text-slate-900">Reading Mode</span>
            <span className="text-xs text-slate-400 font-medium">Optimized view for tablets</span>
          </div>
          <input type="checkbox" className="w-6 h-6 rounded-lg accent-blue-500 cursor-pointer" />
        </label>
      </div>
    </div>
  </div>
);