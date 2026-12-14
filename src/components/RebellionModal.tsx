import { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { ServiceCardData } from '../data/siteData';

interface RebellionModalProps {
  isOpen: boolean;
  selectedService: ServiceCardData | null;
  onClose: () => void;
}

export function RebellionModal({
  isOpen,
  selectedService,
  onClose,
}: RebellionModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [convention, setConvention] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen && !selectedService) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setConvention('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A0A0A]/70 backdrop-blur-sm p-4"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl border-2 border-[#0A0A0A] bg-[#F5F0E8] p-7 md:p-9 brutal-shadow relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0A0A] bg-white text-[#0A0A0A] hover:bg-[#CC2200] hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {selectedService ? (
          <div className="space-y-5">
            <div className="font-tech text-xs font-bold uppercase tracking-[0.2em] text-[#CC2200]">
              BLUEPRINT // {selectedService.index} OF {selectedService.total}
            </div>
            <h3 className="font-editorial font-black uppercase text-3xl leading-[0.96] text-[#0A0A0A] pr-8">
              {selectedService.title}
            </h3>
            <p className="text-sm md:text-base text-[#3A3A3A] font-ui leading-relaxed">
              {selectedService.blueprintSummary}
            </p>
            <div className="rounded-2xl border border-[#0A0A0A] bg-white p-5 space-y-3">
              <div className="font-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#0A0A0A]">
                SHIPPED DELIVERABLES
              </div>
              {selectedService.deliverables.map((d) => (
                <div key={d} className="flex items-center gap-2.5 text-sm font-ui">
                  <span className="h-2 w-2 rounded-full bg-[#CC2200]" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full rounded-full border border-[#0A0A0A] bg-[#CC2200] py-3.5 font-tech text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
            >
              CLOSE BLUEPRINT
            </button>
          </div>
        ) : submitted ? (
          <div className="py-8 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#CC2200] text-white">
              <Check className="h-7 w-7" />
            </div>
            <h3 className="font-editorial font-black uppercase text-3xl text-[#0A0A0A]">
              CONVENTION MARKED FOR DELETION.
            </h3>
            <p className="font-ui text-sm md:text-base text-[#3A3A3A] max-w-md mx-auto">
              We received your brief. Founder Pratham Shaliya &amp; the Overhyped Human
              Solutions team will reply within 24 hours—no sales reps, no slide decks.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-7 py-3 font-tech text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#CC2200] transition-colors cursor-pointer"
            >
              BACK TO SITE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="font-tech text-xs font-bold uppercase tracking-[0.2em] text-[#CC2200]">
              ✦ // START YOUR REBELLION
            </div>
            <h3 className="font-editorial font-black uppercase text-3xl leading-[0.96] text-[#0A0A0A] pr-8">
              WHAT CONVENTION ARE WE ELIMINATING?
            </h3>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#3A3A3A] mb-1.5">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-[#0A0A0A] bg-white px-4 py-2.5 font-ui text-sm focus:border-[#CC2200] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#3A3A3A] mb-1.5">
                  WORK EMAIL
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@startup.io"
                  className="w-full rounded-xl border border-[#0A0A0A] bg-white px-4 py-2.5 font-ui text-sm focus:border-[#CC2200] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#3A3A3A] mb-1.5">
                  THE BORING NORM YOU WANT TO BREAK
                </label>
                <textarea
                  rows={3}
                  required
                  value={convention}
                  onChange={(e) => setConvention(e.target.value)}
                  placeholder="Tell us what makes your current category look identical—and what we're building instead."
                  className="w-full rounded-xl border border-[#0A0A0A] bg-white px-4 py-2.5 font-ui text-sm focus:border-[#CC2200] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full border border-[#0A0A0A] bg-[#CC2200] py-3.5 font-tech text-xs font-bold uppercase tracking-[0.16em] text-white brutal-shadow-sm hover:bg-[#0A0A0A] transition-colors cursor-pointer"
            >
              TRANSMIT BRIEF →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
