import React, { useState } from 'react';
import { AppLanguage, FarmerProfile } from '../types';
import { translations } from '../translations';
import { 
  Sprout, 
  Menu, 
  X, 
  User, 
  Globe, 
  CloudSun, 
  Droplets, 
  TrendingUp, 
  ShieldAlert, 
  Truck, 
  MessageSquareText, 
  Bug, 
  LayoutDashboard,
  Home
} from 'lucide-react';

interface NavbarProps {
  currentTab?: string;
  activeTab?: string;
  setCurrentTab?: (tab: string) => void;
  onTabChange?: (tab: string) => void;
  language: AppLanguage;
  setLanguage?: (lang: AppLanguage) => void;
  onLanguageChange?: (lang: AppLanguage) => void;
  profile: FarmerProfile;
  openProfile?: () => void;
  onOpenProfile?: () => void;
  openChat?: () => void;
  onOpenChat?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  activeTab,
  setCurrentTab,
  onTabChange,
  language,
  setLanguage,
  onLanguageChange,
  profile,
  openProfile,
  onOpenProfile,
  openChat,
  onOpenChat,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];

  const active = currentTab || activeTab || 'home';

  const handleSelectTab = (tab: string) => {
    if (setCurrentTab) setCurrentTab(tab);
    if (onTabChange) onTabChange(tab);
  };

  const handleSelectLanguage = (lang: AppLanguage) => {
    if (setLanguage) setLanguage(lang);
    if (onLanguageChange) onLanguageChange(lang);
  };

  const handleTriggerProfile = () => {
    if (openProfile) openProfile();
    if (onOpenProfile) onOpenProfile();
  };

  const handleTriggerChat = () => {
    if (openChat) openChat();
    if (onOpenChat) onOpenChat();
  };

  const navItems = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'agronomist', label: t.navAgronomist, icon: Sprout },
    { id: 'disease', label: t.navDisease, icon: Bug },
    { id: 'weather', label: t.navWeather, icon: CloudSun },
    { id: 'irrigation', label: t.navIrrigation, icon: Droplets },
    { id: 'market', label: t.navMarket, icon: TrendingUp },
    { id: 'risk', label: t.navRisk, icon: ShieldAlert },
    { id: 'logistics', label: t.navLogistics, icon: Truck },
    { id: 'chat', label: t.navChat, icon: MessageSquareText },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'chat') {
      handleTriggerChat();
    } else {
      handleSelectTab(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      {/* Top Banner with Helpline & Language */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-900 text-white text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/30 text-emerald-200 border border-emerald-400/40">
              Live AI Assist
            </span>
            <span className="hidden sm:inline">📞 {t.emergencyHotline}</span>
            <span className="sm:hidden">📞 Kisan Helpline: 1800-180-1551</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="flex items-center bg-emerald-950/60 rounded-lg p-0.5 border border-emerald-600/40">
              <Globe className="w-3.5 h-3.5 ml-1.5 mr-1 text-emerald-300" />
              <button
                id="lang-btn-en"
                type="button"
                onClick={() => handleSelectLanguage('en')}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                id="lang-btn-mr"
                type="button"
                onClick={() => handleSelectLanguage('mr')}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                  language === 'mr'
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                मराठी
              </button>
              <button
                id="lang-btn-hi"
                type="button"
                onClick={() => handleSelectLanguage('hi')}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                  language === 'hi'
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>

            {/* Quick Profile Trigger */}
            <button
              id="header-profile-btn"
              type="button"
              onClick={handleTriggerProfile}
              className="flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-700/60 hover:bg-emerald-700 rounded-md text-xs text-emerald-100 transition-colors border border-emerald-500/30 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden md:inline font-medium">{profile.name.split(' ')[0]} ({profile.district})</span>
              <span className="md:hidden font-medium">{profile.name.split(' ')[0]}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div 
            id="brand-logo-btn"
            onClick={() => handleSelectTab('home')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-green-700 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <span className="text-xl">🌾</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg text-emerald-950 tracking-tight">AI Farmer Brain</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded border border-emerald-200">
                  Smart AI
                </span>
              </div>
              <p className="text-[11px] text-emerald-700 font-medium line-clamp-1">
                {language === 'mr' ? 'स्मार्ट शेती व कृषी सल्लागार' : language === 'hi' ? 'स्मार्ट किसान सलाहकार' : 'AI-Powered Smart Farming Assistant'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-xs shadow-emerald-700/20'
                      : 'text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Medium screen navigation button or Chat CTA */}
          <div className="hidden lg:flex xl:hidden items-center gap-2">
            <button
              id="med-dashboard-btn"
              type="button"
              onClick={() => handleSelectTab('dashboard')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                active === 'dashboard' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800'
              }`}
            >
              {t.navDashboard}
            </button>
            <button
              id="med-chat-btn"
              type="button"
              onClick={handleTriggerChat}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg text-xs font-bold shadow-xs hover:from-emerald-700 hover:to-green-700 cursor-pointer"
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>{t.askAIBrain}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center xl:hidden">
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 focus:outline-hidden cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-emerald-200 shadow-xl px-4 pt-2 pb-6 space-y-1 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="grid grid-cols-2 gap-2 pt-2 pb-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-emerald-50/70 text-slate-800 hover:bg-emerald-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              id="mobile-profile-btn"
              type="button"
              onClick={() => {
                handleTriggerProfile();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-100/60 px-3 py-2 rounded-lg cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>{profile.name} ({profile.district})</span>
            </button>

            <button
              id="mobile-chat-cta"
              type="button"
              onClick={() => {
                handleTriggerChat();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-green-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
            >
              <MessageSquareText className="w-4 h-4" />
              <span>{t.askAIBrain}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
