import React, { useState } from 'react';
import { AppLanguage, LogisticsPlan } from '../types';
import { translations } from '../translations';
import { ApiService } from '../services/api';
import { 
  Truck, 
  MapPin, 
  Package, 
  Volume2, 
  Sparkles, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  CheckCircle2, 
  Loader2, 
  Route,
  Navigation
} from 'lucide-react';

interface LogisticsPageProps {
  language: AppLanguage;
  onSpeak: (text: string) => void;
}

export const LogisticsPage: React.FC<LogisticsPageProps> = ({
  language,
  onSpeak,
}) => {
  const t = translations[language];

  const [fromLocation, setFromLocation] = useState<string>('Niphad, Nashik Farm Gate');
  const [destinationMandi, setDestinationMandi] = useState<string>('Lasalgaon APMC Main Yard');
  const [cropQuantity, setCropQuantity] = useState<string>('2.5 Tons (25 Quintals)');
  const [cropType, setCropType] = useState<string>('Tomato & Onion (Semi-Perishable)');

  const [loading, setLoading] = useState<boolean>(false);
  const [plan, setPlan] = useState<LogisticsPlan | null>(null);

  const fetchLogistics = async () => {
    setLoading(true);
    try {
      const data = await ApiService.optimizeLogistics({
        fromLocation,
        destinationMandi,
        cropQuantity,
        cropType,
        language,
      });
      setPlan(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchLogistics();
  }, [cropQuantity, destinationMandi, language]);

  const handleVoiceRead = () => {
    if (!plan) return;
    const textToRead = language === 'mr'
      ? `वाहतूक सल्ला: ${plan.recommendedVehicle}. अंदाजे अंतर ${plan.estimatedDistanceKm} किमी आणि भाडे ₹${plan.estimatedCost}.`
      : language === 'hi'
      ? `परिवहन सलाह: ${plan.recommendedVehicle}। अनुमानित दूरी ${plan.estimatedDistanceKm} किमी और भाड़ा ₹${plan.estimatedCost}।`
      : `Logistics recommendation: ${plan.recommendedVehicle}. Estimated distance ${plan.estimatedDistanceKm} km with freight cost ₹${plan.estimatedCost}.`;
    onSpeak(textToRead);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-indigo-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-800/80 text-indigo-200 text-xs font-semibold">
            <Truck className="w-3.5 h-3.5 text-indigo-300" />
            <span>Farm-to-Mandi Freight & Cold-Chain Route Optimizer</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{t.logisticsTitle}</h1>
          <p className="text-xs sm:text-sm text-indigo-100 max-w-2xl">{t.logisticsSubtitle}</p>
        </div>

        {plan && (
          <button
            id="logistics-voice-btn"
            type="button"
            onClick={handleVoiceRead}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>{t.voiceReadAloud}</span>
          </button>
        )}
      </div>

      {/* Grid: Inputs & Output Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Input Parameters */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-indigo-100 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-indigo-600" />
              <span>{language === 'mr' ? 'माल वाहतूक तपशील' : language === 'hi' ? 'परिवहन विवरण' : 'Consignment Details'}</span>
            </h2>
            <span className="text-[11px] font-semibold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded">
              Route Planner
            </span>
          </div>

          <div className="space-y-4 text-xs font-semibold text-slate-700">
            {/* Origin */}
            <div className="space-y-1">
              <label className="block text-slate-700">{t.farmOrigin}</label>
              <input
                type="text"
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-indigo-600 focus:outline-hidden font-normal text-xs text-slate-900"
              />
            </div>

            {/* Destination Mandi */}
            <div className="space-y-1">
              <label className="block text-slate-700">{t.destinationMandi}</label>
              <input
                type="text"
                value={destinationMandi}
                onChange={(e) => setDestinationMandi(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-indigo-600 focus:outline-hidden font-normal text-xs text-slate-900"
              />
            </div>

            {/* Crop Quantity */}
            <div className="space-y-1">
              <label className="block text-slate-700">{t.cropQuantity}</label>
              <input
                type="text"
                value={cropQuantity}
                onChange={(e) => setCropQuantity(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-indigo-600 focus:outline-hidden font-normal text-xs text-slate-900"
                placeholder="e.g. 2 Tons / 20 Crates"
              />
            </div>

            {/* Crop Nature */}
            <div className="space-y-1">
              <label className="block text-slate-700">Crop Nature & Shelf-Life</label>
              <select
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-indigo-600 focus:outline-hidden font-normal text-xs text-slate-900"
              >
                <option value="Tomato & Onion (Semi-Perishable)">Tomato & Onion (Semi-Perishable)</option>
                <option value="Leafy Vegetables & Berries (Highly Perishable)">Leafy Vegetables & Berries (Highly Perishable)</option>
                <option value="Soybean, Wheat & Pulses (Non-Perishable Grains)">Soybean, Wheat & Pulses (Non-Perishable Grains)</option>
                <option value="Cotton Bales & Fiber">Cotton Bales & Fiber</option>
              </select>
            </div>

            <button
              id="optimize-logistics-btn"
              type="button"
              onClick={fetchLogistics}
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Calculating Route...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{t.optimizeRouteBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Plan Display */}
        <div className="lg:col-span-7 space-y-6">
          {loading && !plan && (
            <div className="bg-white rounded-3xl p-12 text-center border border-indigo-100 shadow-sm space-y-4">
              <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mx-auto" />
              <h3 className="text-base font-bold text-slate-900">Optimizing Vehicle Sizing & Freight...</h3>
            </div>
          )}

          {plan && (
            <>
              {/* 3 Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="bg-white rounded-3xl p-4 border border-indigo-100 shadow-xs space-y-1">
                  <div className="text-[11px] text-slate-400 font-semibold">{t.recommendedVehicle}</div>
                  <div className="text-base font-bold text-indigo-950">{plan.recommendedVehicle}</div>
                  <div className="text-[10px] text-emerald-700 font-medium">Optimal payload capacity</div>
                </div>

                <div className="bg-white rounded-3xl p-4 border border-indigo-100 shadow-xs space-y-1">
                  <div className="text-[11px] text-slate-400 font-semibold">{t.estimatedCost}</div>
                  <div className="text-2xl font-black text-slate-900">₹{plan.estimatedCost.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] text-slate-500 font-medium">Includes loading / diesel</div>
                </div>

                <div className="bg-white rounded-3xl p-4 border border-indigo-100 shadow-xs space-y-1">
                  <div className="text-[11px] text-slate-400 font-semibold">Distance & Time</div>
                  <div className="text-base font-bold text-slate-900">{plan.estimatedDistanceKm} km</div>
                  <div className="text-[10px] text-indigo-700 font-medium">⏱️ ~{plan.estimatedTime}</div>
                </div>
              </div>

              {/* Transit Route Plan */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-indigo-600" />
                  <span>Transit Route & Best Timing</span>
                </h3>

                <div className="bg-indigo-50/60 rounded-2xl p-4 border border-indigo-100 space-y-2 text-xs">
                  <div className="font-bold text-indigo-950">
                    🛣️ Suggested Route: {plan.transitRoute}
                  </div>
                  <div className="text-slate-700">
                    <span className="font-bold">⏰ Best Dispatch Window:</span> {plan.bestTimeToDepart}
                  </div>
                </div>
              </div>

              {/* Storage & Post-Harvest Packaging */}
              <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>{t.packagingGuidelines}</span>
                </h3>

                <div className="space-y-2.5">
                  {plan.packagingTips?.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 p-3 rounded-2xl border border-slate-200/80 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Local Pooling Option */}
              {plan.sharedTransportOption && (
                <div className="bg-gradient-to-r from-emerald-800 to-teal-800 text-white rounded-2xl p-4 text-xs font-medium shadow-md flex items-center gap-3">
                  <Truck className="w-5 h-5 text-amber-300 shrink-0" />
                  <div>
                    <span className="font-bold block text-emerald-200">Local Farmer Pooling Opportunity:</span>
                    <span>{plan.sharedTransportOption}</span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
