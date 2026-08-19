import React, { useState, useEffect } from 'react';
import { AppLanguage, IrrigationAnalysis } from '../types';
import { translations } from '../translations';
import { ApiService } from '../services/api';
import { 
  Droplets, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Volume2, 
  Activity, 
  Sliders, 
  Layers, 
  Cpu, 
  ShieldCheck,
  Loader2,
  Calendar,
  Power,
  Gauge,
  Zap,
  TrendingDown
} from 'lucide-react';

interface SmartIrrigationPageProps {
  language: AppLanguage;
  onSpeak: (text: string) => void;
}

export const SmartIrrigationPage: React.FC<SmartIrrigationPageProps> = ({
  language,
  onSpeak,
}) => {
  const t = translations[language];

  const [mode, setMode] = useState<'sensor' | 'manual'>('sensor');
  const [soilMoisture, setSoilMoisture] = useState<number>(38);
  const [temperature, setTemperature] = useState<number>(31);
  const [humidity, setHumidity] = useState<number>(62);
  const [cropType, setCropType] = useState<string>('Soybean (Vegetative)');
  const [recentRainfall, setRecentRainfall] = useState<number>(0);
  const [waterAvailability, setWaterAvailability] = useState<string>('Borewell & Drip Line');

  const [loading, setLoading] = useState<boolean>(false);
  const [decision, setDecision] = useState<IrrigationAnalysis | null>(null);

  // Live Simulated Pump State
  const [isPumpOn, setIsPumpOn] = useState<boolean>(false);
  const [pumpRuntimeSeconds, setPumpRuntimeSeconds] = useState<number>(0);

  useEffect(() => {
    let interval: any = null;
    if (isPumpOn) {
      interval = setInterval(() => {
        setPumpRuntimeSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPumpOn]);

  const calculateIrrigation = async () => {
    setLoading(true);
    try {
      const data = await ApiService.calculateIrrigation({
        soilMoisture,
        temperature,
        humidity,
        cropType,
        recentRainfall,
        waterAvailability,
        language,
      });
      setDecision(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculateIrrigation();
  }, [soilMoisture, temperature, recentRainfall, language]);

  const handleVoiceRead = () => {
    if (!decision) return;
    const textToRead = language === 'mr'
      ? `सिंचन स्थिती: ${decision.statusText}. पाणी देण्याची वेळ: ${decision.recommendedTime}. कालावधी: ${decision.recommendedDuration}.`
      : language === 'hi'
      ? `सिंचाई स्थिति: ${decision.statusText}. सिंचाई का समय: ${decision.recommendedTime}. अवधि: ${decision.recommendedDuration}.`
      : `Irrigation Status: ${decision.statusText}. Best Time: ${decision.recommendedTime}. Duration: ${decision.recommendedDuration}.`;
    onSpeak(textToRead);
  };

  const pumpedLiters = Math.round(pumpRuntimeSeconds * 4.2); // ~4.2L/sec flow rate
  const powerUnits = (pumpRuntimeSeconds * 0.0014).toFixed(2); // ~5HP motor consumption

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-cyan-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-teal-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-800/80 text-teal-200 text-xs font-semibold">
            <Droplets className="w-3.5 h-3.5 text-cyan-300" />
            <span>Precision Evapotranspiration Water Balancer</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{t.smartIrrigationTitle}</h1>
          <p className="text-xs sm:text-sm text-teal-100 max-w-2xl">{t.irrigationSubtitle}</p>
        </div>

        {decision && (
          <button
            id="irrigation-voice-btn"
            type="button"
            onClick={handleVoiceRead}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>{t.voiceReadAloud}</span>
          </button>
        )}
      </div>

      {/* Grid: Inputs / Mode toggle and Big Decision Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Sensor / Manual Settings */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-cyan-100 shadow-xs space-y-6">
          {/* Mode Switcher */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-600" />
              <span>Soil & Weather Inputs</span>
            </h2>

            <div className="flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setMode('sensor');
                  setSoilMoisture(38);
                }}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                  mode === 'sensor'
                    ? 'bg-cyan-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Cpu className="w-3.5 h-3.5 inline mr-1" />
                IoT Sensor
              </button>
              <button
                type="button"
                onClick={() => setMode('manual')}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                  mode === 'manual'
                    ? 'bg-cyan-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sliders className="w-3.5 h-3.5 inline mr-1" />
                Manual
              </button>
            </div>
          </div>

          <div className="space-y-4 text-xs font-semibold text-slate-700">
            {/* Soil Moisture Slider */}
            <div className="space-y-2 bg-cyan-50/50 rounded-2xl p-4 border border-cyan-100">
              <div className="flex items-center justify-between">
                <label className="text-slate-900 font-bold">{t.soilMoistureTitle}</label>
                <span className={`text-base font-black px-2 py-0.5 rounded ${
                  soilMoisture < 45 ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
                }`}>
                  {soilMoisture}%
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                value={soilMoisture}
                onChange={(e) => setSoilMoisture(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-normal">
                <span>10% (Dry / Wilted)</span>
                <span>50% (Ideal)</span>
                <span>90% (Saturated)</span>
              </div>
            </div>

            {/* Crop Type */}
            <div className="space-y-1">
              <label className="block text-slate-700">{t.selectedCropTitle}</label>
              <select
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-cyan-600 focus:outline-hidden font-normal text-xs text-slate-900"
              >
                <option value="Soybean (Vegetative)">Soybean (Vegetative Stage)</option>
                <option value="Cotton (Squaring / Flowering)">Cotton (Squaring / Flowering Stage)</option>
                <option value="Tomato (Fruit Setting)">Tomato (Fruit Setting Stage)</option>
                <option value="Wheat (Crown Root Initiation)">Wheat (Crown Root Initiation)</option>
                <option value="Onion (Bulb Formation)">Onion (Bulb Formation Stage)</option>
                <option value="Sugarcane (Grand Growth)">Sugarcane (Grand Growth)</option>
              </select>
            </div>

            {/* Temperature & Humidity */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-slate-700">Temperature (°C)</label>
                <input
                  type="number"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-cyan-600 focus:outline-hidden font-normal text-xs text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-slate-700">Humidity (%)</label>
                <input
                  type="number"
                  value={humidity}
                  onChange={(e) => setHumidity(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-cyan-600 focus:outline-hidden font-normal text-xs text-slate-900"
                />
              </div>
            </div>

            {/* Recent Rainfall */}
            <div className="space-y-1">
              <label className="block text-slate-700">Recent Rainfall in Last 24 Hours (mm)</label>
              <input
                type="number"
                value={recentRainfall}
                onChange={(e) => setRecentRainfall(Number(e.target.value))}
                placeholder="0 mm"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-cyan-600 focus:outline-hidden font-normal text-xs text-slate-900"
              />
            </div>
          </div>

          {/* Live Drip Pump Controller Simulator */}
          <div className="bg-slate-900 text-white rounded-2xl p-4 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Power className={`w-4 h-4 ${isPumpOn ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
                <span className="text-xs font-bold">5HP Drip Motor Controller</span>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                isPumpOn ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
              }`}>
                {isPumpOn ? 'RUNNING' : 'STANDBY'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-800/80 p-2 rounded-xl">
                <div className="text-[10px] text-slate-400">Runtime</div>
                <div className="font-mono font-bold text-white text-sm mt-0.5">
                  {formatTime(pumpRuntimeSeconds)}
                </div>
              </div>

              <div className="bg-slate-800/80 p-2 rounded-xl">
                <div className="text-[10px] text-slate-400">Delivered</div>
                <div className="font-mono font-bold text-cyan-300 text-sm mt-0.5">
                  {pumpedLiters} L
                </div>
              </div>

              <div className="bg-slate-800/80 p-2 rounded-xl">
                <div className="text-[10px] text-slate-400">Power</div>
                <div className="font-mono font-bold text-amber-300 text-sm mt-0.5">
                  {powerUnits} kWh
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPumpOn(!isPumpOn)}
              className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                isPumpOn
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              <Power className="w-4 h-4" />
              <span>{isPumpOn ? 'Stop Drip Motor' : 'Start Simulated Drip Cycle'}</span>
            </button>
          </div>
        </div>

        {/* Right: Big Irrigation Decision Card & Water Saving Practices */}
        <div className="lg:col-span-7 space-y-6">
          {loading && !decision && (
            <div className="bg-white rounded-3xl p-12 text-center border border-cyan-100 shadow-xs space-y-4">
              <Loader2 className="w-10 h-10 text-cyan-600 animate-spin mx-auto" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">Calculating Water Balance...</h3>
                <p className="text-xs text-slate-500">Estimating root-zone depletion, transpiration index, and irrigation runtime...</p>
              </div>
            </div>
          )}

          {decision && (
            <>
              {/* Giant Decision Card */}
              <div className={`rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-6 ${
                decision.irrigationRequired
                  ? 'bg-gradient-to-br from-cyan-700 via-teal-800 to-emerald-900'
                  : 'bg-gradient-to-br from-emerald-700 via-green-800 to-teal-950'
              }`}>
                <div className="flex items-center justify-between border-b border-white/20 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-cyan-200">
                    {t.isIrrigationRequired}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-black bg-white/20 backdrop-blur-md">
                    Urgency: {decision.urgency}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                      {decision.irrigationRequired ? t.yesIrrigate : t.noSufficient}
                    </h2>
                    <p className="text-xs sm:text-sm text-cyan-100 font-medium">
                      {decision.statusText}
                    </p>
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white shadow-inner shrink-0">
                    <Droplets className="w-9 h-9" />
                  </div>
                </div>

                {/* Schedule Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="bg-white/10 rounded-2xl p-3.5 backdrop-blur-xs space-y-1">
                    <div className="text-[11px] text-cyan-200 font-medium">{t.recommendedTime}</div>
                    <div className="text-sm font-bold text-white">{decision.recommendedTime}</div>
                  </div>

                  <div className="bg-white/10 rounded-2xl p-3.5 backdrop-blur-xs space-y-1">
                    <div className="text-[11px] text-cyan-200 font-medium">Recommended Duration</div>
                    <div className="text-sm font-bold text-white">{decision.recommendedDuration}</div>
                  </div>

                  <div className="bg-white/10 rounded-2xl p-3.5 backdrop-blur-xs space-y-1">
                    <div className="text-[11px] text-cyan-200 font-medium">Volume Required</div>
                    <div className="text-sm font-bold text-white">{decision.waterVolume}</div>
                  </div>
                </div>
              </div>

              {/* Water & Electricity Savings Audit */}
              <div className="bg-white rounded-3xl p-5 border border-cyan-100 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-cyan-50/60 rounded-2xl border border-cyan-100">
                    <div className="text-[11px] font-semibold text-cyan-800 flex items-center justify-center gap-1">
                      <TrendingDown className="w-3.5 h-3.5" />
                      <span>Water Conserved</span>
                    </div>
                    <div className="text-xl font-black text-cyan-950 mt-1">42%</div>
                    <div className="text-[10px] text-cyan-700">vs conventional flood</div>
                  </div>

                  <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-100">
                    <div className="text-[11px] font-semibold text-emerald-800 flex items-center justify-center gap-1">
                      <Zap className="w-3.5 h-3.5" />
                      <span>Electricity Saved</span>
                    </div>
                    <div className="text-xl font-black text-emerald-950 mt-1">~18 kWh</div>
                    <div className="text-[10px] text-emerald-700">per weekly cycle</div>
                  </div>

                  <div className="p-3 bg-amber-50/60 rounded-2xl border border-amber-100">
                    <div className="text-[11px] font-semibold text-amber-800 flex items-center justify-center gap-1">
                      <Gauge className="w-3.5 h-3.5" />
                      <span>Drip Pressure</span>
                    </div>
                    <div className="text-xl font-black text-amber-950 mt-1">1.2 Bar</div>
                    <div className="text-[10px] text-amber-700">optimal lateral emitter</div>
                  </div>
                </div>
              </div>

              {/* Water Saving Suggestions */}
              <div className="bg-white rounded-3xl p-6 border border-cyan-100 shadow-xs space-y-4">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>{t.waterSavingTips}</span>
                </h3>

                <div className="space-y-2.5">
                  {decision.suggestions?.map((sug, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 p-3 rounded-2xl border border-slate-200/70">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{sug}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
