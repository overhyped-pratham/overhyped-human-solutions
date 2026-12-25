import { useState } from 'react';
import { Send, Terminal, X } from 'lucide-react';

interface ChatMessage {
  role: 'bot' | 'user';
  text: string;
}

const QUICK_PROMPTS = [
  'What does "Eliminate the Convention" mean?',
  'How fast do you ship?',
  'What do you actually build?',
];

export function AntiHypeAssistant({ onOpenModal }: { onOpenModal: () => void }) {
  const [open, setOpen] = useState(false);
  const [rawTruthMode, setRawTruthMode] = useState(true);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'bot',
      text: 'HUMAN-01 online. Toggle RAW TRUTH for zero agency spin, or ask how Overhyped Human Solutions eliminates your category conventions.',
    },
  ]);

  const replyTo = (query: string) => {
    const q = query.toLowerCase();
    let answer = '';

    if (q.includes('fast') || q.includes('time') || q.includes('ship')) {
      answer = rawTruthMode
        ? '48 hours to a clickable prototype. 2–4 weeks to full production. Legacy agencies burn 6 weeks just aligning on font weights.'
        : 'We operate in rapid 48-hour build loops so you see real interactive software in days, not slide decks in quarters.';
    } else if (q.includes('build') || q.includes('service') || q.includes('do')) {
      answer = rawTruthMode
        ? 'Three things: scroll-to-roll flagship websites people actually remember, custom AI workflows that replace manual glue-work, and anti-template product identities.'
        : 'We specialize in bespoke scroll-driven web experiences, custom AI agent systems, and category-defining product design.';
    } else if (q.includes('founder') || q.includes('who') || q.includes('pratham') || q.includes('contact')) {
      answer = rawTruthMode
        ? 'Founded by Pratham Shaliya. Reach him directly at ssudhirasha@gmail.com, GitHub (@overhyped-pratham), or LinkedIn (in/pratham-shaliya).'
        : 'Overhyped Human Solutions is founded by Pratham Shaliya. You can connect directly via email (ssudhirasha@gmail.com), GitHub, or LinkedIn in the Founder section.';
    } else if (q.includes('price') || q.includes('cost') || q.includes('slot')) {
      answer = rawTruthMode
        ? 'Fixed-scope sprints, full IP ownership, zero retainer hostage games. Click "Start Your Rebellion" and tell us what convention needs deleting.'
        : 'Engagements are scoped cleanly around outcomes with 100% code ownership. Book a strategy call to scope your build.';
    } else {
      answer = rawTruthMode
        ? '"Eliminate the Convention" means refusing to copy whatever boring SaaS layout your competitors bought. We design from first principles so buyers stop scrolling and remember you.'
        : 'Our motto is a filter for every line of code we ship: question default habits, remove unnecessary friction, and build distinct digital products.';
    }

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: query },
      { role: 'bot', text: answer },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    replyTo(input.trim());
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 sm:mb-4 w-[calc(100vw-2rem)] max-w-[370px] border-2 border-[#76B900] bg-[#0C0C0C] text-[#FFFFFF] brutal-shadow-green overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 bg-[#161616]">
            <div className="flex items-center gap-2 font-tech text-[11px] font-bold uppercase tracking-[0.14em]">
              <Terminal className="h-4 w-4 text-[#76B900]" />
              <span>HUMAN-01 // ANTI-HYPE CORE</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 text-white/70 hover:bg-white/10 hover:text-[#76B900] cursor-pointer"
              aria-label="Close assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Personality Toggle Switch */}
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 bg-[#000000] font-tech text-[10px] uppercase tracking-[0.16em]">
            <span className="text-[#898989]">TONE FILTER:</span>
            <button
              type="button"
              onClick={() => setRawTruthMode((v) => !v)}
              className="flex items-center gap-2 border border-white/25 px-2.5 py-1 cursor-pointer hover:border-[#76B900]"
            >
              <span className={!rawTruthMode ? 'text-white font-bold' : 'text-white/40'}>
                POLITE
              </span>
              <span className="text-white/30">/</span>
              <span className={rawTruthMode ? 'text-[#A5DE15] font-bold' : 'text-white/40'}>
                RAW TRUTH
              </span>
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-64 overflow-y-auto p-4 space-y-3 font-ui text-xs leading-relaxed">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`px-3.5 py-2.5 ${
                  m.role === 'user'
                    ? 'ml-8 bg-[#76B900] text-[#000000] font-semibold'
                    : 'mr-6 border border-white/15 bg-[#161616] text-[#EEEEEE]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Quick Chips */}
          <div className="flex flex-wrap gap-1.5 px-4 pb-3">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => replyTo(prompt)}
                className="border border-white/20 bg-[#161616] px-2.5 py-1 font-tech text-[10px] text-[#A5DE15] hover:border-[#76B900] hover:bg-[#76B900] hover:text-[#000000] transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/15 p-3 bg-[#161616]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask HUMAN-01..."
              className="flex-1 bg-transparent font-tech text-xs text-white placeholder:text-[#898989] focus:outline-none"
            />
            <button
              type="button"
              onClick={onOpenModal}
              className="border border-[#76B900]/60 px-2 py-1 font-tech text-[9px] uppercase text-[#A5DE15] hover:bg-[#76B900] hover:text-[#000000] cursor-pointer"
            >
              BOOK
            </button>
            <button
              type="submit"
              className="flex h-8 w-8 items-center justify-center bg-[#76B900] text-[#000000] hover:bg-[#A5DE15] transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Signature Circular NVIDIA Green Trigger with Hard Black Shadow */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#000000] bg-[#76B900] text-[#000000] brutal-shadow-sm transition-transform hover:scale-105 hover:bg-[#A5DE15] cursor-pointer"
        aria-label="Open HUMAN-01 Assistant"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2.4" />
            <path d="M5 19L19 5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </div>
  );
}
