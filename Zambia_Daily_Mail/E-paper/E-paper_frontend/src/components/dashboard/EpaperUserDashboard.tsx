import React, { useState } from 'react';
import {
  Home,
  BookOpen,
  CreditCard,
  Settings,
  LayoutGrid,
  List,
  LogOut,
  Menu,
  X,
  Bell,
} from 'lucide-react';

import { SidebarNavItem } from './DashboardUI';
import {
  OverviewTab,
  LibraryTab,
  BillingTab,
  SettingsTab,
  NotificationsTab,
} from './DashboardTabs';

import type { UserData, ReadingStats } from './UserDashboardTypes';
import { MOCK_EPAPERS } from './UserDashboardTypes';
import { LOGO_URL } from '../constants';

interface EpaperUserDashboardProps {
  user: UserData;
  onOpenEpaper: (paperId: string) => void;
  onBrowseCatalog: () => void;
  onSubscribeClick: () => void;
}

const EpaperUserDashboard: React.FC<EpaperUserDashboardProps> = ({
  user,
  onOpenEpaper,
  onBrowseCatalog,
  onSubscribeClick,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'library' | 'billing' | 'settings' | 'notifications'>('overview');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock unread count - in a real app, this would come from a global state or hook
  const unreadNotificationsCount = 2;

  // Calculating real-time stats based on mock data
  const stats: ReadingStats = {
    totalPapers: MOCK_EPAPERS.length,
    completedPapers: MOCK_EPAPERS.filter(e => e.progress === 100).length,
    totalReadingHours: MOCK_EPAPERS.reduce(
      (sum, e) => sum + (e.progress / 100) * 0.5,
      0
    ),
    dailyAverage: 0.5,
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r flex flex-col transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Brand/Logo Area */}
        <div className="h-20 flex items-center justify-between px-6 border-b">
          <img src={LOGO_URL} alt="Zambian Daily Mail" className="h-10 object-contain" />
          <button className="lg:hidden p-2 text-slate-400" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8 space-y-2">
          <SidebarNavItem 
            icon={Home} 
            label="Dashboard" 
            isActive={activeTab === 'overview'} 
            onClick={() => { setActiveTab('overview'); setSidebarOpen(false); }} 
          />
          <SidebarNavItem 
            icon={BookOpen} 
            label="Library" 
            isActive={activeTab === 'library'} 
            onClick={() => { setActiveTab('library'); setSidebarOpen(false); }} 
          />
          <SidebarNavItem 
            icon={Bell} 
            label="Notifications" 
            isActive={activeTab === 'notifications'} 
            badgeCount={unreadNotificationsCount}
            onClick={() => { setActiveTab('notifications'); setSidebarOpen(false); }} 
          />
          <SidebarNavItem 
            icon={CreditCard} 
            label="Billing" 
            isActive={activeTab === 'billing'} 
            onClick={() => { setActiveTab('billing'); setSidebarOpen(false); }} 
          />
          <SidebarNavItem 
            icon={Settings} 
            label="Settings" 
            isActive={activeTab === 'settings'} 
            onClick={() => { setActiveTab('settings'); setSidebarOpen(false); }} 
          />
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t space-y-2">
          <button className="w-full py-3 text-sm font-bold rounded-xl bg-red-50 text-red-600 flex items-center justify-center gap-2 hover:bg-red-100 transition">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b px-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 bg-slate-100 rounded-lg text-slate-600"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div>
              <h1 className="text-xl font-black text-slate-900 capitalize leading-none mb-1">
                {activeTab}
              </h1>
              <p className="text-xs font-bold text-slate-400">
                {user.subscription?.plan} • {user.email}
              </p>
            </div>
          </div>

          {activeTab === 'library' && (
            <div className="flex bg-slate-100 rounded-xl p-1">
              <button 
                onClick={() => setViewMode('grid')} 
                className={`p-2 rounded-lg transition ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-slate-400'}`}
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                onClick={() => setViewMode('list')} 
                className={`p-2 rounded-lg transition ${viewMode === 'list' ? 'bg-white shadow-sm text-primary' : 'text-slate-400'}`}
              >
                <List size={18} />
              </button>
            </div>
          )}
        </header>

        {/* Dynamic Tab Content */}
        <section className="flex-1 overflow-y-auto bg-slate-50/50">
          <div className="max-w-7xl mx-auto p-6 lg:p-10">
            {activeTab === 'overview' && (
              <OverviewTab
                user={user}
                stats={stats}
                epapers={MOCK_EPAPERS}
                onOpenEpaper={onOpenEpaper}
                onBrowseCatalog={onBrowseCatalog}
                onEditProfile={() => {}} // Placeholder for profile editing
                onSubscribe={onSubscribeClick}
              />
            )}
            {activeTab === 'library' && (
              <LibraryTab 
                epapers={MOCK_EPAPERS} 
                viewMode={viewMode} 
                onOpenEpaper={onOpenEpaper} 
              />
            )}
            {activeTab === 'notifications' && <NotificationsTab />}
            {activeTab === 'billing' && <BillingTab subscription={user.subscription} />}
            {activeTab === 'settings' && <SettingsTab />}
          </div>
        </section>
      </main>
    </div>
  );
};

export default EpaperUserDashboard;