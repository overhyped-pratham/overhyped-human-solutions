import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/siteData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<string>('01');

  return (
    <section
      id="faq"
      className="relative z-20 bg-[#F5F0E8] border-t border-[#0A0A0A] px-4 py-16 sm:px-6 md:py-24 md:px-12"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="font-tech text-xs font-bold uppercase tracking-[0.2em] text-[#CC2200] mb-4">
          ✦ FAQ &amp; STRAIGHT TALK
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 md:mb-12">
          <h2 className="lg:col-span-7 font-editorial font-black uppercase text-[2rem] sm:text-5xl md:text-6xl leading-[0.94] tracking-tight text-[#0A0A0A]">
            FREQUENTLY ASKED{' '}
            <span className="text-[#CC2200]">OBJECTIONS.</span>
          </h2>
          <p className="lg:col-span-5 font-tech text-xs md:text-sm leading-relaxed text-[#3A3A3A]">
            // EVERYTHING CONVENTIONAL AGENCIES DODGE ON DISCOVERY CALLS, ANSWERED
            WITHOUT SPIN.
          </p>
        </div>

        {/* Single Rounded White Card with 7 Accordion Rows */}
        <div className="rounded-2xl sm:rounded-3xl border border-[#0A0A0A] bg-white overflow-hidden brutal-shadow">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === item.index;
            return (
              <div
                key={item.index}
                className={idx !== FAQS.length - 1 ? 'border-b border-[#0A0A0A]/15' : ''}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? '' : item.index)}
                  className="w-full flex items-center justify-between gap-3 sm:gap-4 px-5 py-5 md:px-9 md:py-7 text-left hover:bg-[#F5F0E8]/45 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-3 sm:gap-4 md:gap-6">
                    <span className="font-tech text-xs font-bold text-[#CC2200] shrink-0">
                      {item.index}
                    </span>
                    <span className="font-editorial font-bold text-base sm:text-lg md:text-2xl text-[#0A0A0A]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#0A0A0A] transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#CC2200] text-white rotate-180'
                        : 'bg-[#F5F0E8] text-[#0A0A0A]'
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
                    <div className="px-5 pb-6 sm:pl-14 md:px-9 md:pb-8 md:pl-20 text-sm md:text-base leading-relaxed text-[#3A3A3A] font-ui max-w-3xl">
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
