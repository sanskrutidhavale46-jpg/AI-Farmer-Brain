import React from 'react';
import { AppLanguage, WeatherCondition } from '../types';
import { translations } from '../translations';
import { 
  CloudSun, 
  CloudRain, 
  Sun, 
  Wind, 
  Droplets, 
  Thermometer, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Volume2, 
  Sparkles,
  Calendar,
  Compass,
  Gauge
} from 'lucide-react';

interface WeatherPageProps {
  language: AppLanguage;
  weather: WeatherCondition;
  onSpeak: (text: string) => void;
}

export const WeatherPage: React.FC<WeatherPageProps> = ({
  language,
  weather,
  onSpeak,
}) => {
  const t = translations[language];

  const handleVoiceRead = () => {
    const textToRead = language === 'mr'
      ? `आजचे तापमान ${weather.currentTemp} अंश सेल्सिअस असून पावसाची शक्यता ${weather.rainProbability} टक्के आहे. फवारणीसाठी योग्य वेळ: ${weather.sprayingNote}`
      : language === 'hi'
      ? `आज का तापमान ${weather.currentTemp} डिग्री सेल्सियस है और बारिश की संभावना ${weather.rainProbability}% है। छिड़काव सलाह: ${weather.sprayingNote}`
      : `Current temperature is ${weather.currentTemp}°C with rain chance of ${weather.rainProbability}%. Spraying condition: ${weather.sprayingNote}`;
    onSpeak(textToRead);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-900 via-blue-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-sky-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-800/80 text-sky-200 text-xs font-semibold">
            <CloudSun className="w-3.5 h-3.5 text-sky-300" />
            <span>Hyper-Local Micro-Climate Agricultural Radar</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{t.weatherInsightsTitle}</h1>
          <p className="text-xs sm:text-sm text-sky-100 max-w-2xl">{t.weatherSubtitle}</p>
        </div>

        <button
          id="weather-voice-btn"
          type="button"
          onClick={handleVoiceRead}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" />
          <span>{t.voiceReadAloud}</span>
        </button>
      </div>

      {/* Real-time Weather Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Current Weather Highlights */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Current Weather Card */}
          <div className="bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 text-white rounded-3xl p-6 shadow-md space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-bold text-sky-200 tracking-wider">
                  Live Farm Conditions
                </span>
                <h2 className="text-4xl sm:text-5xl font-black tracking-tight mt-1">
                  {weather.currentTemp}°C
                </h2>
                <p className="text-xs text-sky-100 mt-1">
                  Feels like {weather.feelsLike}°C • {weather.condition}
                </p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-amber-300 shadow-inner">
                <Sun className="w-10 h-10 animate-spin-slow" />
              </div>
            </div>

            {/* 4 Core Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-white/10 rounded-xl p-3 backdrop-blur-xs space-y-1">
                <div className="flex items-center justify-between text-xs text-sky-200">
                  <span>Humidity</span>
                  <Droplets className="w-3.5 h-3.5 text-sky-300" />
                </div>
                <div className="text-xl font-bold text-white">{weather.humidity}%</div>
                <div className="text-[10px] text-sky-200">Comfortable</div>
              </div>

              <div className="bg-white/10 rounded-xl p-3 backdrop-blur-xs space-y-1">
                <div className="flex items-center justify-between text-xs text-sky-200">
                  <span>Rain Probability</span>
                  <CloudRain className="w-3.5 h-3.5 text-sky-300" />
                </div>
                <div className="text-xl font-bold text-white">{weather.rainProbability}%</div>
                <div className="text-[10px] text-sky-200">Low likelihood</div>
              </div>

              <div className="bg-white/10 rounded-xl p-3 backdrop-blur-xs space-y-1">
                <div className="flex items-center justify-between text-xs text-sky-200">
                  <span>Wind Speed</span>
                  <Wind className="w-3.5 h-3.5 text-sky-300" />
                </div>
                <div className="text-xl font-bold text-white">{weather.windSpeed} km/h</div>
                <div className="text-[10px] text-emerald-300 font-semibold">Safe for Sprays</div>
              </div>

              <div className="bg-white/10 rounded-xl p-3 backdrop-blur-xs space-y-1">
                <div className="flex items-center justify-between text-xs text-sky-200">
                  <span>UV Index</span>
                  <Gauge className="w-3.5 h-3.5 text-sky-300" />
                </div>
                <div className="text-xl font-bold text-white">{weather.uvIndex} / 10</div>
                <div className="text-[10px] text-amber-300">Moderate</div>
              </div>
            </div>
          </div>

          {/* Active Weather Alerts */}
          <div className="bg-white rounded-3xl p-5 border border-sky-100 shadow-sm space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>Active Agricultural Alerts</span>
            </h3>

            <div className="space-y-2.5">
              {weather.alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-2xl border text-xs space-y-1 ${
                    alert.severity === 'warning'
                      ? 'bg-amber-50 border-amber-200 text-amber-950'
                      : 'bg-sky-50 border-sky-200 text-sky-950'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>{alert.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/70">
                      {alert.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-normal leading-relaxed">
                    {alert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Agricultural Recommendations & 7-Day Forecast */}
        <div className="lg:col-span-7 space-y-6">
          {/* 4 Precision Farming Action Windows */}
          <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Smart Farming Weather Advisories</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Spraying Suitability */}
              <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-200/80 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-950">{t.sprayingSuitability}</span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-600 text-white">
                    {weather.sprayingSuitability}
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-normal leading-relaxed">
                  {weather.sprayingNote}
                </p>
              </div>

              {/* Irrigation Timing */}
              <div className="bg-cyan-50/70 rounded-2xl p-4 border border-cyan-200/80 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-950">{t.irrigationTiming}</span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-cyan-600 text-white">
                    Optimal
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-normal leading-relaxed">
                  {weather.irrigationAdvice}
                </p>
              </div>

              {/* Sowing Window */}
              <div className="bg-amber-50/70 rounded-2xl p-4 border border-amber-200/80 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-950">{t.sowingWindow}</span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-600 text-white">
                    Favorable
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-normal leading-relaxed">
                  {weather.sowingAdvice}
                </p>
              </div>

              {/* Harvesting Precautions */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{t.harvestPrecautions}</span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-800 text-white">
                    Safe
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-normal leading-relaxed">
                  {weather.harvestingPrecautions}
                </p>
              </div>
            </div>
          </div>

          {/* 7-Day Farm Forecast Table / Cards */}
          <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-600" />
              <span>{t.sevenDayForecast}</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {weather.dailyForecast.map((day, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl p-3 text-center border space-y-1.5 transition-all ${
                    idx === 0
                      ? 'bg-sky-50/80 border-sky-300 ring-1 ring-sky-400/40'
                      : 'bg-slate-50 border-slate-200/80 hover:bg-sky-50/40'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{day.day}</div>
                  <div className="text-[10px] text-slate-400 font-medium">{day.date.split(',')[0]}</div>
                  
                  <div className="py-1">
                    {day.rainChance > 40 ? (
                      <CloudRain className="w-6 h-6 text-sky-600 mx-auto" />
                    ) : day.rainChance > 20 ? (
                      <CloudSun className="w-6 h-6 text-amber-500 mx-auto" />
                    ) : (
                      <Sun className="w-6 h-6 text-amber-500 mx-auto" />
                    )}
                  </div>

                  <div className="text-xs font-black text-slate-900">
                    {day.maxTemp}° <span className="text-slate-400 font-normal text-[10px]">{day.minTemp}°</span>
                  </div>

                  <div className="text-[10px] font-semibold text-sky-700">
                    🌧️ {day.rainChance}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
