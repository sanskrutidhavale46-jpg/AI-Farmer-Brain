import React, { useState } from 'react';
import { AppLanguage, FarmerProfile } from './types';
import { initialFarmerProfile, initialWeather } from './data/mockData';
import { translations } from './translations';
import { Navbar } from './components/Navbar';
import { HeroLanding } from './components/HeroLanding';
import { Dashboard } from './components/Dashboard';
import { AgronomistPage } from './components/AgronomistPage';
import { DiseaseDetectionPage } from './components/DiseaseDetectionPage';
import { WeatherPage } from './components/WeatherPage';
import { SmartIrrigationPage } from './components/SmartIrrigationPage';
import { MarketPricePage } from './components/MarketPricePage';
import { RiskAdvisorPage } from './components/RiskAdvisorPage';
import { LogisticsPage } from './components/LogisticsPage';
import { FloatingChat } from './components/FloatingChat';
import { ProfileModal } from './components/ProfileModal';
import { 
  Bot, 
  MessageSquareText, 
  PhoneCall, 
  ShieldCheck, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Heart,
  Globe
} from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [profile, setProfile] = useState<FarmerProfile>(initialFarmerProfile);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const t = translations[language];

  // Speech Synthesis helper
  const handleSpeak = (text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech audio is not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel();

    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    if (language === 'mr') {
      utterance.lang = 'mr-IN';
    } else if (language === 'hi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-IN';
    }

    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleStopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-emerald-200">
      {/* Top Sticky Header */}
      <Navbar
        language={language}
        activeTab={activeTab}
        profile={profile}
        onLanguageChange={(lang) => {
          setLanguage(lang);
          handleStopSpeech();
        }}
        onTabChange={(tab) => {
          setActiveTab(tab);
          handleStopSpeech();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
      />

      {/* Active Audio Speech Floating Bar Indicator if Speaking */}
      {isSpeaking && (
        <div className="fixed top-20 right-6 z-50 bg-amber-500 text-slate-950 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-3 border border-amber-300 animate-bounce">
          <Volume2 className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-bold">Reading Aloud (AI Voice)...</span>
          <button
            type="button"
            onClick={handleStopSpeech}
            className="p-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg cursor-pointer"
            title="Stop Audio"
          >
            <VolumeX className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Dynamic View Content */}
      <main className="flex-1 pt-6">
        {activeTab === 'home' && (
          <HeroLanding
            language={language}
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenChat={() => setIsChatOpen(true)}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            language={language}
            profile={profile}
            weather={initialWeather}
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenChat={() => setIsChatOpen(true)}
            onSpeak={handleSpeak}
          />
        )}

        {activeTab === 'agronomist' && (
          <AgronomistPage
            language={language}
            profile={profile}
            onSpeak={handleSpeak}
          />
        )}

        {activeTab === 'disease' && (
          <DiseaseDetectionPage
            language={language}
            onSpeak={handleSpeak}
          />
        )}

        {activeTab === 'weather' && (
          <WeatherPage
            language={language}
            weather={initialWeather}
            onSpeak={handleSpeak}
          />
        )}

        {activeTab === 'irrigation' && (
          <SmartIrrigationPage
            language={language}
            onSpeak={handleSpeak}
          />
        )}

        {activeTab === 'market' && (
          <MarketPricePage
            language={language}
            onSpeak={handleSpeak}
          />
        )}

        {activeTab === 'risk' && (
          <RiskAdvisorPage
            language={language}
            onSpeak={handleSpeak}
          />
        )}

        {activeTab === 'logistics' && (
          <LogisticsPage
            language={language}
            onSpeak={handleSpeak}
          />
        )}
      </main>

      {/* Persistent Floating Chat Trigger (FAB) */}
      {!isChatOpen && (
        <button
          id="floating-chat-trigger-btn"
          type="button"
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white rounded-full shadow-2xl hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all duration-300 border border-emerald-400/40 cursor-pointer group"
        >
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-4 h-4 text-amber-300" />
          </div>
          <span className="font-bold text-xs group-hover:tracking-wide transition-all">
            {t.askAIBrain}
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping" />
        </button>
      )}

      {/* Floating 24x7 AI Chat Component */}
      <FloatingChat
        language={language}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onSpeak={handleSpeak}
      />

      {/* Farmer Profile Customization Modal */}
      <ProfileModal
        language={language}
        profile={profile}
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onSave={(updated) => setProfile(updated)}
      />

      {/* Comprehensive Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Col 1: Brand & Purpose */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2 text-white text-base font-extrabold">
                <span className="text-xl">🌾</span>
                <span>AI Farmer Brain</span>
              </div>
              <p className="text-slate-400 max-w-md leading-relaxed">
                {t.subtitle}
              </p>
              <div className="flex items-center gap-4 text-[11px] text-emerald-400 pt-1">
                <span>✓ Multilingual (EN • MR • HI)</span>
                <span>✓ Kisan Call Center 1800-180-1551</span>
              </div>
            </div>

            {/* Col 2: Smart AI Tools */}
            <div className="space-y-2">
              <div className="font-bold text-white uppercase text-[11px] tracking-wider">
                Smart AI Tools
              </div>
              <ul className="space-y-1.5 text-slate-400">
                <li>
                  <button onClick={() => setActiveTab('agronomist')} className="hover:text-emerald-400 cursor-pointer">
                    🌱 {t.navAgronomist}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('disease')} className="hover:text-emerald-400 cursor-pointer">
                    🦠 {t.navDisease}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('weather')} className="hover:text-emerald-400 cursor-pointer">
                    🌦️ {t.navWeather}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('irrigation')} className="hover:text-emerald-400 cursor-pointer">
                    💧 {t.navIrrigation}
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Market & Intelligence */}
            <div className="space-y-2">
              <div className="font-bold text-white uppercase text-[11px] tracking-wider">
                Intelligence
              </div>
              <ul className="space-y-1.5 text-slate-400">
                <li>
                  <button onClick={() => setActiveTab('market')} className="hover:text-emerald-400 cursor-pointer">
                    📈 {t.navMarket}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('risk')} className="hover:text-emerald-400 cursor-pointer">
                    ⚠️ {t.navRisk}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('logistics')} className="hover:text-emerald-400 cursor-pointer">
                    🚚 {t.navLogistics}
                  </button>
                </li>
                <li>
                  <button onClick={() => setIsChatOpen(true)} className="hover:text-emerald-400 cursor-pointer">
                    🗣️ {t.navChat}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
            <div>
              © 2026 AI Farmer Brain. Built for farmers with precision agricultural science & generative AI.
            </div>
            <div className="flex items-center gap-4">
              <span>National Kisan Helpline: 1800-180-1551</span>
              <span>•</span>
              <button onClick={() => setIsProfileOpen(true)} className="hover:text-white cursor-pointer">
                Edit Farm Profile
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
