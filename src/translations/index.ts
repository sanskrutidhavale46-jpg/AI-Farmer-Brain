import { AppLanguage } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  headline: string;
  subtitle: string;
  getStarted: string;
  askAIBrain: string;
  detectDisease: string;
  navHome: string;
  navDashboard: string;
  navAgronomist: string;
  navDisease: string;
  navWeather: string;
  navIrrigation: string;
  navMarket: string;
  navRisk: string;
  navLogistics: string;
  navChat: string;
  navProfile: string;
  
  // Dashboard Strings
  farmerDashboard: string;
  liveOverview: string;
  weatherTitle: string;
  soilMoistureTitle: string;
  selectedCropTitle: string;
  irrigationStatusTitle: string;
  diseaseAlertsTitle: string;
  marketPriceTitle: string;
  riskLevelTitle: string;
  quickActions: string;
  viewDetails: string;
  needHelp: string;
  emergencyHotline: string;
  
  // Agronomist Page
  agronomistTitle: string;
  agronomistSubtitle: string;
  locationLabel: string;
  soilTypeLabel: string;
  seasonLabel: string;
  waterLabel: string;
  farmSizeLabel: string;
  prevCropLabel: string;
  prefCropLabel: string;
  generateAdviceBtn: string;
  suitabilityScore: string;
  duration: string;
  expectedYield: string;
  estimatedProfit: string;
  seedVarieties: string;
  fertilizerSchedule: string;
  cultivationGuide: string;
  riskChallenges: string;
  
  // Disease Page
  diseaseDetectionTitle: string;
  diseaseSubtitle: string;
  uploadLeafPrompt: string;
  dragDropOrClick: string;
  analyzeDiseaseBtn: string;
  orChooseSample: string;
  confidence: string;
  severity: string;
  symptoms: string;
  possibleCause: string;
  treatment: string;
  prevention: string;
  expertWarning: string;
  
  // Weather Page
  weatherInsightsTitle: string;
  weatherSubtitle: string;
  sevenDayForecast: string;
  sprayingSuitability: string;
  irrigationTiming: string;
  sowingWindow: string;
  harvestPrecautions: string;
  
  // Irrigation Page
  smartIrrigationTitle: string;
  irrigationSubtitle: string;
  isIrrigationRequired: string;
  yesIrrigate: string;
  noSufficient: string;
  recommendedTime: string;
  waterSavingTips: string;
  sensorMode: string;
  manualMode: string;
  
  // Market Page
  marketIntelligenceTitle: string;
  marketSubtitle: string;
  currentPrice: string;
  modalPrice: string;
  mspSupportPrice: string;
  forecastTrend: string;
  sellingWindow: string;
  nearbyMandis: string;
  priceDisclaimer: string;
  
  // Risk Page
  riskAdvisorTitle: string;
  riskSubtitle: string;
  overallRiskScore: string;
  preventiveProtocols: string;
  lowRisk: string;
  medRisk: string;
  highRisk: string;
  
  // Logistics Page
  logisticsTitle: string;
  logisticsSubtitle: string;
  quantityLabel: string;
  pickupLabel: string;
  destLabel: string;
  vehicleLabel: string;
  storageLabel: string;
  calcLogisticsBtn: string;
  freightEstimate: string;
  shelfLifeTips: string;
  
  // Chat & Common
  chatTitle: string;
  chatPlaceholder: string;
  sendBtn: string;
  quickQuestions: string;
  voiceReadAloud: string;
  loadingAI: string;
  profileUpdated: string;
  saveProfile: string;
}

