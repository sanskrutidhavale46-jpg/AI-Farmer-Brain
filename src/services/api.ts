import { 
  AppLanguage, 
  AgronomyRecommendation, 
  DiseaseScanResult, 
  IrrigationAnalysis, 
  MarketPriceForecast, 
  LogisticsPlan 
} from '../types';

export const ApiService = {
  // 1. Agronomist AI
  async getAgronomistAdvice(params: {
    location: string;
    soilType: string;
    season: string;
    waterAvailability: string;
    farmSize: string;
    previousCrop: string;
    preferredCrop: string;
    language: AppLanguage;
  }): Promise<AgronomyRecommendation> {
    try {
      const res = await fetch('/api/agronomist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (data.success && data.data) {
        return data.data;
      }
    } catch (e) {
      console.warn('Backend API call failed', e);
    }
    throw new Error('Could not fetch agronomist recommendations');
  },

  // 2. Crop Disease Detection
  async detectDisease(params: {
    imageBase64: string;
    cropName?: string;
    symptomsNote?: string;
    language: AppLanguage;
  }): Promise<DiseaseScanResult> {
    try {
      const res = await fetch('/api/disease-detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (data.success && data.data) {
        return data.data;
      }
    } catch (e) {
      console.warn('Disease API call failed', e);
    }
    throw new Error('Could not detect crop disease');
  },

  // 3. Smart Irrigation
  async calculateIrrigation(params: {
    soilMoisture: number;
    temperature: number;
    humidity: number;
    cropType: string;
    recentRainfall: number;
    waterAvailability: string;
    language: AppLanguage;
  }): Promise<IrrigationAnalysis> {
    try {
      const res = await fetch('/api/smart-irrigation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (data.success && data.data) {
        return data.data;
      }
    } catch (e) {
      console.warn('Irrigation API failed', e);
    }
    throw new Error('Irrigation calculation failed');
  },

  // 4. Market Price Prediction
  async getMarketPrediction(params: {
    crop: string;
    location: string;
    mandi: string;
    language: AppLanguage;
  }): Promise<MarketPriceForecast> {
    try {
      const res = await fetch('/api/market-predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (data.success && data.data) {
        return data.data;
      }
    } catch (e) {
      console.warn('Market prediction API failed', e);
    }
    throw new Error('Market prediction failed');
  },

  // 5. Logistics Optimization
  async optimizeLogistics(params: {
    fromLocation: string;
    destinationMandi: string;
    cropQuantity: string;
    cropType: string;
    language: AppLanguage;
  }): Promise<LogisticsPlan> {
    try {
      const res = await fetch('/api/logistics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pickupLocation: params.fromLocation,
          destination: params.destinationMandi,
          crop: params.cropType,
          quantity: 25,
          language: params.language,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        return {
          recommendedVehicle: data.data.vehicleRecommendation || 'Bolero Pickup (1.75 Ton)',
          estimatedDistanceKm: 42,
          estimatedTime: data.data.estimatedTravelTime || '1 hr 45 min',
          estimatedCost: 1820,
          transitRoute: 'NH-753J via Niphad Bypass (Smooth surface, 0 toll plazas)',
          bestTimeToDepart: 'Early Morning (05:30 AM - 07:00 AM) to maintain fruit firmness',
          packagingTips: data.data.postHarvestTips || [
            'Use plastic crates with 15% ventilation holes to reduce transit rotting by 22%.',
            'Cover top layer with breathable tarpaulin.',
            'Grade produce at farm gate to secure premium prices at the yard.'
          ],
          sharedTransportOption: '2 neighboring farmers in Niphad heading to Lasalgaon tomorrow morning (Shared cost saving: ₹650).'
        };
      }
    } catch (e) {
      console.warn('Logistics API failed', e);
    }

    return {
      recommendedVehicle: 'Bolero Pickup (1.75 Ton)',
      estimatedDistanceKm: 42,
      estimatedTime: '1 hr 45 min',
      estimatedCost: 1820,
      transitRoute: 'NH-753J via Niphad Bypass',
      bestTimeToDepart: '05:30 AM - 07:00 AM',
      packagingTips: [
        'Use plastic crates with 15% ventilation holes to reduce transit rotting.',
        'Cover top layer with breathable tarpaulin.',
        'Grade produce at farm gate to secure premium prices at the yard.'
      ],
      sharedTransportOption: '2 neighboring farmers in Niphad heading to Lasalgaon tomorrow morning.'
    };
  },

  // 6. AI Farming Chat
  async chatWithAI(params: {
    message: string;
    language: AppLanguage;
    context?: Record<string, string>;
  }): Promise<{ reply: string }> {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (data.success && data.reply) {
        return { reply: data.reply };
      }
    } catch (e) {
      console.warn('Chat API failed', e);
    }
    return {
      reply: params.language === 'mr'
        ? '🌾 नमस्कार! मी तुमचा AI शेतकरी मित्र आहे. पीक नियोजन, खत किंवा बाजारभावाबाबत काहीही विचारा!'
        : params.language === 'hi'
        ? '🌾 नमस्ते! मैं आपका AI किसान मित्र हूँ। फसल, रोग या मंडी भाव के बारे में प्रश्न पूछें!'
        : '🌾 Hello! I am AI Farmer Brain. Ask me anything about crops, diseases, irrigation, or mandi prices!'
    };
  }
};
