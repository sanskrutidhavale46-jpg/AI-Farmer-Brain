export type AppLanguage = 'en' | 'mr' | 'hi';

export interface FarmerProfile {
  name: string;
  phone: string;
  state: string;
  district: string;
  village: string;
  landSizeAcres: number;
  primaryCrops: string[];
  soilType: string;
  waterSource: string;
}

export interface WeatherCondition {
  currentTemp: number;
  feelsLike: number;
  condition: string;
  conditionIcon: string;
  humidity: number;
  rainProbability: number;
  windSpeed: number; // km/h
  uvIndex: number;
  soilMoisture: number; // %
  sprayingSuitability: 'Excellent' | 'Good' | 'Fair' | 'Avoid';
  sprayingNote: string;
  irrigationAdvice: string;
  sowingAdvice: string;
  harvestingPrecautions: string;
  alerts: WeatherAlert[];
  dailyForecast: DayForecast[];
}

export interface WeatherAlert {
  id: string;
  severity: 'warning' | 'info' | 'critical';
  title: string;
  description: string;
  time: string;
}

export interface DayForecast {
  day: string;
  date: string;
  maxTemp: number;
  minTemp: number;
  rainChance: number;
  condition: string;
  icon: string;
}

export interface AgronomyRecommendation {
  recommendedCrops: {
    name: string;
    suitabilityScore: number;
    duration: string;
    expectedYield: string;
    estimatedProfit: string;
    reason: string;
  }[];
  seedVarieties: {
    varietyName: string;
    characteristics: string;
    seedRatePerAcre: string;
  }[];
  fertilizerPlan: {
    stage: string;
    timing: string;
    nutrients: string;
    notes: string;
  }[];
  cultivationPractices: string[];
  expectedChallenges: {
    risk: string;
    solution: string;
  }[];
  summaryTip: string;
}

export interface DiseaseScanResult {
  detectedDisease: string;
  scientificName?: string;
  confidence: number;
  severity: 'Low' | 'Moderate' | 'High' | 'None' | string;
  symptoms: string[];
  possibleCause: string;
  treatment: {
    type: string;
    action: string;
  }[];
  prevention: string[];
  expertWarning: string;
  sampleImage?: string;
}

export interface IrrigationAnalysis {
  irrigationRequired: boolean;
  urgency: string;
  recommendedTime: string;
  recommendedDuration: string;
  recommendedFrequency: string;
  waterVolume: string;
  statusText: string;
  suggestions: string[];
}

export interface MarketPriceForecast {
  crop: string;
  mandi: string;
  location: string;
  currentPrice: number;
  modalPrice: number;
  msp: number;
  trend: 'up' | 'down' | 'stable';
  forecastPrice: number;
  suggestedSellingWindow: string;
  chartData: {
    month: string;
    price: number;
    modal?: number;
    isForecast?: boolean;
  }[];
  nearbyMandis: {
    name: string;
    distance: string;
    price: number;
    arrivals: string;
  }[];
  disclaimer: string;
}

export interface RiskDimension {
  category: string;
  name: string;
  score: number;
  level: 'Low' | 'Medium' | 'High';
  details: string;
  mitigation: string;
}

export interface RiskAssessment {
  overallScore: number;
  overallLevel: string;
  dimensions: RiskDimension[];
  actionItems: string[];
}

export interface LogisticsPlan {
  recommendedVehicle: string;
  estimatedDistanceKm: number;
  estimatedTime: string;
  estimatedCost: number;
  transitRoute: string;
  bestTimeToDepart: string;
  packagingTips: string[];
  sharedTransportOption?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}
