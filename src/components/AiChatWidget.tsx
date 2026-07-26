import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Bot, X, Send, Sparkles, Phone, MapPin, ChevronRight, MessageSquare, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/wrapartData';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  actionButton?: {
    label: string;
    action: () => void;
  };
}

interface AiChatWidgetProps {
  onOpenQuoteModal: (initialService?: string) => void;
}

export const AiChatWidget: React.FC<AiChatWidgetProps> = ({ onOpenQuoteModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: "👋 Hi! I'm the WRAPART AI Assistant. How can I help you transform or protect your vehicle today in Birmingham?",
      time: 'Just now',
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'How much is a full vehicle wrap?',
    'What is Paint Protection Film (PPF)?',
    'Where is your Sydney Rd studio?',
    'How long does installation take?',
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Generate dynamic contextual response based on prompt
  const generateBotResponse = (userPrompt: string): { text: string; actionButton?: { label: string; action: () => void } } => {
    const lower = userPrompt.toLowerCase().trim();

    // 1. Full Vehicle Wrap Pricing & Cost
    if (
      (lower.includes('wrap') && (lower.includes('price') || lower.includes('cost') || lower.includes('how much') || lower.includes('estimate') || lower.includes('quote') || lower.includes('rate') || lower.includes('full'))) ||
      lower.includes('how much is a full vehicle wrap')
    ) {
      return {
        text: "💰 Full Vehicle Wraps at WRAPART start from **£2,342 - £2,712** depending on your vehicle model, size, and material finish (3M Satin, High-Gloss, Matte, or Flip/Chameleon).\n\n• Compact / Hatchback: £1,795 - £2,200\n• Coupe / Saloon: £2,342 - £2,712\n• SUV / 4x4 / Estate: £2,650 - £3,200\n• Supercars & Exotics: £2,950+\n\nWould you like to calculate an exact quote using our interactive estimator?",
        actionButton: {
          label: 'Launch Quote Estimator',
          action: () => {
            setIsOpen(false);
            onOpenQuoteModal('full-wraps');
          },
        },
      };
    }

    // 2. PPF (Paint Protection Film)
    if (lower.includes('ppf') || lower.includes('paint protection') || lower.includes('chip') || lower.includes('stone') || lower.includes('suntek') || lower.includes('xpel') || lower.includes('scratch')) {
      return {
        text: "🛡️ Paint Protection Film (PPF) is an ultra-durable clear polyurethane film with thermal self-healing technology that shields against stone chips and scratches with a 10-Year Warranty.\n\n• Front End PPF (Bumper, Hood, Wings, Mirrors): £1,250 - £1,650\n• Full Body PPF (Gloss or Stealth Satin): £2,950 - £3,800\n• Track Pack (High Impact Zones): £1,750 - £2,100\n\nAll PPF is computer pre-cut using factory templates for zero body blade contact.",
        actionButton: {
          label: 'Get PPF Quote',
          action: () => {
            setIsOpen(false);
            onOpenQuoteModal('ppf-protection');
          },
        },
      };
    }

    // 3. Window Tinting
    if (lower.includes('tint') || lower.includes('window') || lower.includes('privacy') || lower.includes('glass')) {
      return {
        text: "🕶️ Precision Ceramic Window Tinting packages start from **£180 - £280** depending on window count. Provides 99% UV rejection and heat insulation with a 3-hour turnaround.",
        actionButton: {
          label: 'Book Window Tinting',
          action: () => {
            setIsOpen(false);
            onOpenQuoteModal('window-tinting');
          },
        },
      };
    }

    // 4. Chrome Delete / Dechrome / Blackout
    if (lower.includes('chrome') || lower.includes('dechrome') || lower.includes('blackout') || lower.includes('trim')) {
      return {
        text: "✨ High-Gloss or Satin Black Chrome Delete packages start from **£250 - £450** for window surrounds, front grilles, side vents, and badging.",
      };
    }

    // 5. Roof Wrap / Calipers
    if (lower.includes('roof') || lower.includes('caliper') || lower.includes('brake') || lower.includes('carbon')) {
      return {
        text: "🏎️ High-Gloss Piano Black or Forged Carbon Roof Wraps start from **£220 - £350**. High-heat Ceramic Brake Caliper Refinishing starts at **£295**.",
      };
    }

    // 6. Specific Vehicle Models (BMW, Tesla, Porsche, Audi, Mercedes, Range Rover, Ford, Golf, etc.)
    const makeMatches = ['bmw', 'tesla', 'porsche', 'audi', 'mercedes', 'range rover', 'land rover', 'lamborghini', 'mclaren', 'ferrari', 'golf', 'ford', 'mustang', 'nissan'];
    const foundMake = makeMatches.find((m) => lower.includes(m));
    if (foundMake) {
      const makeFormatted = foundMake.toUpperCase();
      return {
        text: `🚘 For a **${makeFormatted}**, a full color-change wrap in 3M or Avery Supreme typically ranges between **£2,342 - £2,712**, while full PPF protection ranges from **£2,950 - £3,500**.\n\nYou can calculate an exact breakdown for your model in our quote tool!`,
        actionButton: {
          label: `Calculate ${makeFormatted} Quote`,
          action: () => {
            setIsOpen(false);
            onOpenQuoteModal();
          },
        },
      };
    }

    // 7. Studio Location & Address
    if (lower.includes('location') || lower.includes('where') || lower.includes('address') || lower.includes('sydney rd') || lower.includes('birmingham') || lower.includes('studio') || lower.includes('map')) {
      return {
        text: `📍 WRAPART Studio is located at:\n**3 Sydney Rd, Birmingham B9 4QB, UK**\n\n🕒 Hours:\n• Mon-Fri: 8:00 AM - 6:00 PM\n• Sat: 9:00 AM - 4:00 PM\n\nCall us on ${BUSINESS_INFO.phone} or drop by for a free paint surface inspection!`,
      };
    }

    // 8. Turnaround & Installation Time
    if (lower.includes('time') || lower.includes('long') || lower.includes('duration') || lower.includes('turnaround') || lower.includes('days') || lower.includes('hours')) {
      return {
        text: "⏱️ Turnaround Times:\n• Full Wraps & PPF: 3 to 5 working days (includes 24-hr post-cure climate inspection bay).\n• Window Tinting & Chrome Delete: 3 to 6 hours (same-day completion).",
      };
    }

    // 9. Warranty & Quality
    if (lower.includes('warranty') || lower.includes('guarantee') || lower.includes('peel') || lower.includes('bubble') || lower.includes('quality')) {
      return {
        text: "✅ Warranty Coverage:\n• 7-Year manufacturer warranty on 3M 2080 & Avery Dennison vinyl color wraps.\n• 10-Year anti-yellowing and anti-cracking warranty on SunTek & XPEL PPF.\n• All work guaranteed against lifting or edge peeling.",
      };
    }

    // 10. Booking / Appointments
    if (lower.includes('book') || lower.includes('appointment') || lower.includes('schedule') || lower.includes('reserve') || lower.includes('contact')) {
      return {
        text: "📅 Booking an appointment is easy! You can get an instant estimate online or contact our team directly:\n• Phone: +44 800 954 0100\n• WhatsApp: +44 7817 006993\n• Studio: 3 Sydney Rd, Birmingham B9 4QB",
        actionButton: {
          label: 'Book Consultation',
          action: () => {
            setIsOpen(false);
            onOpenQuoteModal();
          },
        },
      };
    }

    // 11. Greetings
    if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey') || lower.includes('greetings')) {
      return {
        text: "👋 Hello! Welcome to WRAPART Studio Birmingham. How can I help transform or protect your vehicle today? Feel free to ask about wrap costs, PPF packages, studio location, or request a custom quote!",
      };
    }

    // Default Fallback with Comprehensive Information
    return {
      text: `At WRAPART Birmingham, we specialize in full color-change wraps (from £2,342 - £2,712), self-healing PPF (£1,250 - £3,800), ceramic window tinting (£180+), and chrome delete (£250+).\n\nHow can we help with your vehicle today?`,
      actionButton: {
        label: 'Get Free Instant Quote',
        action: () => {
          setIsOpen(false);
          onOpenQuoteModal();
        },
      },
    };
  };

  const handleSend = (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || isTyping) return;

    // 1. Instantly append user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // 2. Simulate AI Processing & append response
    setTimeout(() => {
      const response = generateBotResponse(messageText);

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionButton: response.actionButton,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 550);
  };

  return createPortal(
    <>
      {/* Floating Action Icons Dock (Right Side Vertical Dock on Mobile) */}
      <div 
        className="fixed bottom-6 right-6 z-[9990] flex flex-col gap-3 items-end pointer-events-auto floating-actions floating-contact-buttons chat-widgets-container chat-widget-container bg-[#121212]/95 p-2 rounded-2xl sm:rounded-full border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          left: 'auto',
          top: 'auto',
          zIndex: 9990,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          alignItems: 'flex-end',
          pointerEvents: 'auto'
        }}
      >
        {/* 1. AI Assistant Icon Widget */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all transform hover:scale-110 flex items-center justify-center cursor-pointer border-2 border-black relative ${
            isOpen 
              ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.6)]' 
              : 'bg-[#B8FF3D] hover:bg-[#a3eb25] text-black shadow-[0_0_20px_rgba(184,255,61,0.5)]'
          }`}
          aria-label="Toggle AI Assistant"
          title="WRAPART AI Assistant"
        >
          {isOpen ? <X className="w-5 h-5 text-black" /> : <Bot className="w-5 sm:w-6 h-5 sm:h-6 text-black fill-black" />}
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-black animate-pulse" />
        </button>

        {/* 2. Phone / Call Icon Button */}
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/20 hover:border-[#B8FF3D] text-white shadow-xl transition-all transform hover:scale-110 flex items-center justify-center cursor-pointer"
          aria-label="Call WRAPART Studio"
          title={`Call WRAPART Studio (${BUSINESS_INFO.phone})`}
        >
          <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#B8FF3D]" />
        </a>

        {/* 3. Official WhatsApp Icon Button */}
        <a
          href="https://wa.me/447817006993?text=Hi%20WRAPART%20Studio,%20I'd%20like%20to%20get%20a%20quote%20for%20my%20vehicle."
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all transform hover:scale-110 flex items-center justify-center cursor-pointer border-2 border-black relative"
          aria-label="Chat on WhatsApp"
          title="Chat live on WhatsApp (+44 7817 006993)"
        >
          <svg className="w-4 sm:w-5 h-4 sm:h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.762.459 3.481 1.332 5.001l-1.416 5.17 5.291-1.388c1.464.798 3.115 1.218 4.781 1.219h.005c5.506 0 9.989-4.478 9.99-9.985.001-2.667-1.033-5.176-2.915-7.061-1.882-1.883-4.389-2.92-7.058-2.922zm5.836 14.18c-.242.683-1.402 1.303-1.928 1.384-.526.082-1.205.118-3.486-.826-2.918-1.208-4.796-4.183-4.942-4.377-.145-.195-1.189-1.583-1.189-3.02 0-1.437.753-2.146 1.021-2.438.268-.292.585-.365.78-.365.195 0 .39.001.56.009.182.008.427-.069.667.508.244.586.829 2.023.902 2.17.073.146.122.316.024.511-.097.195-.146.316-.292.487-.146.171-.308.383-.44.514-.146.146-.299.305-.129.597.17.292.756 1.248 1.62 2.018 1.111.99 2.048 1.298 2.341 1.444.292.146.463.122.634-.073.17-.195.731-.852.926-1.144.195-.292.39-.244.658-.146.268.097 1.706.804 2.001.95.292.146.487.219.56.341.073.122.073.707-.17 1.39z"/>
          </svg>
        </a>
      </div>

      {/* Interactive Chat Popup Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-[10000] ai-chatbot-window w-[90vw] sm:w-[380px] h-[520px] bg-[#121212] border border-[#B8FF3D]/30 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-zinc-900 to-black border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-[#B8FF3D] text-black flex items-center justify-center font-bold">
                <Bot className="w-5 h-5 fill-black" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-sm text-white uppercase flex items-center space-x-1.5">
                  <span>WRAPART AI</span>
                  <span className="text-[10px] font-mono bg-[#B8FF3D]/20 text-[#B8FF3D] px-2 py-0.5 rounded-full">
                    24/7 ONLINE
                  </span>
                </h3>
                <p className="text-[11px] text-zinc-400">Ask anything about Wraps, PPF & Booking</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-[88%] ${
                    m.sender === 'user'
                      ? 'bg-[#B8FF3D] text-black font-semibold rounded-br-none shadow-md'
                      : 'bg-zinc-800/90 text-zinc-200 border border-white/10 rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-line">{m.text}</p>

                  {/* Optional Action Button embedded in Bot response */}
                  {m.actionButton && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        m.actionButton.action();
                      }}
                      className="mt-2.5 w-full py-1.5 px-3 rounded-lg bg-[#B8FF3D] text-black font-extrabold text-[11px] uppercase tracking-wider flex items-center justify-center space-x-1 hover:bg-[#a3eb25] transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 fill-black" />
                      <span>{m.actionButton.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <span className="text-[9px] text-zinc-500 mt-1 px-1">{m.time}</span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex flex-col items-start">
                <div className="p-3 rounded-2xl bg-zinc-800/90 border border-white/10 rounded-bl-none text-zinc-400 flex items-center space-x-2">
                  <span className="text-[11px]">WRAPART AI is thinking</span>
                  <span className="flex space-x-1">
                    <span className="w-1.5 h-1.5 bg-[#B8FF3D] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#B8FF3D] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#B8FF3D] rounded-full animate-bounce"></span>
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-3 py-2 bg-black/40 border-t border-white/5 flex items-center space-x-2 overflow-x-auto no-scrollbar">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(qp)}
                disabled={isTyping}
                className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 hover:border-[#B8FF3D] text-[10px] text-zinc-300 hover:text-[#B8FF3D] whitespace-nowrap transition-colors shrink-0 cursor-pointer disabled:opacity-50"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Quick CTA Banner in Chat */}
          <div className="p-2 bg-[#B8FF3D]/10 border-t border-[#B8FF3D]/20 flex items-center justify-between px-3">
            <span className="text-[11px] text-zinc-300 font-medium">Ready for an exact quote?</span>
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                onOpenQuoteModal();
              }}
              className="text-[10px] font-extrabold uppercase bg-[#B8FF3D] text-black px-2.5 py-1 rounded-md flex items-center space-x-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 fill-black" />
              <span>Get Quote</span>
            </button>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="px-4 py-3 bg-zinc-950 border-t border-white/10 flex items-center space-x-2.5 w-full pr-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#B8FF3D]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2 rounded-xl bg-[#B8FF3D] text-black hover:bg-[#a3eb25] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <Send className="w-4 h-4 text-black" />
            </button>
          </form>

        </div>
      )}
    </>,
    document.body
  );
};

