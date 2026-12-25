import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { FOUNDER } from '../data/siteData';

export function FoundersSection() {
  return (
    <section
      id="founder"
      className="relative z-20 bg-[#000000] text-white border-t-2 border-[#76B900] dark-tech-grid px-4 py-16 sm:px-6 md:py-24 md:px-12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1260px]">
        <div className="relative chamfer-panel border-2 border-[#76B900]/75 bg-[#161616] p-5 sm:p-8 md:p-12 brutal-shadow-green overflow-hidden">
          {/* Halftone & Manga Corner Badge */}
          <div className="pointer-events-none absolute right-0 top-0 h-44 w-56 halftone-dark opacity-45" />
          <div className="absolute right-0 top-0 bg-[#76B900] px-3 py-1 font-display text-lg text-[#000000]">
            07
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Left Identity */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 border border-[#76B900]/50 bg-[#0C0C0C] px-3 py-1 font-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#A5DE15]">
                <span className="h-2 w-2 rounded-full bg-[#76B900] animate-pulse" />
                <span>07 // HUMAN BEHIND THE CODE</span>
              </div>

              <h2 className="font-display uppercase text-[2.6rem] sm:text-6xl md:text-7xl leading-[0.9] tracking-tight text-[#FFFFFF]">
                {FOUNDER.name}
              </h2>

              <div className="font-tech text-xs md:text-sm uppercase tracking-[0.16em] text-[#898989]">
                {FOUNDER.role} —{' '}
                <span className="text-[#76B900] font-bold">
                  {FOUNDER.motto}
                </span>
              </div>

              <p className="max-w-2xl text-sm md:text-base leading-relaxed text-[#EEEEEE]/80 font-ui pt-1">
                {FOUNDER.bio}
              </p>
            </div>

            {/* Right Direct Links */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={FOUNDER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-2 border-white/20 bg-[#0C0C0C] px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-[#76B900] hover:bg-[#76B900] hover:text-[#000000]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center border border-[#76B900]/50 bg-[#161616] text-[#76B900] group-hover:bg-[#000000] group-hover:text-[#A5DE15] transition-colors">
                    <Github className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#76B900] group-hover:text-[#000000] font-bold">
                      GITHUB
                    </div>
                    <div className="font-tech text-xs md:text-sm font-bold">
                      {FOUNDER.githubHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#76B900] group-hover:text-[#000000]" />
              </a>

              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-2 border-white/20 bg-[#0C0C0C] px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-[#76B900] hover:bg-[#76B900] hover:text-[#000000]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center border border-[#76B900]/50 bg-[#161616] text-[#76B900] group-hover:bg-[#000000] group-hover:text-[#A5DE15] transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#76B900] group-hover:text-[#000000] font-bold">
                      LINKEDIN
                    </div>
                    <div className="font-tech text-xs md:text-sm font-bold">
                      {FOUNDER.linkedinHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#76B900] group-hover:text-[#000000]" />
              </a>

              <a
                href={`mailto:${FOUNDER.email}`}
                className="group flex items-center justify-between border-2 border-white/20 bg-[#0C0C0C] px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-[#76B900] hover:bg-[#76B900] hover:text-[#000000]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center border border-[#76B900]/50 bg-[#161616] text-[#76B900] group-hover:bg-[#000000] group-hover:text-[#A5DE15] transition-colors">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#76B900] group-hover:text-[#000000] font-bold">
                      DIRECT EMAIL
                    </div>
                    <div className="font-tech text-xs md:text-sm font-bold break-all">
                      {FOUNDER.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#76B900] group-hover:text-[#000000]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