export const translations: Record<AppLanguage, Translations> = {
  en: {
    appName: 'AI Farmer Brain',
    tagline: 'Smart Farming. Better Decisions. Better Future.',
    headline: 'Smart Farming. Better Decisions. Better Future.',
    subtitle: 'Your AI-powered farming assistant for smarter crop management, disease detection, weather insights, irrigation, market intelligence, and risk management.',
    getStarted: 'Get Started',
    askAIBrain: 'Ask AI Farmer Brain',
    detectDisease: 'Detect Crop Disease',
    navHome: 'Home',
    navDashboard: 'Dashboard',
    navAgronomist: 'Agronomist AI',
    navDisease: 'Disease Detection',
    navWeather: 'Weather AI',
    navIrrigation: 'Smart Irrigation',
    navMarket: 'Market Prices',
    navRisk: 'Risk Advisor',
    navLogistics: 'Logistics',
    navChat: 'AI Chat',
    navProfile: 'My Farm Profile',
    
    farmerDashboard: 'Farmer Smart Dashboard',
    liveOverview: 'Real-time farm status, intelligence insights, and actionable alerts',
    weatherTitle: 'Current Weather',
    soilMoistureTitle: 'Soil Moisture',
    selectedCropTitle: 'Active Crop',
    irrigationStatusTitle: 'Irrigation Status',
    diseaseAlertsTitle: 'Disease Alerts',
    marketPriceTitle: 'Mandi Price Trend',
    riskLevelTitle: 'Farm Risk Level',
    quickActions: 'Instant Smart Tools',
    viewDetails: 'View Detailed Advisory',
    needHelp: 'Farmer Kisan Helpline (24x7)',
    emergencyHotline: 'Toll-Free: 1800-180-1551 (Kisan Call Center)',
    
    agronomistTitle: 'Agronomist AI Advisory',
    agronomistSubtitle: 'Personalized crop selection, seed varieties, and fertilizer plans based on your land and climate',
    locationLabel: 'Location / District / State',
    soilTypeLabel: 'Soil Type',
    seasonLabel: 'Current Farming Season',
    waterLabel: 'Available Water Source',
    farmSizeLabel: 'Farm Size (Acres)',
    prevCropLabel: 'Previous Crop Grown',
    prefCropLabel: 'Preferred Crop (Optional)',
    generateAdviceBtn: 'Generate AI Farming Plan',
    suitabilityScore: 'Suitability Score',
    duration: 'Duration',
    expectedYield: 'Expected Yield',
    estimatedProfit: 'Estimated Profit',
    seedVarieties: 'Recommended Certified Seed Varieties',
    fertilizerSchedule: '3-Stage Fertilizer Application Plan',
    cultivationGuide: 'Optimal Land Prep & Cultivation Practices',
    riskChallenges: 'Anticipated Risks & AI Solutions',
    
    diseaseDetectionTitle: 'AI Crop Disease Detection',
    diseaseSubtitle: 'Instantly diagnose crop and leaf diseases with instant treatment remedies and organic solutions',
    uploadLeafPrompt: 'Upload or snap a photo of affected leaf/crop',
    dragDropOrClick: 'Drag and drop leaf image here, or click to browse / take photo',
    analyzeDiseaseBtn: 'Analyze Crop Disease',
    orChooseSample: 'Or test with real verified sample leaves:',
    confidence: 'AI Confidence Score',
    severity: 'Severity Level',
    symptoms: 'Observed Symptoms',
    possibleCause: 'Underlying Pathogen & Cause',
    treatment: 'Recommended Treatment Plan',
    prevention: 'Long-term Prevention Practices',
    expertWarning: 'Notice: AI results are assistive estimates. For critical field outbreaks, consult local Krishi Vigyan Kendra (KVK) officers.',
    
    weatherInsightsTitle: 'Agricultural Weather & Alerts',
    weatherSubtitle: 'Hyper-local 7-day agricultural forecast with precision spraying, irrigation, and sowing windows',
    sevenDayForecast: '7-Day Farm Forecast',
    sprayingSuitability: 'Pesticide & Spraying Suitability',
    irrigationTiming: 'Recommended Irrigation Window',
    sowingWindow: 'Sowing & Field Condition',
    harvestPrecautions: 'Harvesting & Storage Precautions',
    
    smartIrrigationTitle: 'Smart Irrigation Management',
    irrigationSubtitle: 'Water balance calculation using soil moisture, temperature, and crop water needs',
    isIrrigationRequired: 'Irrigation Required Today?',
    yesIrrigate: 'YES - Water Required',
    noSufficient: 'NO - Moisture Sufficient',
    recommendedTime: 'Best Irrigation Time',
    waterSavingTips: 'Smart Water Conservation Practices',
    sensorMode: 'IoT Live Sensors',
    manualMode: 'Manual Soil Inspection Mode',
    
    marketIntelligenceTitle: 'Mandi Market Intelligence & Price Predictor',
    marketSubtitle: 'Real-time APMC mandi prices, price trend forecasting, and optimal selling windows',
    currentPrice: 'Current Mandi Rate',
    modalPrice: 'Modal (Average) Price',
    mspSupportPrice: 'Govt MSP Benchmark',
    forecastTrend: '30-Day Estimated Price Trend',
    sellingWindow: 'Suggested Selling Strategy',
    nearbyMandis: 'Nearby APMC Mandi Comparison',
    priceDisclaimer: 'Price predictions are statistical estimates based on arrivals and seasonality. Real mandi rates depend on crop quality and moisture.',
    
    riskAdvisorTitle: 'Comprehensive Farm Risk Advisor',
    riskSubtitle: '5-pillar proactive risk assessment across weather, diseases, pests, water, and market dynamics',
    overallRiskScore: 'Overall Farm Risk Index',
    preventiveProtocols: 'Preventive Action Protocols',
    lowRisk: 'Low Risk',
    medRisk: 'Moderate Risk',
    highRisk: 'High Risk Alert',
    
    logisticsTitle: 'Logistics & Post-Harvest Optimizer',
    logisticsSubtitle: 'Optimize transportation routes, freight costs, and minimize post-harvest transit losses',
    quantityLabel: 'Produce Quantity (Quintals/Tons)',
    pickupLabel: 'Pickup Location / Village',
    destLabel: 'Target Mandi / Processing Hub',
    vehicleLabel: 'Select Vehicle Category',
    storageLabel: 'Storage Requirement',
    calcLogisticsBtn: 'Calculate Transport & Cost Plan',
    freightEstimate: 'Estimated Freight Cost',
    shelfLifeTips: 'Post-Harvest Loss Prevention Tips',
    
    chatTitle: 'AI Farmer Brain Assistant',
    chatPlaceholder: 'Ask in English, Marathi, or Hindi (e.g., How to treat yellow leaves in tomato?)...',
    sendBtn: 'Ask AI',
    quickQuestions: 'Suggested farmer questions:',
    voiceReadAloud: 'Read Aloud (Voice)',
    loadingAI: 'AI Farmer Brain is analyzing your farm data...',
    profileUpdated: 'Farm profile saved successfully!',
    saveProfile: 'Save Farm Details'
  },
  
  mr: {
    appName: '🌾 AI शेतकरी मित्र (AI Farmer Brain)',
    tagline: 'स्मार्ट शेती. योग्य निर्णय. समृद्ध भविष्य.',
    headline: 'स्मार्ट शेती. योग्य निर्णय. समृद्ध भविष्य.',
    subtitle: 'शेतकऱ्यांसाठी AI-शक्तीवर आधारित मार्गदर्शक: योग्य पीक निवड, रोग निदान, हवामान अंदाज, स्मार्ट सिंचन, बाजारभाव आणि जोखीम व्यवस्थापन.',
    getStarted: 'सुरू करा (Get Started)',
    askAIBrain: 'AI शेतकऱ्याला विचारा',
    detectDisease: 'पिकावरील रोग ओळखा',
    navHome: 'मुख्यपृष्ठ',
    navDashboard: 'डॅशबोर्ड',
    navAgronomist: 'कृषितज्ज्ञ AI',
    navDisease: 'रोग निदान',
    navWeather: 'हवामान AI',
    navIrrigation: 'स्मार्ट सिंचन',
    navMarket: 'बाजारभाव अंदाज',
    navRisk: 'जोखीम सल्लागार',
    navLogistics: 'वाहतूक व विक्री',
    navChat: 'AI संवाद',
    navProfile: 'माझी शेती प्रोफाइल',
    
    farmerDashboard: 'शेतकरी स्मार्ट डॅशबोर्ड',
    liveOverview: 'शेताची सद्यस्थिती, हवामान अलर्ट आणि कृषी मार्गदर्शन',
    weatherTitle: 'आजचे हवामान',
    soilMoistureTitle: 'जमिनीतील ओलावा',
    selectedCropTitle: 'सध्याचे मुख्य पीक',
    irrigationStatusTitle: 'पाणी देण्याची गरज',
    diseaseAlertsTitle: 'रोग व कीड इशारा',
    marketPriceTitle: 'बाजारभाव कल',
    riskLevelTitle: 'शेती जोखीम स्तर',
    quickActions: 'स्मार्ट शेती साधने',
    viewDetails: 'सविस्तर माहिती पहा',
    needHelp: 'शेतकरी मदत केंद्र (24x7)',
    emergencyHotline: 'टोल-फ्री: १८००-१८०-१५५१ (किसान कॉल सेंटर)',
    
    agronomistTitle: 'कृषितज्ज्ञ AI सल्लागार',
    agronomistSubtitle: 'तुमची जमीन, हंगाम आणि पाण्याच्या उपलब्धतेनुसार अचूक पीक, बियाणे व खत नियोजन',
    locationLabel: 'गाव / तालुका / जिल्हा',
    soilTypeLabel: 'जमिनीचा प्रकार (माती)',
    seasonLabel: 'सध्याचा हंगाम',
    waterLabel: 'पाण्याची उपलब्धता',
    farmSizeLabel: 'शेतीचे क्षेत्र (एकर)',
    prevCropLabel: 'मागील हंगामातील पीक',
    prefCropLabel: 'इच्छित पीक (ऐच्छिक)',
    generateAdviceBtn: 'AI शेती आराखडा तयार करा',
    suitabilityScore: 'उपयुक्तता गुण',
    duration: 'कालावधी',
    expectedYield: 'अपेक्षित उत्पादन',
    estimatedProfit: 'अपेक्षित नफा',
    seedVarieties: 'शिफारस केलेल्या सुधारित बियाणे जाती',
    fertilizerSchedule: '३-टप्प्यांमधील खत व्यवस्थापन नियोजन',
    cultivationGuide: 'मशागत व लागवड पद्धत',
    riskChallenges: 'संभाव्य संकटे व उपाययोजना',
    
    diseaseDetectionTitle: 'AI पीक रोग ओळख प्रणाली',
    diseaseSubtitle: 'पानाचा किंवा पिकाचा फोटो अपलोड करून त्वरित अचूक रोग निदान व खात्रीशीर उपाय मिळवा',
    uploadLeafPrompt: 'बाधित पानाचा किंवा पिकाचा फोटो अपलोड करा / काढा',
    dragDropOrClick: 'फोटो येथे ड्रॅग करा किंवा गॅलरीतून निवडा',
    analyzeDiseaseBtn: 'रोगाचे विश्लेषण करा',
    orChooseSample: 'किंवा चाचणीसाठी नमुन्याचा फोटो निवडा:',
    confidence: 'AI अचूकता टक्केवारी',
    severity: 'रोगाची तीव्रता',
    symptoms: 'दिसणारी लक्षणे',
    possibleCause: 'संभाव्य कारण व बुरशी/विषाणू',
    treatment: 'शिफारस केलेले उपाय व फवारणी',
    prevention: 'भविष्यातील प्रतिबंधक उपाय',
    expertWarning: 'सूचना: AI द्वारे दिलेले निष्कर्ष मार्गदर्शनासाठी आहेत. मोठ्या नुकसानीसाठी कृषी विज्ञान केंद्रातील तज्ज्ञांचा सल्ला घ्यावा.',
    
    weatherInsightsTitle: 'हवामान अंदाज व शेती सल्ला',
    weatherSubtitle: 'पुढील ७ दिवसांचा अचूक अंदाज, फवारणीसाठी अनुकूल वेळ आणि पाणी नियोजन',
    sevenDayForecast: '७ दिवसांचा हवामान अंदाज',
    sprayingSuitability: 'कीटकनाशक फवारणीसाठी योग्य वेळ',
    irrigationTiming: 'पाणी देण्याची सर्वोत्तम वेळ',
    sowingWindow: 'पेरणीसाठी अनुकूल परिस्थिती',
    harvestPrecautions: 'कापणी व साठवणूक काळजी',
    
    smartIrrigationTitle: 'स्मार्ट पाणी व सिंचन व्यवस्थापन',
    irrigationSubtitle: 'जमिनीतील ओलावा आणि तापमानानुसार पाण्याचे काटेकोर नियोजन',
    isIrrigationRequired: 'आज पिकाला पाणी देणे गरजेचे आहे का?',
    yesIrrigate: 'होय - पाणी देणे आवश्यक आहे',
    noSufficient: 'नाही - जमिनीत पुरेसा ओलावा आहे',
    recommendedTime: 'पाणी देण्याची योग्य वेळ',
    waterSavingTips: 'पाणी बचत व ठिबक सिंचन सल्ले',
    sensorMode: 'IoT सेन्सर डेटा',
    manualMode: 'स्वतः ओलावा तपासणी मोड',
    
    marketIntelligenceTitle: 'बाजारभाव माहिती व अंदाज',
    marketSubtitle: 'नजीकच्या बाजार समित्यांमधील (APMC) थेट भाव आणि विक्रीसाठी सर्वोत्तम वेळ',
    currentPrice: 'चालू बाजारभाव',
    modalPrice: 'सरासरी भाव',
    mspSupportPrice: 'हमीभाव (MSP)',
    forecastTrend: '३० दिवसांचा अपेक्षित भाव अंदाज',
    sellingWindow: 'माल विक्रीचा योग्य काळ',
    nearbyMandis: 'जवळच्या बाजार समित्यांमधील भाव तुलना',
    priceDisclaimer: 'बाजारभावाचा अंदाज हा आवक आणि मागणीवर आधारित आहे. प्रत्यक्ष दर मालाच्या दर्जावर अवलंबून असतात.',
    
    riskAdvisorTitle: 'शेती जोखीम सल्लागार',
    riskSubtitle: 'हवामान, रोग, कीड, पाणी आणि बाजारभावाची संपूर्ण जोखीम तपासणी',
    overallRiskScore: 'एकूण शेती जोखीम निर्देशांक',
    preventiveProtocols: 'नुकसान टाळण्यासाठी उपाय',
    lowRisk: 'कमी जोखीम (सुरक्षित)',
    medRisk: 'मध्यम जोखीम (सावध रहा)',
    highRisk: 'उच्च जोखीम (तातडीचे पाऊल उचला)',
    
    logisticsTitle: 'वाहतूक व शेतीमाल साठवणूक व्यवस्थापन',
    logisticsSubtitle: 'कमी खर्चात वाहतूक, योग्य वाहन निवड आणि काढणीपश्चात नुकसान टाळण्याचे उपाय',
    quantityLabel: 'शेतीमालाचे प्रमाण (क्विंटल / टन)',
    pickupLabel: 'गाव / शेताचे ठिकाण',
    destLabel: 'बाजार समिती किंवा खरेदी केंद्र',
    vehicleLabel: 'वाहन प्रकार निवडा',
    storageLabel: 'साठवणूक पद्धत',
    calcLogisticsBtn: 'वाहतूक खर्च व नियोजन करा',
    freightEstimate: 'अंदाजे वाहतूक खर्च',
    shelfLifeTips: 'काढणीनंतर प्रत टिकवण्याचे उपाय',
    
    chatTitle: 'AI शेतकरी मित्र सहाय्यक',
    chatPlaceholder: 'मराठी किंवा इंग्रजीत विचारा (उदा. टोमॅटोची पाने पिवळी पडत आहेत, काय करू?)...',
    sendBtn: 'विचारा',
    quickQuestions: 'वारंवार विचारले जाणारे प्रश्न:',
    voiceReadAloud: 'आवाजात ऐका (Voice)',
    loadingAI: 'AI शेतकरी मित्र तुमच्या शेताचा विचार करत आहे...',
    profileUpdated: 'शेतीची माहिती यशस्वीरीत्या जतन केली!',
    saveProfile: 'माहिती जतन करा'
  },
  
  hi: {
    appName: '🌾 AI किसान मित्र (AI Farmer Brain)',
    tagline: 'स्मार्ट खेती। सही फैसले। बेहतर भविष्य।',
    headline: 'स्मार्ट खेती। सही फैसले। बेहतर भविष्य।',
    subtitle: 'किसानों के लिए AI-संचालित स्मार्ट सहायक: बेहतर फसल चयन, रोग निदान, मौसम पूर्वानुमान, सिंचाई, मंडी भाव और जोखिम प्रबंधन।',
    getStarted: 'शुरू करें (Get Started)',
    askAIBrain: 'AI किसान से पूछें',
    detectDisease: 'फसल रोग पहचानें',
    navHome: 'होम',
    navDashboard: 'डैशबोर्ड',
    navAgronomist: 'कृषि विशेषज्ञ AI',
    navDisease: 'रोग पहचान',
    navWeather: 'मौसम AI',
    navIrrigation: 'स्मार्ट सिंचाई',
    navMarket: 'मंडी भाव',
    navRisk: 'जोखिम सलाहकार',
    navLogistics: 'परिवहन व रसद',
    navChat: 'AI चैट',
    navProfile: 'मेरी खेत प्रोफाइल',
    
    farmerDashboard: 'किसान स्मार्ट डैशबोर्ड',
    liveOverview: 'खेत की लाइव स्थिति, मौसम चेतावनी और आवश्यक कृषि परामर्श',
    weatherTitle: 'वर्तमान मौसम',
    soilMoistureTitle: 'मिट्टी की नमी',
    selectedCropTitle: 'मुख्य फसल',
    irrigationStatusTitle: 'सिंचाई की स्थिति',
    diseaseAlertsTitle: 'रोग व कीट चेतावनी',
    marketPriceTitle: 'मंडी भाव रुझान',
    riskLevelTitle: 'खेत जोखिम स्तर',
    quickActions: 'स्मार्ट कृषि टूल्स',
    viewDetails: 'विस्तृत जानकारी देखें',
    needHelp: 'किसान सहायता केंद्र (24x7)',
    emergencyHotline: 'टोल-फ्री: 1800-180-1551 (किसान कॉल सेंटर)',
    
    agronomistTitle: 'कृषि विशेषज्ञ AI सलाह',
    agronomistSubtitle: 'आपकी मिट्टी, मौसम और पानी की उपलब्धता के अनुसार सबसे उपयुक्त फसल, बीज और खाद प्रबंधन',
    locationLabel: 'स्थान / जिला / राज्य',
    soilTypeLabel: 'मिट्टी का प्रकार',
    seasonLabel: 'वर्तमान कृषि मौसम',
    waterLabel: 'पानी की उपलब्धता',
    farmSizeLabel: 'खेत का आकार (एकड़)',
    prevCropLabel: 'पिछली फसल',
    prefCropLabel: 'पसंदीदा फसल (वैकल्पिक)',
    generateAdviceBtn: 'AI कृषि योजना तैयार करें',
    suitabilityScore: 'उपयुक्तता स्कोर',
    duration: 'अवधि',
    expectedYield: 'अपेक्षित पैदावार',
    estimatedProfit: 'अनुमानित मुनाफा',
    seedVarieties: 'अनुशंसित उन्नत बीज किस्में',
    fertilizerSchedule: '3-चरणीय संतुलित उर्वरक योजना',
    cultivationGuide: 'खेत की तैयारी एवं बुवाई विधि',
    riskChallenges: 'संभावित चुनौतियां और समाधान',
    
    diseaseDetectionTitle: 'AI फसल रोग पहचान',
    diseaseSubtitle: 'पत्ती या फसल की फोटो अपलोड करके तुरंत सटीक बीमारी का पता लगाएं और प्रमाणित उपचार पाएं',
    uploadLeafPrompt: 'रोगग्रस्त पत्ती या फसल की फोटो अपलोड करें / खींचें',
    dragDropOrClick: 'फोटो यहाँ खींचे या गैलरी से चुनें',
    analyzeDiseaseBtn: 'रोग का विश्लेषण करें',
    orChooseSample: 'या टेस्ट के लिए नमूना फोटो चुनें:',
    confidence: 'AI सटीकता स्कोर',
    severity: 'गंभीरता का स्तर',
    symptoms: 'रोग के लक्षण',
    possibleCause: 'संभावित कारण व फफूंद/जीवाणु',
    treatment: 'अनुशंसित उपचार और दवा का छिड़काव',
    prevention: 'रोकथाम के दीर्घकालिक उपाय',
    expertWarning: 'सूचना: AI परिणाम सहायता के लिए अनुमान हैं। गंभीर प्रकोप की स्थिति में नजदीकी कृषि विज्ञान केंद्र से संपर्क करें।',
    
    weatherInsightsTitle: 'कृषि मौसम एवं अलर्ट',
    weatherSubtitle: 'अगले 7 दिनों का मौसम पूर्वानुमान, कीटनाशक छिड़काव का सही समय और सिंचाई सलाह',
    sevenDayForecast: '7-दिवसीय मौसम पूर्वानुमान',
    sprayingSuitability: 'कीटनाशक छिड़काव की अनुकूलता',
    irrigationTiming: 'सिंचाई का सर्वोत्तम समय',
    sowingWindow: 'बुवाई के लिए उपयुक्त समय',
    harvestPrecautions: 'कटाई एवं भंडारण सावधानियां',
    
    smartIrrigationTitle: 'स्मार्ट सिंचाई प्रबंधन',
    irrigationSubtitle: 'मिट्टी की नमी और तापमान के अनुसार पानी की सटीक गणना',
    isIrrigationRequired: 'क्या आज फसल को पानी देना चाहिए?',
    yesIrrigate: 'हाँ - सिंचाई की आवश्यकता है',
    noSufficient: 'नहीं - मिट्टी में पर्याप्त नमी है',
    recommendedTime: 'सिंचाई का सबसे अच्छा समय',
    waterSavingTips: 'जल संरक्षण एवं ड्रिप तकनीक',
    sensorMode: 'IoT लाइव सेंसर मोड',
    manualMode: 'मैन्युअल नमी जांच मोड',
    
    marketIntelligenceTitle: 'मंडी भाव व मूल्य पूर्वानुमान',
    marketSubtitle: 'ताजा APMC मंडी भाव, 30 दिनों का मूल्य रुझान और फसल बेचने का सबसे सही समय',
    currentPrice: 'वर्तमान मंडी भाव',
    modalPrice: 'औसत भाव',
    mspSupportPrice: 'न्यूनतम समर्थन मूल्य (MSP)',
    forecastTrend: '30 दिनों का अनुमानित मूल्य रुझान',
    sellingWindow: 'फसल बेचने का अनुशंसित समय',
    nearbyMandis: 'आस-पास की प्रमुख मंडियों की तुलना',
    priceDisclaimer: 'मूल्य पूर्वानुमान ऐतिहासिक आवक और मांग पर आधारित अनुमान हैं। वास्तविक भाव माल की गुणवत्ता पर निर्भर करते हैं।',
    
    riskAdvisorTitle: 'खेत जोखिम सलाहकार',
    riskSubtitle: 'मौसम, रोग, कीट, पानी और बाजार के उतार-चढ़ाव का व्यापक 5-स्तरीय विश्लेषण',
    overallRiskScore: 'समग्र खेत जोखिम सूचकांक',
    preventiveProtocols: 'नुकसान से बचाव के उपाय',
    lowRisk: 'कम जोखिम (सुरक्षित)',
    medRisk: 'मध्यम जोखिम (सावधान रहें)',
    highRisk: 'उच्च जोखिम (तत्काल कदम उठाएं)',
    
    logisticsTitle: 'परिवहन एवं भंडारण योजना',
    logisticsSubtitle: 'कम खर्च में परिवहन, सही वाहन का चयन और कटाई के बाद फसल खराब होने से बचाने के उपाय',
    quantityLabel: 'फसल की मात्रा (क्विंटल / टन)',
    pickupLabel: 'पिकअप स्थान / गाँव',
    destLabel: 'मंडी या गंतव्य स्थान',
    vehicleLabel: 'वाहन श्रेणी चुनें',
    storageLabel: 'भंडारण आवश्यकता',
    calcLogisticsBtn: 'परिवहन लागत व योजना निकालें',
    freightEstimate: 'अनुमानित भाड़ा / खर्च',
    shelfLifeTips: 'फसल की गुणवत्ता बनाए रखने के टिप्स',
    
    chatTitle: 'AI किसान मित्र चैट',
    chatPlaceholder: 'हिंदी या अंग्रेजी में पूछें (जैसे: गेहूं में पहला पानी कब लगाएं?)...',
    sendBtn: 'पूछें',
    quickQuestions: 'किसानों द्वारा पूछे जाने वाले प्रमुख प्रश्न:',
    voiceReadAloud: 'आवाज में सुनें (Voice)',
    loadingAI: 'AI किसान मित्र आपके खेत का विश्लेषण कर रहा है...',
    profileUpdated: 'खेत का विवरण सफलतापूर्वक सुरक्षित किया गया!',
    saveProfile: 'विवरण सुरक्षित करें'
  }
};
