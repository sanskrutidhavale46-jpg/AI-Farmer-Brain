import React from 'react';
import { AppLanguage, FarmerProfile, WeatherCondition } from '../types';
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
  AlertTriangle, 
  CheckCircle, 
  Thermometer, 
  Wind, 
  ArrowUpRight, 
  Calendar, 
  Compass,
  Sparkles,
  MapPin,
  Volume2
} from 'lucide-react';

interface DashboardProps {
  language: AppLanguage;
  profile: FarmerProfile;
  weather: WeatherCondition;
  onNavigate: (tab: string) => void;
  onOpenChat: () => void;
  onSpeak: (text: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  language,
  profile,
  weather,
  onNavigate,
  onOpenChat,
  onSpeak,
}) => {
  const t = translations[language];

  // 8 Dashboard feature cards
  const dashboardCards = [
    {
      id: 'agronomist',
      title: t.navAgronomist,
      icon: Sprout,
      color: 'from-emerald-600 to-green-700',
      tag: language === 'mr' ? 'पीक व खत नियोजन' : language === 'hi' ? 'फसल व खाद योजना' : 'Crop & Fertilizer AI',
      primaryStat: '96% Fit Score',
      subStat: language === 'mr' ? 'सोयाबीन (फुले संगम) शिफारस' : language === 'hi' ? 'सोयाबीन (JS-2034) अनुशंसित' : 'Soybean (KDS-726) Recommended',
      desc: language === 'mr' ? 'तुमच्या ४.५ एकर काळ्या जमिनीसाठी प्रमाणित बियाणे व ३-टप्पे खत नियोजन.' : language === 'hi' ? 'आपकी 4.5 एकड़ काली मिट्टी हेतु प्रमाणित बीज व संतुलित खाद योजना।' : 'AI crop fit, certified seed varieties, basal-to-flowering nutrition.'
    },
    {
      id: 'disease',
      title: t.navDisease,
      icon: Bug,
      color: 'from-amber-600 to-orange-700',
      tag: language === 'mr' ? 'फोटो रोग ओळख' : language === 'hi' ? 'फोटो रोग पहचान' : 'Vision Scanner',
      primaryStat: '1 Alert in Zone',
      subStat: language === 'mr' ? 'टोमॅटो करपा (Early Blight) शक्यता' : language === 'hi' ? 'टमाटर अगेती झुलसा जोखिम' : 'Tomato Early Blight Risk: Moderate',
      desc: language === 'mr' ? 'पानाचा फोटो स्कॅन करा आणि सेंद्रिय कडुनिंब तेल किंवा बुरशीनाशक उपाय मिळवा.' : language === 'hi' ? 'पत्ती की फोटो स्कैन करें और जैविक नीम तेल या कवकनाशी उपचार पाएं।' : 'Instant leaf vision scan with bio-organic neem & Mancozeb dosage.'
    },
    {
      id: 'weather',
      title: t.navWeather,
      icon: CloudSun,
      color: 'from-sky-600 to-blue-700',
      tag: language === 'mr' ? '७ दिवसांचा अंदाज' : language === 'hi' ? '7-दिवसीय पूर्वानुमान' : '7-Day Radar',
      primaryStat: '29°C | Rain 25%',
      subStat: language === 'mr' ? 'फवारणीसाठी अनुकूल वेळ: सकाळी ०७-१०:३०' : language === 'hi' ? 'छिड़काव का अनुकूल समय: सुबह 07-10:30' : 'Spraying Window: Good (Morning 7-10 AM)',
      desc: language === 'mr' ? 'शांत वारे (<१४ किमी/तास). कीटकनाशक फवारणीसाठी योग्य वातावरण.' : language === 'hi' ? 'हल्की हवा (<14 किमी/घंटा)। कीटनाशक स्प्रे के लिए उत्तम मौसम।' : 'Low wind speeds, high spraying efficiency, and no sudden squalls.'
    },
    {
      id: 'irrigation',
      title: t.navIrrigation,
      icon: Droplets,
      color: 'from-cyan-600 to-teal-700',
      tag: language === 'mr' ? 'सिंचन सल्ला' : language === 'hi' ? 'सिंचाई सलाह' : 'Water Balance',
      primaryStat: 'YES - Required',
      subStat: language === 'mr' ? 'उद्या सकाळी ४५ मिनिटे ठिबक' : language === 'hi' ? 'कल सुबह 45 मिनट ड्रिप' : 'Run Drip 45 Mins Tomorrow Morning',
      desc: language === 'mr' ? 'मातीतील ओलावा ३८% (आवश्यकतेपेक्षा कमी). बाष्पीभवन टाळण्यासाठी सकाळी पाणी द्या.' : language === 'hi' ? 'मिट्टी की नमी 38%। वाष्पीकरण रोकने हेतु सुबह सिंचाई करें।' : 'Soil moisture at 38%. Prevent midday stress with early morning drip.'
    },
    {
      id: 'market',
      title: t.navMarket,
      icon: TrendingUp,
      color: 'from-emerald-700 to-green-800',
      tag: language === 'mr' ? 'मंडी भाव कल' : language === 'hi' ? 'मंडी भाव रुझान' : 'Mandi Predictor',
      primaryStat: '₹4,850/Qtl (▲ +4.8%)',
      subStat: language === 'mr' ? '२-३ आठवडे माल रोखून ठेवण्याचा सल्ला' : language === 'hi' ? '2-3 सप्ताह माल रोककर रखने की सलाह' : 'Hold 2-3 Weeks for Peak Realization',
      desc: language === 'mr' ? 'लासलगाव व नाशिक बाजारपेठेत मागणी जास्त, पुढील महिन्यात ₹५,१५० चा अंदाज.' : language === 'hi' ? 'मंडी में मांग मजबूत, अगले माह ₹5,150 तक पहुँचने का अनुमान।' : 'Rising APMC demand; projected to test ₹5,150/qtl next month.'
    },
    {
      id: 'risk',
      title: t.navRisk,
      icon: ShieldAlert,
      color: 'from-rose-600 to-red-700',
      tag: language === 'mr' ? 'शेती जोखीम स्तर' : language === 'hi' ? 'खेत जोखिम स्तर' : '5-Pillar Shield',
      primaryStat: 'Low-Medium (34%)',
      subStat: language === 'mr' ? 'पानावरील कीड सापळे त्वरित लावा' : language === 'hi' ? 'पीले चिपचिपे ट्रैप तुरंत लगाएं' : 'Install Yellow Sticky Traps for Whiteflies',
      desc: language === 'mr' ? 'हवामान व पाणी सुरक्षित. फक्त किडीच्या प्राथमिक प्रादुर्भावाकडे लक्ष ठेवा.' : language === 'hi' ? 'मौसम व पानी अनुकूल। केवल शुरुआती कीट प्रकोप से बचाव करें।' : 'Weather & water risks low. Moderate humidity requires pest vigilance.'
    },
    {
      id: 'logistics',
      title: t.navLogistics,
      icon: Truck,
      color: 'from-indigo-600 to-violet-700',
      tag: language === 'mr' ? 'वाहतूक व खर्च' : language === 'hi' ? 'परिवहन व भाड़ा' : 'Logistics Plan',
      primaryStat: '42 km | ₹1,820',
      subStat: language === 'mr' ? 'बोलेरो पिकअप (१.७५ टन) शिफारस' : language === 'hi' ? 'बोलेरो पिकअप (1.75 टन) उपयुक्त' : 'Bolero Pickup (1.75T) Sized for Lot',
      desc: language === 'mr' ? 'प्लॅस्टिक क्रेट्स वापरा. सकाळच्या थंड वातावरणात शेतीमालाची वाहतूक करा.' : language === 'hi' ? 'हवादार क्रेट्स का उपयोग करें। सुबह के समय माल मंडी भेजें।' : 'Use ventilated crates to cut post-harvest transit losses by 18%.'
    },
    {
      id: 'chat',
      title: t.navChat,
      icon: MessageSquareText,
      color: 'from-teal-600 to-emerald-700',
      tag: language === 'mr' ? 'AI शेतकरी मित्र' : language === 'hi' ? 'AI किसान मित्र' : '24x7 AI Voice',
      primaryStat: 'Always Online',
      subStat: language === 'mr' ? 'मराठी / हिंदी / इंग्रजी संवाद' : language === 'hi' ? 'हिंदी / मराठी / अंग्रेजी में पूछें' : 'Voice & Text Query Assistance',
      desc: language === 'mr' ? 'शेतातील कोणत्याही समस्येवर त्वरित व खात्रीशीर सल्ला मिळवा.' : language === 'hi' ? 'खेती के किसी भी प्रश्न का तत्काल व्यावहारिक समाधान पाएं।' : 'Ask questions, diagnose issues, and hear audio answers on your phone.'
    }
  ];

  const quickSummaryVoiceText = language === 'mr'
    ? `नमस्कार ${profile.name}! आज तुमच्या ${profile.district} भागातील तापमान २९ अंश असून जमिनीत ३८ टक्के ओलावा आहे. उद्या सकाळी ४५ मिनिटे ठिबक सिंचन द्यावे. सोयाबीनचा बाजारभाव ४ हजार ८५० रुपये असून पुढील आठवड्यात भाव वाढण्याची शक्यता आहे.`
    : language === 'hi'
    ? `नमस्ते ${profile.name}! आज आपके ${profile.district} क्षेत्र का तापमान 29 डिग्री है और मिट्टी में 38% नमी है। कल सुबह 45 मिनट ड्रिप सिंचाई करें। सोयाबीन का भाव 4,850 रुपये प्रति क्विंटल है और भाव बढ़ने की संभावना है।`
    : `Hello ${profile.name}! Today in ${profile.district}, temperature is 29°C with 38% soil moisture. 45 minutes of drip irrigation is recommended tomorrow morning. Soybean mandi rate is ₹4,850 with an upward trend.`;

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6">
      {/* Top Welcome & Voice Audio Header */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-emerald-600/50 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
              <MapPin className="w-3.5 h-3.5" />
              <span>{profile.village}, {profile.district}, {profile.state} • {profile.landSizeAcres} Acres ({profile.soilType})</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {language === 'mr' ? `🌾 राम राम, ${profile.name}!` : language === 'hi' ? `🌾 राम राम, ${profile.name}!` : `🌾 Welcome back, ${profile.name}!`}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl">
              {t.liveOverview}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="dash-voice-summary-btn"
              type="button"
              onClick={() => onSpeak(quickSummaryVoiceText)}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Volume2 className="w-4 h-4" />
              <span>{t.voiceReadAloud}</span>
            </button>

            <button
              id="dash-quick-chat-btn"
              type="button"
              onClick={onOpenChat}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white rounded-xl text-xs font-bold backdrop-blur-xs transition-colors"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>{t.askAIBrain}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Farm Telemetry Status Bar (Key Metrics) */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3.5">
        {/* 1. Weather */}
        <div 
          onClick={() => onNavigate('weather')}
          className="bg-white rounded-2xl p-3.5 border border-emerald-100 shadow-2xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>{t.weatherTitle}</span>
            <CloudSun className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-xl font-bold text-slate-900">{weather.currentTemp}°C</div>
          <div className="text-[10px] text-emerald-700 font-medium truncate">Rain {weather.rainProbability}%</div>
        </div>

        {/* 2. Soil Moisture */}
        <div 
          onClick={() => onNavigate('irrigation')}
          className="bg-white rounded-2xl p-3.5 border border-amber-200 bg-amber-50/30 shadow-2xs hover:border-amber-400 hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-amber-900">
            <span>{t.soilMoistureTitle}</span>
            <Droplets className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl font-bold text-amber-950">38%</div>
          <div className="text-[10px] text-amber-700 font-medium truncate">⚠️ Low Moisture</div>
        </div>

        {/* 3. Active Crop */}
        <div 
          onClick={() => onNavigate('agronomist')}
          className="bg-white rounded-2xl p-3.5 border border-emerald-100 shadow-2xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>{t.selectedCropTitle}</span>
            <Sprout className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-base font-bold text-slate-900 truncate">Soybean</div>
          <div className="text-[10px] text-emerald-700 font-medium truncate">Day 32 • Vegetative</div>
        </div>

        {/* 4. Irrigation Status */}
        <div 
          onClick={() => onNavigate('irrigation')}
          className="bg-white rounded-2xl p-3.5 border border-cyan-100 shadow-2xs hover:border-cyan-300 hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>{t.irrigationStatusTitle}</span>
            <Droplets className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="text-base font-black text-cyan-800">YES (45m)</div>
          <div className="text-[10px] text-cyan-700 font-medium truncate">Drip 6-8:30 AM</div>
        </div>

        {/* 5. Disease Alert */}
        <div 
          onClick={() => onNavigate('disease')}
          className="bg-white rounded-2xl p-3.5 border border-rose-100 shadow-2xs hover:border-rose-300 hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>{t.diseaseAlertsTitle}</span>
            <Bug className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-base font-bold text-rose-700">Moderate</div>
          <div className="text-[10px] text-rose-600 font-medium truncate">Early Blight Alert</div>
        </div>

        {/* 6. Market Price */}
        <div 
          onClick={() => onNavigate('market')}
          className="bg-white rounded-2xl p-3.5 border border-emerald-100 shadow-2xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>{t.marketPriceTitle}</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-base font-bold text-emerald-800">₹4,850</div>
          <div className="text-[10px] text-emerald-600 font-medium truncate">▲ +4.8% (Hold)</div>
        </div>

        {/* 7. Risk Level */}
        <div 
          onClick={() => onNavigate('risk')}
          className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-2xs hover:border-slate-400 hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>{t.riskLevelTitle}</span>
            <ShieldAlert className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-base font-bold text-amber-700">Low-Med</div>
          <div className="text-[10px] text-slate-600 font-medium truncate">Index: 34 / 100</div>
        </div>

        {/* 8. Regional Voice */}
        <div 
          onClick={onOpenChat}
          className="bg-white rounded-2xl p-3.5 border border-teal-100 shadow-2xs hover:border-teal-300 hover:shadow-md transition-all cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>AI Voice</span>
            <MessageSquareText className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-base font-bold text-teal-800">Active</div>
          <div className="text-[10px] text-teal-600 font-medium truncate">EN • MR • HI</div>
        </div>
      </div>

      {/* Primary 8 Dashboard Feature Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {t.quickActions}
            </h2>
            <p className="text-xs text-slate-500">
              {language === 'mr' ? 'खालीलपैकी कोणत्याही कार्डवर क्लिक करून सविस्तर माहिती व AI विश्लेषण मिळवा' : language === 'hi' ? 'नीचे दिए गए किसी भी कार्ड पर क्लिक करके विस्तृत AI परामर्श पाएं' : 'Select any smart module below to run specialized agricultural AI intelligence'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {dashboardCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                id={`dash-card-${card.id}`}
                onClick={() => {
                  if (card.id === 'chat') {
                    onOpenChat();
                  } else {
                    onNavigate(card.id);
                  }
                }}
                className="group bg-white rounded-3xl p-5 border border-emerald-100/90 shadow-2xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                      {card.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {card.title}
                    </h3>
                    <div className="text-xs font-black text-emerald-800 mt-1">
                      {card.primaryStat}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-700 mt-0.5">
                      {card.subStat}
                    </div>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:text-emerald-800">
                  <span>{t.viewDetails}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
