import { Headphones, ShieldCheck, Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white border-t border-[#222222] mt-12">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-white/10">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider">
                100% Verified Authentic
              </p>
              <p className="text-[11px] text-white/65 mt-0.5">
                Multi-point physical authentication on every sneaker, apparel,
                and luxury piece.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Headphones className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider">
                Culture Concierge
              </p>
              <p className="text-[11px] text-white/65 mt-0.5">
                Dedicated styling and priority order support for every FIT LAB
                curated look.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider">
                Xpress Fulfilment
              </p>
              <p className="text-[11px] text-white/65 mt-0.5">
                Fast-track dispatch and pan-India insured delivery from verified
                sources.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="leading-[0.9] tracking-tighter font-black text-[15px] uppercase">
            CULTURE <span className="text-white/60 font-semibold">CIRCLE · FIT LAB</span>
          </div>
          <p className="text-[11px] text-white/50">
            © {new Date().getFullYear()} Culture Circle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
