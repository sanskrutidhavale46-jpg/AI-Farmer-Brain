import React, { useState, useRef, useEffect } from 'react';
import { AppLanguage, ChatMessage } from '../types';
import { translations } from '../translations';
import { ApiService } from '../services/api';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  X, 
  Sparkles, 
  RotateCcw, 
  Maximize2, 
  Minimize2, 
  User,
  Loader2,
  ChevronDown
} from 'lucide-react';

interface FloatingChatProps {
  language: AppLanguage;
  isOpen: boolean;
  onClose: () => void;
  onSpeak: (text: string) => void;
}

export const FloatingChat: React.FC<FloatingChatProps> = ({
  language,
  isOpen,
  onClose,
  onSpeak,
}) => {
  const t = translations[language];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: language === 'mr'
        ? '🌾 नमस्कार! मी तुमचा AI शेतकरी मित्र आहे. पीक निवड, खत नियोजन, रोग नियंत्रण किंवा बाजारभावाबाबत काहीही विचारा!'
        : language === 'hi'
        ? '🌾 नमस्ते! मैं आपका AI किसान मित्र हूँ। फसल सलाह, रोग पहचान, खाद या मंडी भाव के बारे में कोई भी प्रश्न पूछें!'
        : '🌾 Hello! I am AI Farmer Brain. Ask me anything about crop nutrition, disease treatment, weather, irrigation, or mandi prices!',
      timestamp: new Date(),
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const quickPrompts = language === 'mr' ? [
    '🌱 सोयाबीन पिकाला फुले लागताना कोणते खत द्यावे?',
    '💧 टोमॅटो पिकाला किती वेळ ठिबक चालवावे?',
    '🦠 कांद्यावर करपा आला आहे, काय उपाय करावा?',
    '📈 सोयाबीनचा बाजारभाव कधी वाढेल?'
  ] : language === 'hi' ? [
    '🌱 सोयाबीन में फूल आते समय कौन सा खाद डालें?',
    '💧 टमाटर की फसल में ड्रिप कितने मिनट चलाएं?',
    '🦠 प्याज में पीलापन आ रहा है, क्या छिड़कें?',
    '📈 सोयाबीन का मंडी भाव कब बढ़ेगा?'
  ] : [
    '🌱 Best fertilizer for soybean flowering stage?',
    '💧 How many minutes to run drip for tomato?',
    '🦠 White spots on onion leaves, how to treat?',
    '📈 When will soybean mandi rates increase?'
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await ApiService.chatWithAI({
        message: textToSend,
        language,
        context: {
          location: 'Nashik, Maharashtra',
          currentCrop: 'Soybean & Tomato',
          soilType: 'Medium Black Loam',
        }
      });

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.reply,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    // Check SpeechRecognition support in browser
    const SpeechRecognition = (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Voice speech recognition is not supported in this browser. Please type your query.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(transcript);
          handleSend(transcript);
        }
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed z-50 transition-all duration-300 ${
      isExpanded 
        ? 'inset-4 sm:inset-10' 
        : 'bottom-4 right-4 sm:right-6 w-[calc(100vw-32px)] sm:w-[420px] h-[580px] max-h-[85vh]'
    }`}>
      <div className="w-full h-full bg-white rounded-3xl shadow-2xl border border-emerald-200/80 flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-green-800 text-white p-4 flex items-center justify-between shadow-xs shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-emerald-600 flex items-center justify-center text-amber-300 shadow-inner">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-black flex items-center gap-1.5">
                <span>🌾 AI Farmer Brain</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="text-[10px] text-emerald-200 font-medium">
                {language === 'mr' ? '२४x७ डिजिटल कृषी सहाय्यक' : language === 'hi' ? '24x7 डिजिटल कृषि सहायक' : '24x7 Digital Agricultural Advisor'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-white">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 hover:bg-white/15 rounded-lg text-emerald-200 hover:text-white transition-colors"
              title="Expand / Collapse"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              id="close-chat-btn"
              type="button"
              onClick={onClose}
              className="p-1.5 hover:bg-white/15 rounded-lg text-emerald-200 hover:text-white transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Question Chips */}
        <div className="bg-emerald-50/70 p-2 border-b border-emerald-100/60 overflow-x-auto flex gap-1.5 no-scrollbar shrink-0">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(prompt)}
              className="whitespace-nowrap px-2.5 py-1 bg-white hover:bg-emerald-100/80 border border-emerald-200/80 rounded-full text-[11px] text-slate-700 font-medium transition-colors shadow-2xs cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs ${
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              }`}>
                {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div className={`max-w-[82%] rounded-2xl p-3.5 text-xs shadow-2xs space-y-1.5 ${
                msg.sender === 'user'
                  ? 'bg-emerald-700 text-white rounded-tr-xs'
                  : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs'
              }`}>
                <div className="leading-relaxed whitespace-pre-line font-normal">
                  {msg.text}
                </div>

                {msg.sender === 'ai' && (
                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <span className="text-[9px] text-slate-400">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSpeak(msg.text)}
                      className="text-emerald-700 hover:text-emerald-900 flex items-center gap-1 text-[10px] font-semibold cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>{t.voiceReadAloud}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-slate-500 text-xs bg-white p-3 rounded-2xl border border-slate-200/70 w-fit">
              <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
              <span>{t.loadingAI}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                isListening
                  ? 'bg-rose-600 text-white border-rose-700 animate-pulse'
                  : 'bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border-slate-200'
              }`}
              title="Voice Input"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.askQuestionPrompt}
              className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-emerald-600 focus:bg-white"
            />

            <button
              id="send-chat-msg-btn"
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
