import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

type Message = {
  id: string;
  type: 'user' | 'bot';
  text: string;
};

export function Chatbot() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          type: 'bot',
          text: t('landing.chatbot.welcome') as string
        }
      ]);
    }
  }, [isOpen, messages.length, t]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const processUserMessage = (text: string) => {
    setIsTyping(true);
    const lowerText = text.toLowerCase();
    
    let responseKey = 'chatbot.responses.default';
    
    if (
      lowerText.includes('empresa') || 
      lowerText.includes('precio') || 
      lowerText.includes('roi') ||
      lowerText.includes('productividad') ||
      lowerText.includes('absentismo') ||
      lowerText.includes('company') ||
      lowerText.includes('cost') ||
      lowerText.includes('productivity') ||
      lowerText.includes('absenteeism')
    ) {
      responseKey = 'landing.chatbot.responses.company';
    } else if (
      lowerText.includes('dormir') || 
      lowerText.includes('método') || 
      lowerText.includes('metodo') || 
      lowerText.includes('potencial') ||
      lowerText.includes('ciencia') ||
      lowerText.includes('ia') ||
      lowerText.includes('big data') ||
      lowerText.includes('sleep') ||
      lowerText.includes('method') ||
      lowerText.includes('potential') ||
      lowerText.includes('science') ||
      lowerText.includes('ai')
    ) {
      responseKey = 'landing.chatbot.responses.method';
    } else if (
      lowerText.includes('demo') || 
      lowerText.includes('contacto') || 
      lowerText.includes('agendar') ||
      lowerText.includes('contact') ||
      lowerText.includes('schedule')
    ) {
      responseKey = 'landing.chatbot.responses.demo';
    } else if (
      lowerText.includes('empleado') || 
      lowerText.includes('trabajador') || 
      lowerText.includes('dashboard') || 
      lowerText.includes('biometrico') ||
      lowerText.includes('employee') ||
      lowerText.includes('worker') ||
      lowerText.includes('biometric')
    ) {
      responseKey = 'landing.chatbot.responses.employee';
    } else {
      responseKey = 'landing.chatbot.responses.default';
    }

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'bot',
          text: t(responseKey) as string
        }
      ]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue.trim();
    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        type: 'user',
        text: userMsg
      }
    ]);
    setInputValue('');
    processUserMessage(userMsg);
  };

  const sendQuickReply = (key: string, text: string) => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        type: 'user',
        text: text
      }
    ]);
    
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'bot',
          text: t(key) as string
        }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        aria-label="Open chat"
      >
        <div className="absolute inset-0 rounded-full bg-fuchsia-500 animate-ping opacity-30"></div>
        <span className="material-symbols-outlined text-3xl relative z-10 group-hover:rotate-12 transition-transform">
          chat_bubble
        </span>
      </button>

      <div 
        className={`fixed bottom-24 right-6 z-50 w-[90vw] md:w-96 h-[500px] max-h-[70vh] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20 flex flex-col overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-bottom-right ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 pointer-events-none translate-y-10'}`}
        style={{ 
          background: 'rgba(255, 255, 255, 0.1)', 
          backdropFilter: 'blur(15px)',
          WebkitBackdropFilter: 'blur(15px)'
        }}
      >
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/10 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-xl">medical_services</span>
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[rgba(200,200,200,0.3)]"></div>
            </div>
            <div>
              <h3 className="font-headline font-bold text-white text-sm">
                {t('landing.chatbot.title')}
              </h3>
              <p className="text-xs text-white/70 flex items-center gap-1">
                {t('landing.chatbot.online')}
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/80 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar flex flex-col">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-md ${
                  msg.type === 'user' 
                    ? 'bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white rounded-tr-none' 
                    : 'bg-white/20 text-white backdrop-blur-md rounded-tl-none border border-white/10'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          
          {messages.length <= 2 && (
            <div className="flex flex-col gap-2 mt-4 items-start">
              <button 
                onClick={() => sendQuickReply('landing.chatbot.responses.company', t('landing.chatbot.quick_replies.company') as string)}
                className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-full border border-white/20 transition-colors text-left"
              >
                {t('landing.chatbot.quick_replies.company')}
              </button>
              <button 
                onClick={() => sendQuickReply('landing.chatbot.responses.method', t('landing.chatbot.quick_replies.method') as string)}
                className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-full border border-white/20 transition-colors text-left"
              >
                {t('landing.chatbot.quick_replies.method')}
              </button>
              <button 
                onClick={() => sendQuickReply('landing.chatbot.responses.demo', t('landing.chatbot.quick_replies.demo') as string)}
                className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-full border border-white/20 transition-colors text-left"
              >
                {t('landing.chatbot.quick_replies.demo')}
              </button>
            </div>
          )}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white/20 backdrop-blur-md rounded-2xl rounded-tl-none px-4 py-4 text-sm shadow-md border border-white/10 flex gap-1">
                <span className="w-1.5 h-1.5 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="p-3 bg-black/20 backdrop-blur-md border-t border-white/10">
          <form onSubmit={handleSend} className="flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t('landing.chatbot.placeholder') as string}
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-white/50 focus:outline-none focus:border-fuchsia-500 transition-colors"
            />
            <button 
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
