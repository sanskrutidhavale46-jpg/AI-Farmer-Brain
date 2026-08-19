import { WeatherCondition, RiskAssessment, FarmerProfile } from '../types';

export const initialFarmerProfile: FarmerProfile = {
  name: 'Ramesh Patil',
  phone: '+91 98234 56789',
  state: 'Maharashtra',
  district: 'Nashik',
  village: 'Niphad',
  landSizeAcres: 4.5,
  primaryCrops: ['Soybean', 'Onion', 'Tomato', 'Wheat'],
  soilType: 'Medium Black Clay Loam',
  waterSource: 'Borewell & Drip Irrigation'
};

export const sampleDiseaseLeaves = [
  {
    id: 'tomato_early_blight',
    crop: 'Tomato',
    diseaseName: 'Early Blight (Alternaria solani)',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb2252a?w=600&auto=format&fit=crop&q=80',
    description: 'Concentric brown rings with yellow halo on lower tomato leaves',
    severity: 'Moderate',
    confidence: 94
  },
  {
    id: 'potato_late_blight',
    crop: 'Potato',
    diseaseName: 'Late Blight (Phytophthora infestans)',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80',
    description: 'Dark water-soaked lesions turning necrotic rapidly in humid weather',
    severity: 'High',
    confidence: 96
  },
  {
    id: 'cotton_leaf_curl',
    crop: 'Cotton',
    diseaseName: 'Cotton Leaf Curl Virus (CLCuV)',
    image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&auto=format&fit=crop&q=80',
    description: 'Upward curling of leaves and thickened leaf veins with enation',
    severity: 'High',
    confidence: 91
  },
  {
    id: 'wheat_yellow_rust',
    crop: 'Wheat',
    diseaseName: 'Yellow Stripe Rust (Puccinia striiformis)',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80',
    description: 'Yellow-orange pustules arranged in linear stripes on wheat leaves',
    severity: 'Moderate',
    confidence: 95
  },
  {
    id: 'chilli_powdery_mildew',
    crop: 'Chilli',
    diseaseName: 'Powdery Mildew (Leveillula taurica)',
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=600&auto=format&fit=crop&q=80',
    description: 'White powdery patches on lower surface of leaves causing leaf drop',
    severity: 'Moderate',
    confidence: 89
  },
  {
    id: 'healthy_maize',
    crop: 'Maize',
    diseaseName: 'Healthy Leaf (No Pathogen Detected)',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop&q=80',
    description: 'Vibrant green, uniform leaf veins without chlorosis or necrosis',
    severity: 'None',
    confidence: 98
  }
];

export const initialWeather: WeatherCondition = {
  currentTemp: 29,
  feelsLike: 31,
  condition: 'Partly Cloudy & Pleasant',
  conditionIcon: 'sun-cloud',
  humidity: 62,
  rainProbability: 25,
  windSpeed: 14,
  uvIndex: 7,
  soilMoisture: 38,
  sprayingSuitability: 'Good',
  sprayingNote: 'Wind speed is 14 km/h with dry foliage. Optimal spraying window is between 07:00 AM - 10:30 AM before afternoon heat peaks.',
  irrigationAdvice: 'Soil moisture is 38% (below optimal 50% threshold). Apply 45 minutes of drip irrigation tomorrow morning.',
  sowingAdvice: 'Soil temperature and moisture are optimal for sowing legume and vegetable crops over the next 48 hours.',
  harvestingPrecautions: 'No heavy rainfall expected in the next 3 days. Excellent window for open threshing and yard drying.',
  alerts: [
    {
      id: 'alt_1',
      severity: 'info',
      title: 'Optimal Spraying Condition',
      description: 'Morning hours (07:00 - 10:30 AM) have calm winds (<12 km/h) ideal for foliar nutrition sprays.',
      time: 'Valid today'
    },
    {
      id: 'alt_2',
      severity: 'warning',
      title: 'Light Afternoon Showers Expected Day after Tomorrow',
      description: '25-35% chance of localized light rain. Cover exposed harvested grains.',
      time: 'In 48 hours'
    }
  ],
  dailyForecast: [
    { day: 'Today', date: 'Wed, 19 Aug', maxTemp: 31, minTemp: 22, rainChance: 20, condition: 'Partly Sunny', icon: 'sun-cloud' },
    { day: 'Tomorrow', date: 'Thu, 20 Aug', maxTemp: 32, minTemp: 23, rainChance: 25, condition: 'Clear Skies', icon: 'sun' },
    { day: 'Fri', date: '21 Aug', maxTemp: 29, minTemp: 22, rainChance: 55, condition: 'Scattered Showers', icon: 'cloud-rain' },
    { day: 'Sat', date: '22 Aug', maxTemp: 28, minTemp: 21, rainChance: 40, condition: 'Light Rain', icon: 'cloud-rain' },
    { day: 'Sun', date: '23 Aug', maxTemp: 30, minTemp: 22, rainChance: 15, condition: 'Clear Sky', icon: 'sun' },
    { day: 'Mon', date: '24 Aug', maxTemp: 31, minTemp: 23, rainChance: 10, condition: 'Sunny & Warm', icon: 'sun' },
    { day: 'Tue', date: '25 Aug', maxTemp: 33, minTemp: 24, rainChance: 15, condition: 'Partly Cloudy', icon: 'sun-cloud' },
  ]
};

export const initialRiskData: RiskAssessment = {
  overallScore: 34,
  overallLevel: 'Low - Medium',
  dimensions: [
    {
      category: 'weather',
      name: 'Weather & Climate Threat',
      score: 28,
      level: 'Low',
      details: 'Pleasant daytime temperatures (28-32°C), no high velocity storm or heatwave.',
      mitigation: 'Continue morning drip irrigation and check row drainage.'
    },
    {
      category: 'disease',
      name: 'Crop Disease Risk',
      score: 48,
      level: 'Medium',
      details: 'High humidity (62-75%) in morning creates favorable climate for early blight spores.',
      mitigation: 'Apply preventive bio-neem spray or Trichoderma viride.'
    },
    {
      category: 'pest',
      name: 'Pest & Insect Pressure',
      score: 42,
      level: 'Medium',
      details: 'Initial whitefly and sucking pest activity noticed in adjacent blocks.',
      mitigation: 'Install 8 yellow sticky traps per acre immediately.'
    },
    {
      category: 'water',
      name: 'Water Availability Stress',
      score: 22,
      level: 'Low',
      details: 'Adequate borewell recharge and canal pond reservoir storage.',
      mitigation: 'Maintain regular 45-min drip cycles every 3 days.'
    },
    {
      category: 'market',
      name: 'Market Price Volatility',
      score: 30,
      level: 'Low',
      details: 'Soybean and onion demand are active in Lasalgaon and Nashik mandis.',
      mitigation: 'Grade produce into Grade-A lots to earn 15% price premium.'
    }
  ],
  actionItems: [
    'Install yellow sticky traps across field borders to monitor whitefly activity.',
    'Apply 45 minutes of drip irrigation tomorrow morning between 6:00 AM - 8:30 AM.',
    'Hold harvested soybean for 2-3 weeks as APMC prices are on an upward curve (+4.8%).',
    'Keep tarpaulin covers ready near the open drying threshing floor.'
  ]
};
