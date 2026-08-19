import React from 'react';
import { AppLanguage, RiskAssessment } from '../types';
import { translations } from '../translations';
import { initialRiskData } from '../data/mockData';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Volume2, 
  CloudRain, 
  Bug, 
  Droplets, 
  TrendingDown, 
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface RiskAdvisorPageProps {
  language: AppLanguage;
  onSpeak: (text: string) => void;
}

export const RiskAdvisorPage: React.FC<RiskAdvisorPageProps> = ({
  language,
  onSpeak,
}) => {
  const t = translations[language];
  const risk = initialRiskData;

  const handleVoiceRead = () => {
    const textToRead = language === 'mr'
      ? `एकूण शेती जोखीम स्तर: ${risk.overallScore} टक्के (${risk.overallLevel}). मुख्य उपाय: ${risk.actionItems[0]}`
      : language === 'hi'
      ? `कुल खेत जोखिम स्तर: ${risk.overallScore}% (${risk.overallLevel})। मुख्य उपाय: ${risk.actionItems[0]}`
      : `Overall farm risk level is ${risk.overallScore}% (${risk.overallLevel}). Top priority action: ${risk.actionItems[0]}`;
    onSpeak(textToRead);
  };

  const getDimensionIcon = (category: string) => {
    switch (category) {
      case 'weather': return CloudRain;
      case 'disease': return Bug;
      case 'pest': return Bug;
      case 'water': return Droplets;
      case 'market': return TrendingDown;
      default: return AlertTriangle;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-red-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-rose-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-800/80 text-rose-200 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-300" />
            <span>5-Pillar Holistic Agricultural Risk Matrix</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{t.riskAdvisorTitle}</h1>
          <p className="text-xs sm:text-sm text-rose-100 max-w-2xl">{t.riskSubtitle}</p>
        </div>

        <button
          id="risk-voice-btn"
          type="button"
          onClick={handleVoiceRead}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" />
          <span>{t.voiceReadAloud}</span>
        </button>
      </div>

      {/* Grid: Overall Risk Gauge and Priority Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Overall Risk Score Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-rose-100 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>{t.riskScore}</span>
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                Live Calculated
              </span>
            </div>

            {/* Visual Gauge Circle */}
            <div className="text-center py-4 space-y-2">
              <div className="relative inline-flex items-center justify-center">
                <div className="w-36 h-36 rounded-full border-8 border-slate-100 flex flex-col items-center justify-center bg-gradient-to-b from-amber-50 to-emerald-50 shadow-inner">
                  <span className="text-4xl font-black text-slate-900">{risk.overallScore}</span>
                  <span className="text-xs text-slate-400 font-semibold">/ 100</span>
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="text-lg font-extrabold text-amber-700">{risk.overallLevel}</div>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Overall agricultural risk is manageable. Follow early preventive recommendations.
                </p>
              </div>
            </div>
          </div>

          {/* Priority Preventive Protocol Box */}
          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Recommended Farm Protocol</span>
            </div>
            <p className="text-xs text-emerald-800 leading-relaxed font-medium">
              Apply biological pest traps today and delay full crop harvest by 2 weeks for optimal market returns.
            </p>
          </div>
        </div>

        {/* Right: 5 Risk Dimensions Breakdown */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>5 Dimension Threat & Mitigation Analysis</span>
            </h2>

            <div className="space-y-3.5">
              {risk.dimensions.map((dim, idx) => {
                const Icon = getDimensionIcon(dim.category);
                return (
                  <div
                    key={idx}
                    className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2 hover:border-emerald-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-white text-slate-700 border border-slate-200 flex items-center justify-center shadow-2xs">
                          <Icon className="w-4 h-4 text-slate-700" />
                        </div>
                        <span className="text-xs font-bold text-slate-900">{dim.name}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-700">{dim.score}%</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                          dim.level === 'Low'
                            ? 'bg-emerald-100 text-emerald-800'
                            : dim.level === 'Medium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}>
                          {dim.level}
                        </span>
                      </div>
                    </div>

                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          dim.score > 50 ? 'bg-rose-500' : dim.score > 30 ? 'bg-amber-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${dim.score}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                      <div className="text-slate-600 font-normal">
                        <span className="font-semibold text-slate-900">Cause:</span> {dim.details}
                      </div>
                      <div className="text-emerald-800 font-medium">
                        <span className="font-semibold text-slate-900">Prevention:</span> {dim.mitigation}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Checklist */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{t.actionChecklist}</span>
            </h3>

            <div className="space-y-2">
              {risk.actionItems.map((act, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-emerald-50/40 p-3 rounded-2xl border border-emerald-100 font-medium">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
