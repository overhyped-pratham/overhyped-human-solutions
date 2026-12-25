import { useState } from 'react';
import { Check, Loader2, X } from 'lucide-react';
import type { AdvisorBroBrief, ServiceCardData } from '../data/siteData';

interface RebellionModalProps {
  isOpen: boolean;
  selectedService: ServiceCardData | null;
  advisorBrief?: AdvisorBroBrief | null;
  onClose: () => void;
}

export function RebellionModal({
  isOpen,
  selectedService,
  advisorBrief,
  onClose,
}: RebellionModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [convention, setConvention] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!isOpen && !selectedService && !advisorBrief) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (advisorBrief) {
        const res = await fetch('/api/advisor-bro/deploy', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            context: convention,
            track: advisorBrief.track,
            productId: advisorBrief.product.id,
            selectedModules: advisorBrief.selectedModules,
            cadence: advisorBrief.cadence,
            deliveryMode: advisorBrief.deliveryMode,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Could not deploy product brief.');
        }
        setSubmittedRef(data.referenceCode || 'ADV-LOCKED');
      } else {
        const res = await fetch('/api/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, convention }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Could not transmit brief.');
        }
        setSubmittedRef(data.referenceCode || 'OHS-BRIEF');
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Network error. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    setErrorMsg(null);
    setSubmitting(false);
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
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto chamfer-panel border-2 border-[#76B900] bg-[#0C0C0C] text-white p-7 md:p-9 brutal-shadow-green relative"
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
        ) : submittedRef ? (
          <div className="py-8 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-[#76B900] bg-[#76B900] text-[#000000]">
              <Check className="h-7 w-7" />
            </div>
            <div className="font-tech text-xs font-bold uppercase tracking-[0.18em] text-[#A5DE15] tabular-nums">
              REFERENCE · {submittedRef}
            </div>
            <h3 className="font-display uppercase text-3xl sm:text-4xl text-white">
              {advisorBrief
                ? 'ADVISOR BRO PRODUCT LOCKED.'
                : 'CONVENTION MARKED FOR DELETION.'}
            </h3>
            <p className="font-ui text-sm md:text-base text-[#EEEEEE]/80 max-w-md mx-auto">
              {advisorBrief
                ? `We logged your ${advisorBrief.track} configuration for "${advisorBrief.product.name}". Pratham Shaliya & team will reply within 24 hours with kickoff access.`
                : 'We logged your brief. Founder Pratham Shaliya & the Overhyped Human Solutions team will reply within 24 hours—no sales reps, no slide decks.'}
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
              {advisorBrief
                ? `ADVISOR BRO // ${advisorBrief.track} DEPLOYMENT`
                : '✦ // START YOUR REBELLION'}
            </div>
            <h3 className="font-display uppercase text-3xl sm:text-4xl leading-[0.94] text-white pr-8">
              {advisorBrief
                ? advisorBrief.product.name
                : 'WHAT CONVENTION ARE WE ELIMINATING?'}
            </h3>

            {advisorBrief && (
              <div className="border border-[#76B900]/45 bg-[#161616] p-4 space-y-2 font-tech text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#A5DE15] font-bold tabular-nums">
                  <span>{advisorBrief.product.sku}</span>
                  <span>
                    {advisorBrief.cadence} · {advisorBrief.deliveryMode}
                  </span>
                </div>
                {advisorBrief.spec && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-white font-bold tabular-nums border-t border-white/15 pt-2">
                    <span>{advisorBrief.spec.estimatedDays} Days Est.</span>
                    <span>{advisorBrief.spec.investmentRange}</span>
                  </div>
                )}
                <div className="text-[#EEEEEE]/75 font-ui text-xs">
                  Modules: {advisorBrief.selectedModules.join(' · ')}
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="border border-[#E52020] bg-[#E52020]/15 px-4 py-2.5 font-tech text-xs text-[#FF8A8A]"
              >
                {errorMsg}
              </div>
            )}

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
                  {advisorBrief
                    ? 'TARGET BUSINESS CONTEXT & BOTTLENECK'
                    : 'THE BORING NORM YOU WANT TO BREAK'}
                </label>
                <textarea
                  rows={3}
                  required
                  value={convention}
                  onChange={(e) => setConvention(e.target.value)}
                  placeholder={
                    advisorBrief
                      ? `Share your current ${advisorBrief.track} goals, stack, or deadline so we tailor your ${advisorBrief.product.shortName} sprint.`
                      : "Tell us what makes your current category look identical—and what we're building instead."
                  }
                  className="w-full border border-white/25 bg-[#161616] px-4 py-2.5 font-ui text-sm text-white placeholder:text-[#636363] focus:border-[#76B900] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="chamfer-btn w-full inline-flex items-center justify-center gap-2 bg-[#76B900] py-3.5 font-tech text-xs font-bold uppercase tracking-[0.16em] text-[#000000] hover:bg-[#A5DE15] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>LOCKING BRIEF...</span>
                </>
              ) : (
                <span>
                  {advisorBrief ? 'LOCK PRODUCT SCOPE →' : 'TRANSMIT BRIEF →'}
                </span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
