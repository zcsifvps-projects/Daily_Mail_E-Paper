import React from 'react';
import {
  Heart,
  Bookmark,
  Clock,
  CreditCard,
  ExternalLink,
  Bell,
  type LucideIcon,
} from 'lucide-react';
import type { EpaperIssue, UserSubscription } from './UserDashboardTypes';
import { PLANS } from '../constants';

/* ------------------------------------------------------------------ */
/* UTILITY FUNCTION TO RENDER ICONS SAFELY                             */
/* ------------------------------------------------------------------ */
const renderIcon = (icon: React.ReactElement | LucideIcon, size: number = 22) => {
  if (React.isValidElement(icon)) {
    return React.cloneElement(icon as React.ReactElement<{ size?: number }>, { size });
  }
  const IconComponent = icon;
  return <IconComponent size={size} />;
};

/* ------------------------------------------------------------------ */
/* STAT CARD                                                          */
/* ------------------------------------------------------------------ */
interface StatCardProps {
  icon: React.ReactElement | LucideIcon;
  label: string;
  value: string | number;
  variant?: 'primary' | 'accent' | 'corporate';
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  variant = 'primary',
}) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
    corporate: 'bg-corporate/10 text-corporate',
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-5">
      <div className={`p-4 rounded-2xl flex items-center justify-center ${colorClasses[variant]}`}>
        {renderIcon(icon, 22)}
      </div>

      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
          {label}
        </p>
        <p className="text-2xl font-black text-slate-900">{value}</p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* EPAPER CARD                                                        */
/* ------------------------------------------------------------------ */
interface EpaperCardProps {
  epaper: EpaperIssue;
  viewMode: 'grid' | 'list';
  onOpen: () => void;
}

export const EpaperCard: React.FC<EpaperCardProps> = ({
  epaper,
  viewMode,
  onOpen,
}) => {
  const isGrid = viewMode === 'grid';

  return (
    <div
      className={`bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all ${
        isGrid ? 'flex flex-col' : 'flex flex-row items-center gap-6 p-4'
      }`}
    >
      <div
        className={`relative bg-slate-50 ${
          isGrid ? 'aspect-[3/4] w-full' : 'h-24 w-20 flex-shrink-0 rounded-2xl'
        }`}
      >
        <img
          src={epaper.thumbnailUrl}
          alt={epaper.title}
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-slate-200">
          <div
            className="h-full transition-all duration-500 bg-primary"
            style={{ width: `${epaper.progress}%` }}
          />
        </div>
      </div>

      <div className={`flex-1 ${isGrid ? 'p-6' : 'pr-4'}`}>
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] font-black uppercase text-primary">
            {epaper.edition}
          </span>
          <span className="text-[10px] text-slate-400 flex items-center gap-1">
            {renderIcon(Clock, 12)} {epaper.readingTime}
          </span>
        </div>

        <h3 className="font-black text-slate-800 text-lg leading-tight mb-1">
          {epaper.title}
        </h3>
        <p className="text-xs text-slate-400 font-medium mb-4">{epaper.date}</p>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onOpen}
            className={`px-6 py-2.5 rounded-xl text-xs font-black text-white transition-transform active:scale-95 ${
              epaper.progress > 0 ? 'bg-accent' : 'bg-primary'
            }`}
          >
            {epaper.progress > 0 ? 'RESUME' : 'READ NOW'}
          </button>

          <div className="flex gap-4">
            <button
              type="button"
              className={`transition-colors ${
                epaper.isFavorite ? 'text-rose-500' : 'text-slate-300 hover:text-rose-400'
              }`}
            >
              {renderIcon(Heart, 20)}
            </button>
            <button
              type="button"
              className={`transition-colors ${
                epaper.isBookmarked ? 'text-primary' : 'text-slate-300 hover:text-primary/50'
              }`}
            >
              {renderIcon(Bookmark, 20)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* ACTIVE SUBSCRIPTION CARD                                           */
/* ------------------------------------------------------------------ */
interface ActiveSubscriptionCardProps {
  subscription: UserSubscription;
  onBrowseCatalog: () => void;
}

export const ActiveSubscriptionCard: React.FC<ActiveSubscriptionCardProps> = ({
  subscription,
  onBrowseCatalog,
}) => {
  // Matches "Daily", "Weekly", "Monthly" etc. from constants based on the subscription string
  const planInfo = PLANS.find(
    (p) => p.name.toLowerCase() === subscription.plan.toLowerCase()
  );

  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6 h-fit">
      <div className="flex items-center gap-4">
        <div className="p-3.5 rounded-2xl bg-primary/10 text-primary">
          {renderIcon(CreditCard, 24)}
        </div>
        <div>
          <h3 className="font-black text-xl text-slate-800">
            {planInfo?.name || subscription.plan}
          </h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Active Subscription
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Billing Cycle
            </span>
            <span className="text-sm font-bold text-slate-700 capitalize">
              {planInfo?.duration || 'Monthly'}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Amount
            </span>
            <span className="text-sm font-black text-slate-900">
              {planInfo?.price || 'K280'}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Expires
            </span>
            <span className="text-sm font-bold text-slate-700">
              {subscription.expiresAt}
            </span>
          </div>
        </div>

        {/* Dynamic Features Preview */}
        {planInfo && (
          <div className="pt-4 border-t border-slate-50">
            <ul className="space-y-2">
              {planInfo.features.slice(0, 3).map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <button
        onClick={onBrowseCatalog}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-black text-sm uppercase tracking-wide text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 bg-accent"
      >
        <span>BROWSE CATALOG</span>
        {renderIcon(ExternalLink, 16)}
      </button>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* SIDEBAR NAV ITEM                                                   */
/* ------------------------------------------------------------------ */
interface SidebarNavItemProps {
  icon: React.ReactElement | LucideIcon;
  label: string;
  isActive: boolean;
  onClick: () => void;
  badgeCount?: number;
}

export const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
  icon,
  label,
  isActive,
  onClick,
  badgeCount,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full flex items-center justify-between gap-4 px-5 py-4 rounded-2xl transition-all font-black text-sm group ${
      isActive
        ? 'bg-accent text-white shadow-lg shadow-accent/20'
        : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
    }`}
  >
    <div className="flex items-center gap-4">
      <span className={`transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`}>
        {renderIcon(icon)}
      </span>
      <span>{label}</span>
    </div>
    
    {badgeCount !== undefined && badgeCount > 0 && (
      <span className={`flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-black ${
        isActive ? 'bg-white text-accent' : 'bg-primary text-white'
      }`}>
        {badgeCount}
      </span>
    )}
  </button>
);