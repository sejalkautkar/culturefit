import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { TECH_STACK_SUMMARY } from '../data/deckData';

const PROTOTYPE_URL =
  import.meta.env.VITE_PROTOTYPE_URL || 'http://localhost:5173';

export function ClosingSection() {
  return (
    <section
      id="closing"
      className="bg-[#111111] text-white rounded-2xl p-6 md:p-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FACC15] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>07 · ARCHITECTURE &amp; LIVE DEMO</span>
          </div>
          <h2 className="text-[28px] md:text-[36px] font-black tracking-tight leading-tight">
            Designed Like Culture Circle. Built to Ship.
          </h2>
          <p className="text-[13px] text-white/75 mt-2.5 max-w-xl leading-relaxed">
            Every flow in this case study runs end-to-end—powered by Gemini AI styling with verified Culture Circle catalog data and an instant deterministic fallback.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <a
              href={PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#111111] text-[13px] font-bold px-5 h-11 rounded-lg hover:bg-[#F3F3F5] transition-colors"
            >
              <span>Open Working Prototype</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://www.culture-circle.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/25 text-white text-[13px] font-semibold px-5 h-11 rounded-lg hover:bg-white/10 transition-colors"
            >
              <span>culture-circle.com</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          {TECH_STACK_SUMMARY.map((row) => (
            <div
              key={row.layer}
              className="rounded-lg bg-white/5 border border-white/10 px-4 py-3"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/55">
                {row.layer}
              </p>
              <p className="text-[13px] font-semibold text-white mt-0.5">
                {row.tech}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-white/55">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
          <span>CultureFit (FIT LAB) · Product Case Study &amp; Presentation</span>
        </div>
        <span>Culture Circle · Crack The Game Code</span>
      </div>
    </section>
  );
}
