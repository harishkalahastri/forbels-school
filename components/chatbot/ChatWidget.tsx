'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, GraduationCap } from 'lucide-react'

type Language = 'en' | 'hi' | 'te';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const CHIPS: Record<Language, string[]> = {
  en: [
    "What are the fees for Class 5?",
    "Do you have hostel facilities?",
    "How do I apply for admission?",
    "What sports does the school offer?"
  ],
  hi: [
    "कक्षा 5 की फीस क्या है?",
    "क्या हॉस्टल की सुविधा है?",
    "एडमिशन के लिए कैसे आवेदन करें?",
    "स्कूल में कौन से खेल हैं?"
  ],
  te: [
    "క్లాస్ 5 ఫీజు ఎంత?",
    "హాస్టల్ వసతి ఉందా?",
    "అడ్మిషన్ కోసం ఎలా అప్లై చేయాలి?",
    "పాఠశాలలో ఏ ఆటలు ఉన్నాయి?"
  ]
};

const WELCOME_MESSAGES: Record<Language, string> = {
  en: "Namaste! Welcome to Frobels Residential High School. How can I assist you with admissions, fees, or campus life today?",
  hi: "नमस्ते! फ्रोबेल्स रेसिडेंशियल हाई स्कूल में आपका स्वागत है। आज मैं प्रवेश, फीस या कैंपस लाइफ के बारे में आपकी क्या सहायता कर सकता हूँ?",
  te: "నమస్తే! ఫ్రోబెల్స్ రెసిడెన్షియల్ హై స్కూల్ కి స్వాగతం. ఈరోజు అడ్మిషన్లు, ఫీజులు లేదా క్యాంపస్ లైఫ్ గురించి నేను మీకు ఎలా సహాయం చేయగలను?"
};

const PLACEHOLDERS: Record<Language, string> = {
  en: "Ask Frobels Assistant...",
  hi: "फ्रोबेल्स असिस्टेंट से पूछें...",
  te: "ఫ్రోబెల్స్ అసిస్టెంట్ ని అడగండి..."
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset messages when chat widget is opened for the first time
    if (messages.length === 0) {
      setMessages([{ role: 'assistant', content: WELCOME_MESSAGES[lang] }]);
    }
  }, [isOpen]);

  useEffect(() => {
    // If language changes and we only have the greeting, swap the greeting language
    if (messages.length === 1 && messages[0].role === 'assistant') {
      setMessages([{ role: 'assistant', content: WELCOME_MESSAGES[lang] }]);
    }
  }, [lang]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chatHistory = [...messages, userMessage];
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: chatHistory }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: data.content }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev, 
        { role: 'assistant', content: "Our assistant is temporarily unavailable. Please contact our helpdesk at +91 9490023289 for direct assistance." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-end">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-frobels-green flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 group bg-white z-10"
      >
        <span className="absolute inset-0 rounded-full bg-frobels-green/30 animate-ping pointer-events-none" />
        <img 
          src="/niaa-avatar.png" 
          alt="Niaa Avatar" 
          className="h-full w-full object-cover" 
        />
      </button>

      {/* Speech Bubble Popup */}
      <AnimatePresence>
        {!isOpen && showBubble && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -10 }}
            transition={{ delay: 1, duration: 0.3 }}
            className="absolute left-16 bottom-1 bg-white border border-gray-300/80 rounded-2xl p-4 shadow-xl text-gray-800 w-[220px] font-body z-0"
          >
            {/* Close Button */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
              }}
              className="absolute -top-2.5 -left-2.5 h-6.5 w-6.5 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-lg focus:outline-none transition-colors border-2 border-white"
              title="Close popup"
            >
              <X className="h-3.5 w-3.5 stroke-[3]" />
            </button>

            {/* Speech bubble text */}
            <p className="text-xs font-semibold leading-normal select-none text-left">
              Hey! I am Niaa... Your<br />Admission Assistant.
            </p>

            {/* Pointer / Triangle pointing to the left button */}
            <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[8px] border-r-white filter drop-shadow-[-1px_0_0_rgba(209,213,219,0.8)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 22, stiffness: 200 }}
            className="absolute bottom-18 left-0 w-[350px] sm:w-[380px] h-[500px] bg-frobels-dark border border-frobels-brown/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col backdrop-blur-md"
          >
            {/* Header */}
            <div className="bg-frobels-mid/45 p-4 border-b border-frobels-brown/15 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="h-9 w-9 rounded-full bg-frobels-green flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-frobels-cream" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-frobels-cream leading-tight">Frobels Assistant</h3>
                  <span className="text-[10px] text-frobels-green font-medium">Online Helper</span>
                </div>
              </div>

              {/* Language Selector */}
              <div className="flex items-center space-x-1.5 bg-frobels-dark/80 rounded-md p-0.5 border border-frobels-brown/15 text-[10px] font-bold">
                {(['en', 'hi', 'te'] as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      lang === l 
                        ? 'bg-frobels-green text-frobels-cream' 
                        : 'text-frobels-cream/65 hover:text-frobels-cream'
                    }`}
                  >
                    {l === 'en' ? 'EN' : l === 'hi' ? 'हिं' : 'తె'}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-frobels-dark/95">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm font-body shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-frobels-green text-frobels-cream rounded-tr-none'
                      : 'bg-frobels-cream text-frobels-dark rounded-tl-none border border-frobels-brown/10'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-frobels-cream text-frobels-dark rounded-2xl rounded-tl-none px-4 py-3 flex space-x-1 items-center border border-frobels-brown/10">
                    <span className="w-1.5 h-1.5 bg-frobels-dark/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-frobels-dark/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-frobels-dark/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Question Chips (Only shown at start) */}
            {messages.length === 1 && !isLoading && (
              <div className="px-4 py-2 bg-frobels-dark/95 flex flex-wrap gap-1.5 border-t border-frobels-brown/10">
                {CHIPS[lang].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleSend(chip)}
                    className="text-left text-[11px] font-body bg-frobels-mid/30 hover:bg-frobels-mid/50 border border-frobels-brown/15 text-frobels-cream/90 rounded-full px-3 py-1.5 transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
              className="p-3 bg-frobels-mid/10 border-t border-frobels-brown/15 flex items-center space-x-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={PLACEHOLDERS[lang]}
                className="flex-1 bg-frobels-dark/90 border border-frobels-brown/20 rounded-full px-4 py-2 text-xs font-body text-frobels-cream placeholder-frobels-cream/40 focus:outline-none focus:border-frobels-green"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="h-8 w-8 rounded-full bg-frobels-green text-frobels-cream flex items-center justify-center hover:bg-frobels-mid active:scale-95 transition-all disabled:opacity-50"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
