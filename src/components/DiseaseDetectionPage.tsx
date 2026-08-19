import React, { useState, useRef } from 'react';
import { AppLanguage, DiseaseScanResult } from '../types';
import { translations } from '../translations';
import { sampleDiseaseLeaves } from '../data/mockData';
import { ApiService } from '../services/api';
import { 
  Bug, 
  Upload, 
  Camera, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert, 
  Volume2, 
  Loader2, 
  FlaskConical, 
  HeartHandshake,
  Image as ImageIcon,
  Calculator,
  Printer,
  Copy,
  Check,
  Target
} from 'lucide-react';

interface DiseaseDetectionPageProps {
  language: AppLanguage;
  onSpeak: (text: string) => void;
}

export const DiseaseDetectionPage: React.FC<DiseaseDetectionPageProps> = ({
  language,
  onSpeak,
}) => {
  const t = translations[language];

  const [selectedImage, setSelectedImage] = useState<string | null>(sampleDiseaseLeaves[0].image);
  const [cropName, setCropName] = useState<string>('Tomato');
  const [symptomsNote, setSymptomsNote] = useState<string>('Brown spots with yellow rings on leaves');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<DiseaseScanResult | null>(null);

  // Spray Dosage Calculator State
  const [sprayerType, setSprayerType] = useState<'knapsack' | 'tractor' | 'custom'>('knapsack');
  const [tankCapacityLiters, setTankCapacityLiters] = useState<number>(15);
  const [fieldAreaAcres, setFieldAreaAcres] = useState<number>(1.5);
  const [copied, setCopied] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectSample = (sample: typeof sampleDiseaseLeaves[0]) => {
    setSelectedImage(sample.image);
    setCropName(sample.crop);
    setSymptomsNote(sample.description);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    setLoading(true);
    try {
      const data = await ApiService.detectDisease({
        imageBase64: selectedImage,
        cropName,
        symptomsNote,
        language,
      });
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (!result && !loading && selectedImage) {
      handleAnalyze();
    }
  }, [language]);

  const handleVoiceRead = () => {
    if (!result) return;
    const textToRead = language === 'mr'
      ? `रोगाचे नाव: ${result.detectedDisease}. अचूकता ${result.confidence} टक्के. उपाय: ${result.treatment?.[0]?.action}.`
      : language === 'hi'
      ? `रोग का नाम: ${result.detectedDisease}. सटीकता ${result.confidence} प्रतिशत. उपचार: ${result.treatment?.[0]?.action}.`
      : `Detected Disease is ${result.detectedDisease} with ${result.confidence}% confidence. Treatment: ${result.treatment?.[0]?.action}.`;
    onSpeak(textToRead);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPrescription = () => {
    if (!result) return;
    const text = `🌾 AI Farmer Brain - Plant Pathology Diagnosis
Crop: ${cropName}
Disease: ${result.detectedDisease} (${result.scientificName || 'Fungal/Bacterial Complex'})
Confidence: ${result.confidence}% | Severity: ${result.severity}

Key Treatments:
1. ${result.treatment?.[0]?.type}: ${result.treatment?.[0]?.action}
2. ${result.treatment?.[1]?.type || 'Prevention'}: ${result.treatment?.[1]?.action || result.prevention?.[0]}

Dosage Guide:
- For 15L Knapsack Tank: ~40ml Neem Oil or ~35g Fungicide
- Always spray in early morning (07:00 AM - 10:30 AM).`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Dosage math
  const estimatedTanksNeeded = Math.ceil(fieldAreaAcres * (sprayerType === 'knapsack' ? 8 : 1));
  const totalWaterLiters = fieldAreaAcres * 120; // ~120L water per acre
  const chemicalDosageGrams = (tankCapacityLiters * 2.5); // ~2.5g per Liter

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-900 via-orange-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-amber-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-800/80 text-amber-200 text-xs font-semibold">
            <Bug className="w-3.5 h-3.5 text-amber-300" />
            <span>AI Computer Vision Pathology Scanner</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{t.diseaseDetectionTitle}</h1>
          <p className="text-xs sm:text-sm text-amber-100 max-w-2xl">{t.diseaseSubtitle}</p>
        </div>

        {result && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              id="copy-rx-btn"
              type="button"
              onClick={handleCopyPrescription}
              className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white/20 hover:bg-white/30 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
              title="Copy Prescription"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Share Rx'}</span>
            </button>

            <button
              id="print-rx-btn"
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white/20 hover:bg-white/30 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
              title="Print Prescription"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>

            <button
              id="disease-voice-btn"
              type="button"
              onClick={handleVoiceRead}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>{t.voiceReadAloud}</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Scanner Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Upload & Preview Card */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-amber-100 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Camera className="w-4 h-4 text-amber-600" />
              <span>{t.uploadLeafPrompt}</span>
            </h2>
            <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
              High-Res Vision
            </span>
          </div>

          {/* Image Display Area with Vision Detection Highlight */}
          <div className="relative group rounded-2xl overflow-hidden border-2 border-dashed border-amber-300/80 bg-amber-50/40 p-4 text-center">
            {selectedImage ? (
              <div className="space-y-3">
                <div className="relative h-64 w-full rounded-xl overflow-hidden bg-slate-950 shadow-inner">
                  <img
                    src={selectedImage}
                    alt="Uploaded leaf"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Simulated AI Pathology Bounding Box */}
                  {result && (
                    <div className="absolute inset-x-12 inset-y-10 border-2 border-dashed border-amber-400 bg-amber-500/10 rounded-xl animate-pulse flex flex-col justify-between p-2 pointer-events-none">
                      <div className="bg-amber-500 text-slate-950 text-[10px] font-bold px-1.5 py-0.5 rounded w-fit flex items-center gap-1 shadow-md">
                        <Target className="w-3 h-3" />
                        <span>Lesion Target Area</span>
                      </div>
                      <div className="self-end bg-slate-900/90 text-amber-300 text-[9px] font-mono px-1.5 py-0.5 rounded">
                        Confidence: {result.confidence}%
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-2 right-2 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded">
                    Ready for AI Diagnosis
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Change Image</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedImage(null);
                      setResult(null);
                    }}
                    className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="py-12 px-4 cursor-pointer space-y-3"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-xs">
                  <Upload className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-900">{t.dragDropOrClick}</p>
                  <p className="text-[11px] text-slate-500">Supports JPG, PNG, WEBP (Clear leaf or stem photo)</p>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>

          {/* Crop & Note Inputs */}
          <div className="space-y-3 text-xs font-semibold text-slate-700">
            <div className="space-y-1">
              <label className="block text-slate-700">Crop Name</label>
              <input
                type="text"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                placeholder="e.g. Tomato / Potato / Wheat"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-amber-600 focus:outline-hidden font-normal text-xs text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-slate-700">Visible Symptoms (Optional)</label>
              <input
                type="text"
                value={symptomsNote}
                onChange={(e) => setSymptomsNote(e.target.value)}
                placeholder="e.g. Yellowing edges, black spots, curled leaves"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-amber-600 focus:outline-hidden font-normal text-xs text-slate-900"
              />
            </div>

            <button
              id="analyze-disease-btn"
              type="button"
              onClick={handleAnalyze}
              disabled={!selectedImage || loading}
              className="w-full py-3.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyzing Cellular Leaf Pathology...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>{t.analyzeDiseaseBtn}</span>
                </>
              )}
            </button>
          </div>

          {/* 1-Click Sample Leaf Gallery */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
              <span>{t.orChooseSample}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {sampleDiseaseLeaves.map((sample) => (
                <div
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  className={`group relative rounded-xl overflow-hidden border cursor-pointer transition-all ${
                    selectedImage === sample.image
                      ? 'border-amber-500 ring-2 ring-amber-400'
                      : 'border-slate-200 hover:border-amber-300'
                  }`}
                >
                  <img
                    src={sample.image}
                    alt={sample.crop}
                    className="h-14 w-full object-cover group-hover:scale-110 transition-transform"
                  />
                  <div className="p-1 text-[10px] font-bold text-slate-900 truncate bg-white">
                    {sample.crop}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Diagnosis Results Card */}
        <div className="lg:col-span-7 space-y-6">
          {loading && !result && (
            <div className="bg-white rounded-3xl p-12 text-center border border-amber-100 shadow-xs space-y-4">
              <Loader2 className="w-10 h-10 text-amber-600 animate-spin mx-auto" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">Diagnosing Leaf Image...</h3>
                <p className="text-xs text-slate-500">
                  Segmenting necrotic rings, measuring chlorophyll degradation, and querying pathogen databases...
                </p>
              </div>
            </div>
          )}

          {result && (
            <>
              {/* Main Diagnosis Summary Card */}
              <div className="bg-white rounded-3xl p-6 border border-amber-100 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      Diagnosis Result
                    </span>
                    <h2 className="text-xl font-black text-slate-900 mt-1">
                      {result.detectedDisease}
                    </h2>
                    {result.scientificName && (
                      <p className="text-xs italic text-slate-500 font-serif">
                        Pathogen: {result.scientificName}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-[10px] text-slate-400 font-semibold">{t.confidence}</div>
                      <div className="text-xl font-black text-emerald-700">{result.confidence}%</div>
                    </div>
                    <div className={`px-3 py-1 rounded-xl text-xs font-bold ${
                      result.severity?.toLowerCase().includes('high')
                        ? 'bg-rose-100 text-rose-800'
                        : result.severity?.toLowerCase().includes('none')
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {t.severity}: {result.severity}
                    </div>
                  </div>
                </div>

                {/* Symptoms & Possible Cause */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 space-y-2">
                    <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>{t.symptoms}</span>
                    </h3>
                    <ul className="space-y-1.5 text-slate-600">
                      {result.symptoms?.map((sym, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-amber-600 font-bold">•</span>
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 space-y-2">
                    <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                      <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t.possibleCause}</span>
                    </h3>
                    <p className="text-slate-600 leading-relaxed font-normal">
                      {result.possibleCause}
                    </p>
                  </div>
                </div>
              </div>

              {/* Treatment Protocols (Bio vs Chemical) */}
              <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <HeartHandshake className="w-5 h-5 text-emerald-600" />
                  <span>{t.treatment}</span>
                </h2>

                <div className="space-y-3">
                  {result.treatment?.map((treat, idx) => (
                    <div
                      key={idx}
                      className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-200/80 space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">
                          ✓
                        </span>
                        <span className="text-xs font-bold text-emerald-950">{treat.type}</span>
                      </div>
                      <p className="text-xs text-slate-700 pl-7 font-normal leading-relaxed">
                        {treat.action}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Spray Dosage Tank Calculator */}
              <div className="bg-gradient-to-br from-emerald-900 to-green-950 text-white rounded-3xl p-6 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-emerald-800/80 pb-3">
                  <h3 className="text-sm font-bold flex items-center gap-2 text-emerald-200">
                    <Calculator className="w-4 h-4 text-amber-300" />
                    <span>Spray Tank Dosage & Water Volume Calculator</span>
                  </h3>
                  <span className="text-[10px] bg-emerald-800 px-2 py-0.5 rounded font-mono text-emerald-200">
                    Precision Agronomy
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-emerald-300 font-medium">Sprayer Equipment</label>
                    <select
                      value={sprayerType}
                      onChange={(e) => {
                        const val = e.target.value as 'knapsack' | 'tractor' | 'custom';
                        setSprayerType(val);
                        setTankCapacityLiters(val === 'knapsack' ? 15 : val === 'tractor' ? 200 : 25);
                      }}
                      className="w-full bg-emerald-950/80 border border-emerald-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden"
                    >
                      <option value="knapsack">Knapsack Backpack (15 L)</option>
                      <option value="tractor">Tractor Boom Sprayer (200 L)</option>
                      <option value="custom">Power Sprayer Drum (25 L)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-emerald-300 font-medium">Tank Capacity (L)</label>
                    <input
                      type="number"
                      value={tankCapacityLiters}
                      onChange={(e) => setTankCapacityLiters(Number(e.target.value) || 15)}
                      className="w-full bg-emerald-950/80 border border-emerald-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-emerald-300 font-medium">Field Area (Acres)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={fieldAreaAcres}
                      onChange={(e) => setFieldAreaAcres(Number(e.target.value) || 1)}
                      className="w-full bg-emerald-950/80 border border-emerald-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Computed Dosage Output Cards */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="bg-emerald-950/60 p-3 rounded-2xl border border-emerald-800/60 text-center">
                    <div className="text-[10px] text-emerald-300 font-semibold">Per Tank Dosage</div>
                    <div className="text-base font-black text-amber-300 mt-0.5">
                      {chemicalDosageGrams} g / ml
                    </div>
                    <div className="text-[9px] text-emerald-400">Chemical or Neem Oil</div>
                  </div>

                  <div className="bg-emerald-950/60 p-3 rounded-2xl border border-emerald-800/60 text-center">
                    <div className="text-[10px] text-emerald-300 font-semibold">Tanks Required</div>
                    <div className="text-base font-black text-white mt-0.5">
                      {estimatedTanksNeeded} Tanks
                    </div>
                    <div className="text-[9px] text-emerald-400">for {fieldAreaAcres} Acres</div>
                  </div>

                  <div className="bg-emerald-950/60 p-3 rounded-2xl border border-emerald-800/60 text-center">
                    <div className="text-[10px] text-emerald-300 font-semibold">Total Solution</div>
                    <div className="text-base font-black text-emerald-200 mt-0.5">
                      {totalWaterLiters} Liters
                    </div>
                    <div className="text-[9px] text-emerald-400">Clean spray water</div>
                  </div>
                </div>
              </div>

              {/* Long-term Prevention */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t.prevention}</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-700">
                  {result.prevention?.map((prev, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{prev}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Official Expert Warning Box */}
              <div className="bg-amber-50 rounded-2xl p-4 border border-amber-300/80 text-amber-900 text-xs flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-bold text-amber-950">Expert Advisory Notice</div>
                  <p className="text-amber-800 text-[11px] font-normal leading-relaxed">
                    {result.expertWarning || t.expertWarning}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
