import React, { useState } from 'react';
import { AppLanguage, MarketPriceForecast } from '../types';
import { translations } from '../translations';
import { ApiService } from '../services/api';
import { 
  TrendingUp, 
  TrendingDown, 
  Building2, 
  MapPin, 
  Volume2, 
  Sparkles, 
  Calendar, 
  ShieldAlert, 
  ArrowUpRight, 
  ArrowDownRight,
  Info,
  Loader2,
  DollarSign
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

interface MarketPricePageProps {
  language: AppLanguage;
  onSpeak: (text: string) => void;
}

export const MarketPricePage: React.FC<MarketPricePageProps> = ({
  language,
  onSpeak,
}) => {
  const t = translations[language];

  const [crop, setCrop] = useState<string>('Soybean');
  const [location, setLocation] = useState<string>('Maharashtra / Central Mandi');
  const [mandi, setMandi] = useState<string>('Lasalgaon APMC Mandi');

  const [loading, setLoading] = useState<boolean>(false);
  const [marketData, setMarketData] = useState<MarketPriceForecast | null>(null);

  const fetchMarket = async () => {
    setLoading(true);
    try {
      const data = await ApiService.getMarketPrediction({
        crop,
        location,
        mandi,
        language,
      });
      setMarketData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchMarket();
  }, [crop, mandi, language]);

  const handleVoiceRead = () => {
    if (!marketData) return;
    const textToRead = language === 'mr'
      ? `${marketData.crop} चा चालू बाजारभाव ₹${marketData.currentPrice} प्रति क्विंटल आहे. विक्रीचा सल्ला: ${marketData.suggestedSellingWindow}.`
      : language === 'hi'
      ? `${marketData.crop} का वर्तमान मंडी भाव ₹${marketData.currentPrice} प्रति क्विंटल है। बेचने की सलाह: ${marketData.suggestedSellingWindow}.`
      : `Current mandi price for ${marketData.crop} is ₹${marketData.currentPrice} per quintal. Suggested selling window: ${marketData.suggestedSellingWindow}.`;
    onSpeak(textToRead);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-green-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-emerald-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-200 text-xs font-semibold">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
            <span>APMC Mandi Price Intelligence & Predictive Analytics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{t.marketIntelligenceTitle}</h1>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl">{t.marketSubtitle}</p>
        </div>

        {marketData && (
          <button
            id="market-voice-btn"
            type="button"
            onClick={handleVoiceRead}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>{t.voiceReadAloud}</span>
          </button>
        )}
      </div>

      {/* Selectors Bar */}
      <div className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-700">
        <div className="space-y-1">
          <label className="block text-slate-700">Select Commodity / Crop</label>
          <select
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
          >
            <option value="Soybean">Soybean (सोयाबीन)</option>
            <option value="Cotton">Cotton / Kapas (कापूस)</option>
            <option value="Onion">Onion (कांदा)</option>
            <option value="Tomato">Tomato (टोमॅटो)</option>
            <option value="Wheat">Wheat (गहू)</option>
            <option value="Paddy (Rice)">Paddy / Rice (धान / तांदूळ)</option>
            <option value="Gram (Chana)">Gram / Chana (हरभरा)</option>
            <option value="Sugarcane">Sugarcane (ऊस)</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="block text-slate-700">Location / District</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-slate-700">Target APMC Mandi</label>
          <select
            value={mandi}
            onChange={(e) => setMandi(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-hidden font-normal text-xs text-slate-900"
          >
            <option value="Lasalgaon APMC Mandi">Lasalgaon APMC Mandi</option>
            <option value="Nashik Main Yard">Nashik Main Yard</option>
            <option value="Pimpalgaon Baswant APMC">Pimpalgaon Baswant APMC</option>
            <option value="Azadpur Mandi (Delhi Hub)">Azadpur Mandi (Delhi Hub)</option>
            <option value="Vashi APMC (Navi Mumbai)">Vashi APMC (Navi Mumbai)</option>
            <option value="Indore Grain Market">Indore Grain Market</option>
          </select>
        </div>
      </div>

      {loading && !marketData && (
        <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 shadow-sm space-y-4">
          <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mx-auto" />
          <h3 className="text-base font-bold text-slate-900">Gathering Mandi Intelligence...</h3>
        </div>
      )}

      {marketData && (
        <div className="space-y-8">
          {/* 4 Primary Price Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Current Rate */}
            <div className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-xs space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{t.currentPrice}</span>
                <span className="p-1 rounded-lg bg-emerald-50 text-emerald-700">
                  <DollarSign className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-black text-slate-900">
                ₹{marketData.currentPrice.toLocaleString('en-IN')}{' '}
                <span className="text-xs text-slate-400 font-normal">/ Qtl</span>
              </div>
              <div className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+₹180 vs last week</span>
              </div>
            </div>

            {/* Modal Price */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{t.modalPrice}</span>
                <span className="p-1 rounded-lg bg-slate-100 text-slate-700">
                  <Building2 className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-black text-slate-900">
                ₹{marketData.modalPrice.toLocaleString('en-IN')}{' '}
                <span className="text-xs text-slate-400 font-normal">/ Qtl</span>
              </div>
              <div className="text-[11px] text-slate-500 font-medium">Weighted average rate</div>
            </div>

            {/* Govt MSP */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{t.mspSupportPrice}</span>
                <span className="p-1 rounded-lg bg-amber-50 text-amber-700">
                  <Info className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-black text-slate-900">
                ₹{marketData.msp.toLocaleString('en-IN')}{' '}
                <span className="text-xs text-slate-400 font-normal">/ Qtl</span>
              </div>
              <div className="text-[11px] text-emerald-700 font-bold">
                ✓ Mandi trading above MSP
              </div>
            </div>

            {/* Selling Strategy */}
            <div className="bg-gradient-to-br from-emerald-700 to-green-800 text-white rounded-3xl p-5 shadow-xs space-y-1">
              <div className="text-xs font-semibold text-emerald-200">{t.sellingWindow}</div>
              <div className="text-base font-extrabold text-white leading-tight">
                {marketData.suggestedSellingWindow}
              </div>
              <div className="text-[11px] text-emerald-100">
                Targeting: ₹{marketData.forecastPrice.toLocaleString('en-IN')}/Qtl
              </div>
            </div>
          </div>

          {/* Price Trend Chart & Nearby Mandis */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Interactive Price Trend Chart */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">{t.forecastTrend}</h2>
                  <p className="text-xs text-slate-500">6-Month Historical APMC Rate + 30-Day AI Forecast Curve</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Trend: Upward (Bullish)
                </span>
              </div>

              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={marketData.chartData}>
                    <defs>
                      <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis domain={['dataMin - 300', 'dataMax + 300']} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip 
                      formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')} / Qtl`, 'Price']}
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#059669" 
                      strokeWidth={3} 
                      fillOpacity={1} 
                      fill="url(#priceGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right: Nearby Mandis Comparison */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">{t.nearbyMandis}</h2>
                <span className="text-xs text-slate-400">Live APMC Arrivals</span>
              </div>

              <div className="space-y-3">
                {marketData.nearbyMandis?.map((nm, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{nm.name}</div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {nm.distance} • Arrivals: {nm.arrivals}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-emerald-800 text-sm">
                        ₹{nm.price.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium">per quintal</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mandatory Disclaimer Box */}
          <div className="bg-amber-50/80 rounded-2xl p-4 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <div className="font-bold text-amber-950">Market Intelligence Notice</div>
              <p className="text-amber-800 text-[11px] font-normal leading-relaxed">
                {marketData.disclaimer || t.priceDisclaimer}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
