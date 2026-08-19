import React from 'react';
import { AppLanguage } from '../types';
import { translations } from '../translations';
import { 
  Sprout, 
  Bug, 
  CloudSun, 
  Droplets, 
  TrendingUp, 
  ShieldAlert, 
  Truck, 
  MessageSquareText, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Activity, 
  Wheat, 
  BarChart3,
  Bot
} from 'lucide-react';

interface HeroLandingProps {
  language: AppLanguage;
  onNavigate: (tab: string) => void;
  onOpenChat: () => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({
  language,
  onNavigate,
  onOpenChat,
}) => {
  const t = translations[language];

  const coreFeatures = [
    {
      id: 'agronomist',
      title: t.navAgronomist,
      desc: language === 'mr' ? 'जमीन व हंगामानुसार योग्य पीक व संतुलित खत नियोजन' : language === 'hi' ? 'मिट्टी व मौसम अनुसार फसल, बीज और संतुलित खाद योजना' : 'Personalized crop advisory, certified seed varieties, & 3-stage fertilizer plan.',
      icon: Sprout,
      color: 'emerald',
      badge: 'AI Planning'
    },
    {
      id: 'disease',
      title: t.navDisease,
      desc: language === 'mr' ? 'पानाचा फोटो काढून त्वरित रोग निदान व सेंद्रिय/रासायनिक उपाय' : language === 'hi' ? 'पत्ती की फोटो से तुरंत रोग की पहचान व उपचार सुझाव' : 'Visual leaf disease diagnosis with instant bio-control & dosage solutions.',
      icon: Bug,
      color: 'amber',
      badge: 'Vision AI'
    },
    {
      id: 'weather',
      title: t.navWeather,
      desc: language === 'mr' ? '७ दिवसांचा कृषी हवामान अंदाज, फवारणी व पेरणीसाठी योग्य वेळ' : language === 'hi' ? '7-दिवसीय मौसम पूर्वानुमान, छिड़काव व बुवाई का सही समय' : 'Hyper-local agricultural weather, rain radar, & precision spraying windows.',
      icon: CloudSun,
      color: 'sky',
      badge: 'Live Radar'
    },
    {
      id: 'irrigation',
      title: t.navIrrigation,
      desc: language === 'mr' ? 'जमिनीतील ओलाव्यानुसार पाणी देणे गरजेचे आहे का ते ठरवा' : language === 'hi' ? 'मिट्टी की नमी अनुसार सिंचाई की आवश्यकता (हाँ/नहीं) और समय' : 'IoT & manual soil moisture water balance with clear YES/NO watering decision.',
      icon: Droplets,
      color: 'blue',
      badge: 'Water Saver'
    },
    {
      id: 'market',
      title: t.navMarket,
      desc: language === 'mr' ? 'थेट APMC बाजारभाव, ३० दिवसांचा भाव अंदाज व विक्रीची योग्य वेळ' : language === 'hi' ? 'ताजा APMC मंडी भाव, 30 दिन का मूल्य रुझान और बेचने का सही समय' : 'Real-time APMC mandi prices, 30-day forecast trend, & best selling window.',
      icon: TrendingUp,
      color: 'emerald',
      badge: 'Price Intel'
    },
    {
      id: 'risk',
      title: t.navRisk,
      desc: language === 'mr' ? 'हवामान, रोग, कीड, पाणी व बाजारभाव या ५ घटकांचे जोखीम विश्लेषण' : language === 'hi' ? 'मौसम, रोग, कीट, जल और बाजार का व्यापक 5-स्तरीय जोखिम विश्लेषण' : '5-Pillar proactive risk index with actionable preventive protocols.',
      icon: ShieldAlert,
      color: 'rose',
      badge: 'Risk Shield'
    },
    {
      id: 'logistics',
      title: t.navLogistics,
      desc: language === 'mr' ? 'कमी खर्चात शेतीमाल वाहतूक, वाहन निवड व साठवणूक मार्गदर्शन' : language === 'hi' ? 'सस्ती परिवहन लागत, सही वाहन चयन और फसल सुरक्षित रखने के उपाय' : 'Route freight estimator, vehicle sizing, and post-harvest shelf-life optimizer.',
      icon: Truck,
      color: 'violet',
      badge: 'Supply Chain'
    },
    {
      id: 'chat',
      title: t.navChat,
      desc: language === 'mr' ? 'मराठी, हिंदी किंवा इंग्रजीत बोला आणि शेतीविषयक शंकांचे त्वरित निरसन करा' : language === 'hi' ? 'हिंदी, मराठी या अंग्रेजी में पूछें और खेती के सरल समाधान पाएं' : '24x7 multilingual AI assistant answering questions in simple farmer language.',
      icon: MessageSquareText,
      color: 'teal',
      badge: 'Voice & Text'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-green-900 text-white pt-12 pb-20 px-4 sm:px-6 rounded-b-3xl shadow-xl">
        {/* Subtle Decorative Background Circles */}
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-16 w-80 h-80 bg-green-400/10 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-700/80 border border-emerald-500/40 text-emerald-200 text-xs font-semibold backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Next-Gen Agricultural Artificial Intelligence</span>
            </div>

            {/* Logo + Headline */}
            <div className="space-y-3">
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <span className="text-3xl sm:text-4xl">🌾</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-200 tracking-tight">
                  AI Farmer Brain
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black text-white tracking-tight leading-tight">
                {t.headline}
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl font-normal leading-relaxed">
              {t.subtitle}
            </p>

            {/* Prominent Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                id="hero-get-started-btn"
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>{t.getStarted}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                id="hero-ask-ai-btn"
                type="button"
                onClick={onOpenChat}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-700/80 hover:bg-emerald-600 border border-emerald-400/40 text-white font-bold text-base rounded-xl shadow-md backdrop-blur-xs hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Bot className="w-5 h-5 text-emerald-300" />
                <span>{t.askAIBrain}</span>
              </button>

              <button
                id="hero-detect-disease-btn"
                type="button"
                onClick={() => onNavigate('disease')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-base rounded-xl backdrop-blur-xs hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Bug className="w-5 h-5 text-rose-300" />
                <span>{t.detectDisease}</span>
              </button>
            </div>

            {/* Trust Checklist */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-emerald-200/90">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Free for Smallholder Farmers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>English • मराठी • हिन्दी</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>KVK & ICAR Aligned Practices</span>
              </div>
            </div>
          </div>

          {/* Hero Right Column: Interactive AI Farm Telemetry Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 shadow-2xl space-y-4">
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Live Farm Intelligence
                  </span>
                </div>
                <span className="text-[11px] bg-emerald-950/80 px-2 py-0.5 rounded text-emerald-200 font-mono">
                  Nashik Central Mandi Hub
                </span>
              </div>

              {/* Telemetry Visual Metric Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-950/50 rounded-xl p-3 border border-emerald-500/20 space-y-1">
                  <div className="flex items-center justify-between text-xs text-emerald-300">
                    <span>Soil Moisture</span>
                    <Droplets className="w-3.5 h-3.5 text-sky-300" />
                  </div>
                  <div className="text-2xl font-black text-white">38%</div>
                  <div className="text-[10px] text-amber-300 font-medium">⚠️ Low - Irrigate Tomorrow</div>
                </div>

                <div className="bg-emerald-950/50 rounded-xl p-3 border border-emerald-500/20 space-y-1">
                  <div className="flex items-center justify-between text-xs text-emerald-300">
                    <span>Weather Alert</span>
                    <CloudSun className="w-3.5 h-3.5 text-amber-300" />
                  </div>
                  <div className="text-2xl font-black text-white">29°C</div>
                  <div className="text-[10px] text-emerald-300 font-medium">✓ Spraying Window: Good</div>
                </div>

                <div className="bg-emerald-950/50 rounded-xl p-3 border border-emerald-500/20 space-y-1">
                  <div className="flex items-center justify-between text-xs text-emerald-300">
                    <span>Soybean Mandi</span>
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-black text-white">₹4,850</div>
                  <div className="text-[10px] text-emerald-300 font-medium">▲ +₹180 Trend (Hold 2 Wks)</div>
                </div>

                <div className="bg-emerald-950/50 rounded-xl p-3 border border-emerald-500/20 space-y-1">
                  <div className="flex items-center justify-between text-xs text-emerald-300">
                    <span>Disease Scan</span>
                    <Bug className="w-3.5 h-3.5 text-rose-400" />
                  </div>
                  <div className="text-2xl font-black text-white">94%</div>
                  <div className="text-[10px] text-rose-300 font-medium">Early Blight (Treatment Ready)</div>
                </div>
              </div>

              {/* Live Assistant Quick Bar */}
              <div 
                onClick={onOpenChat}
                className="cursor-pointer bg-gradient-to-r from-emerald-600/90 to-green-600/90 hover:from-emerald-600 hover:to-green-600 rounded-xl p-3 border border-emerald-400/40 flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                    <MessageSquareText className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-amber-200 transition-colors">
                      Ask AI: "Should I irrigate wheat today?"
                    </div>
                    <div className="text-[10px] text-emerald-100">Tap to start voice or text consultation</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid (8 Modules) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
            Complete Smart Farming Ecosystem
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {language === 'mr' ? 'शेतकऱ्यांसाठी ८ प्रमुख स्मार्ट AI प्रणाली' : language === 'hi' ? 'किसानों के लिए 8 प्रमुख स्मार्ट AI समाधान' : '8 Core AI Tools Built for Farmers'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {language === 'mr' ? 'पेरणीपासून ते बाजारपेठेत माल विकेपर्यंत प्रत्येक टप्प्यावर अचूक निर्णय घेण्यासाठी अत्याधुनिक तंत्रज्ञान.' : language === 'hi' ? 'बुवाई से लेकर मंडी में बिक्री तक, हर कदम पर सटीक निर्णय लेने के लिए आधुनिक तकनीक।' : 'Designed with high contrast, large touch controls, and regional dialects for effortless usability on any device.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {coreFeatures.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={`feature-card-${item.id}`}
                onClick={() => {
                  if (item.id === 'chat') {
                    onOpenChat();
                  } else {
                    onNavigate(item.id);
                  }
                }}
                className="group relative bg-white rounded-2xl p-6 border border-emerald-100/80 shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 group-hover:bg-emerald-100 group-hover:text-emerald-800 transition-colors">
                      {item.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span>{t.viewDetails}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Launchpad & Emergency Support */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-emerald-50 to-green-100 rounded-3xl p-6 sm:p-10 border border-emerald-200/80 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider bg-white px-2.5 py-1 rounded-md border border-emerald-200">
              {t.needHelp}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-emerald-950">
              {language === 'mr' ? 'पिकावर अचानक रोग आलाय किंवा खतांचे नियोजन हवे आहे?' : language === 'hi' ? 'फसल में अचानक रोग लगा है या खाद की सही मात्रा जाननी है?' : 'Got an urgent crop emergency or soil query?'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-800 max-w-2xl">
              {language === 'mr' ? 'आमच्या AI कृषी सहाय्यकाला विचारा किंवा थेट राष्ट्रीय किसान हेल्पलाइन १८००-१८०-१५५१ वर मोफत संपर्क साधा.' : language === 'hi' ? 'हमारे AI कृषि सहायक से तुरंत पूछें या सीधे राष्ट्रीय किसान हेल्पलाइन 1800-180-1551 पर कॉल करें।' : 'Ask AI Farmer Brain instantly or connect with the National Kisan Call Center at 1800-180-1551.'}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
            <button
              id="cta-open-chat"
              type="button"
              onClick={onOpenChat}
              className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors"
            >
              <Bot className="w-4 h-4" />
              <span>{t.askAIBrain}</span>
            </button>
            <button
              id="cta-open-dashboard"
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="px-6 py-3 bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-300 font-bold text-sm rounded-xl shadow-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Activity className="w-4 h-4 text-emerald-700" />
              <span>{t.farmerDashboard}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
