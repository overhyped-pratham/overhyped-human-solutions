import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { FOUNDER } from '../data/siteData';

export function FoundersSection() {
  return (
    <section
      id="founder"
      className="relative z-20 bg-white border-t border-[#0A0A0A] px-4 py-14 sm:px-6 md:py-20 md:px-12"
    >
      <div className="mx-auto max-w-[1260px]">
        <div className="rounded-2xl sm:rounded-3xl border border-[#0A0A0A] bg-[#F5F0E8] p-5 sm:p-8 md:p-12 brutal-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Left Identity */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0A0A0A] bg-white px-3 py-1 font-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#CC2200]">
                <span className="h-2 w-2 rounded-full bg-[#CC2200]" />
                <span>FOUNDER // HUMAN BEHIND THE CODE</span>
              </div>

              <h2 className="font-editorial font-black uppercase text-[2.1rem] sm:text-5xl md:text-6xl leading-[0.94] tracking-tight text-[#0A0A0A]">
                {FOUNDER.name}
              </h2>

              <div className="font-tech text-xs md:text-sm uppercase tracking-[0.16em] text-[#3A3A3A]">
                {FOUNDER.role} —{' '}
                <span className="text-[#CC2200] font-bold">
                  {FOUNDER.motto}
                </span>
              </div>

              <p className="max-w-2xl text-sm md:text-base leading-relaxed text-[#3A3A3A] font-ui pt-1">
                {FOUNDER.bio}
              </p>
            </div>

            {/* Right Direct Links */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={FOUNDER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#0A0A0A] bg-white px-5 py-4 transition-all hover:-translate-y-0.5 hover:bg-[#0A0A0A] hover:text-white brutal-shadow-sm"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#F5F0E8] text-[#0A0A0A] group-hover:bg-[#CC2200] group-hover:text-white transition-colors">
                    <Github className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#CC2200] font-bold">
                      GITHUB
                    </div>
                    <div className="font-tech text-xs md:text-sm font-bold">
                      {FOUNDER.githubHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#CC2200]" />
              </a>

              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#0A0A0A] bg-white px-5 py-4 transition-all hover:-translate-y-0.5 hover:bg-[#0A0A0A] hover:text-white brutal-shadow-sm"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#F5F0E8] text-[#0A0A0A] group-hover:bg-[#CC2200] group-hover:text-white transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#CC2200] font-bold">
                      LINKEDIN
                    </div>
                    <div className="font-tech text-xs md:text-sm font-bold">
                      {FOUNDER.linkedinHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#CC2200]" />
              </a>

              <a
                href={`mailto:${FOUNDER.email}`}
                className="group flex items-center justify-between rounded-2xl border border-[#0A0A0A] bg-white px-5 py-4 transition-all hover:-translate-y-0.5 hover:bg-[#0A0A0A] hover:text-white brutal-shadow-sm"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#F5F0E8] text-[#0A0A0A] group-hover:bg-[#CC2200] group-hover:text-white transition-colors">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#CC2200] font-bold">
                      DIRECT EMAIL
                    </div>
                    <div className="font-tech text-xs md:text-sm font-bold break-all">
                      {FOUNDER.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#CC2200]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
