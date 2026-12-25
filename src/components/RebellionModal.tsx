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
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-xl chamfer-panel border-2 border-[#76B900] bg-[#0C0C0C] text-white p-7 md:p-9 brutal-shadow-green relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#161616] text-white hover:bg-[#76B900] hover:text-[#000000] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {selectedService ? (
          <div className="space-y-5">
            <div className="font-tech text-xs font-bold uppercase tracking-[0.2em] text-[#76B900]">
              BLUEPRINT // {selectedService.index} OF {selectedService.total}
            </div>
            <h3 className="font-display uppercase text-3xl sm:text-4xl leading-[0.94] text-white pr-8">
              {selectedService.title}
            </h3>
            <p className="text-sm md:text-base text-[#EEEEEE]/80 font-ui leading-relaxed">
              {selectedService.blueprintSummary}
            </p>
            <div className="border border-white/20 bg-[#161616] p-5 space-y-3">
              <div className="font-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#76B900]">
                SHIPPED DELIVERABLES
              </div>
              {selectedService.deliverables.map((d) => (
                <div key={d} className="flex items-center gap-2.5 text-sm font-ui text-white">
                  <span className="h-2 w-2 bg-[#76B900]" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="chamfer-btn w-full bg-[#76B900] py-3.5 font-tech text-xs font-bold uppercase tracking-[0.16em] text-[#000000] hover:bg-[#A5DE15] transition-colors cursor-pointer"
            >
              CLOSE BLUEPRINT
            </button>
          </div>
        ) : submitted ? (
          <div className="py-8 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-[#76B900] bg-[#76B900] text-[#000000]">
              <Check className="h-7 w-7" />
            </div>
            <h3 className="font-display uppercase text-3xl sm:text-4xl text-white">
              CONVENTION MARKED FOR DELETION.
            </h3>
            <p className="font-ui text-sm md:text-base text-[#EEEEEE]/80 max-w-md mx-auto">
              We received your brief. Founder Pratham Shaliya &amp; the Overhyped Human
              Solutions team will reply within 24 hours—no sales reps, no slide decks.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="chamfer-btn bg-[#76B900] px-7 py-3 font-tech text-xs font-bold uppercase tracking-[0.16em] text-[#000000] hover:bg-[#A5DE15] transition-colors cursor-pointer"
            >
              BACK TO SITE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="font-tech text-xs font-bold uppercase tracking-[0.2em] text-[#76B900]">
              ✦ // START YOUR REBELLION
            </div>
            <h3 className="font-display uppercase text-3xl sm:text-4xl leading-[0.94] text-white pr-8">
              WHAT CONVENTION ARE WE ELIMINATING?
            </h3>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#898989] mb-1.5">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full border border-white/25 bg-[#161616] px-4 py-2.5 font-ui text-sm text-white placeholder:text-[#636363] focus:border-[#76B900] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#898989] mb-1.5">
                  WORK EMAIL
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@startup.io"
                  className="w-full border border-white/25 bg-[#161616] px-4 py-2.5 font-ui text-sm text-white placeholder:text-[#636363] focus:border-[#76B900] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#898989] mb-1.5">
                  THE BORING NORM YOU WANT TO BREAK
                </label>
                <textarea
                  rows={3}
                  required
                  value={convention}
                  onChange={(e) => setConvention(e.target.value)}
                  placeholder="Tell us what makes your current category look identical—and what we're building instead."
                  className="w-full border border-white/25 bg-[#161616] px-4 py-2.5 font-ui text-sm text-white placeholder:text-[#636363] focus:border-[#76B900] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="chamfer-btn w-full bg-[#76B900] py-3.5 font-tech text-xs font-bold uppercase tracking-[0.16em] text-[#000000] hover:bg-[#A5DE15] transition-colors cursor-pointer"
            >
              TRANSMIT BRIEF →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
