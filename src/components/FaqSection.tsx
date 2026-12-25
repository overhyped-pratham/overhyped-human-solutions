import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/siteData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<string>('01');

  return (
    <section
      id="faq"
      className="relative z-20 bg-[#F7F7F7] border-t-2 border-[#000000] px-4 py-16 sm:px-6 md:py-24 md:px-12 overflow-x-clip"
    >
      <div className="relative mx-auto max-w-[1160px]">
        <div className="pointer-events-none absolute -top-6 right-0 font-display text-[9rem] md:text-[12rem] leading-none text-stroke-subtle select-none hidden md:block">
          06
        </div>

        <div className="relative z-10 font-tech text-xs font-bold uppercase tracking-[0.2em] text-[#549A00] mb-4">
          ✦ 06 // FAQ &amp; STRAIGHT TALK
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 md:mb-12">
          <h2 className="lg:col-span-7 font-display uppercase text-[2.4rem] sm:text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight text-[#000000]">
            FREQUENTLY ASKED{' '}
            <span className="text-[#76B900]">OBJECTIONS.</span>
          </h2>
          <p className="lg:col-span-5 font-tech text-xs md:text-sm leading-relaxed text-[#636363]">
            // EVERYTHING CONVENTIONAL AGENCIES DODGE ON DISCOVERY CALLS, ANSWERED
            WITHOUT SPIN.
          </p>
        </div>

        {/* Single Bordered Spec-Receipt Accordion Card */}
        <div className="relative z-10 border-2 border-[#000000] bg-white overflow-hidden brutal-shadow">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === item.index;
            return (
              <div
                key={item.index}
                className={idx !== FAQS.length - 1 ? 'border-b border-dashed border-black/25' : ''}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? '' : item.index)}
                  className="w-full flex items-center justify-between gap-3 sm:gap-4 px-5 py-5 md:px-9 md:py-7 text-left hover:bg-[#F7F7F7] transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-3 sm:gap-4 md:gap-6">
                    <span className="font-tech text-xs font-bold text-[#549A00] shrink-0">
                      {item.index}
                    </span>
                    <span className="font-ui font-bold text-base sm:text-lg md:text-xl text-[#000000]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center border-2 border-[#000000] transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#76B900] text-[#000000] rotate-180'
                        : 'bg-[#F7F7F7] text-[#000000]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-6 sm:pl-14 md:px-9 md:pb-8 md:pl-20 text-sm md:text-base leading-relaxed text-[#4B4B4B] font-ui max-w-3xl">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
