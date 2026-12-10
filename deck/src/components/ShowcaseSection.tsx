import { useState } from 'react';
import { Check, Maximize2, X } from 'lucide-react';
import { CASE_STUDY_SCREENS, type CaseStudyScreen } from '../data/deckData';
import { MacBookMockup } from './DeviceMockups';

export function ShowcaseSection() {
  const [zoomed, setZoomed] = useState<CaseStudyScreen | null>(null);

  return (
    <section id="showcase" className="space-y-8">
      <div className="bg-white rounded-2xl border border-[#EAEAEA] p-6 md:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#767676]">
          06 · PRODUCT WALKTHROUGH
        </p>
        <h2 className="text-[28px] md:text-[32px] font-black tracking-tight text-[#111111] mt-1">
          Inside the CultureFit Prototype
        </h2>
      </div>

      {CASE_STUDY_SCREENS.map((screen) => (
        <div
          key={screen.id}
          className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.02)]"
        >
          <div className="p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#EFEFEF]">
            <div className="max-w-xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#767676]">
                {screen.step}
              </span>
              <h3 className="text-[22px] font-black tracking-tight text-[#111111] mt-1">
                {screen.title}
              </h3>
              <p className="text-[13px] text-[#555555] mt-1">
                {screen.summary}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2.5 shrink-0">
              <span className="text-[11px] font-semibold text-[#15803D] bg-[#F0FDF4] px-3 py-1 rounded-lg">
                {screen.metricImpact}
              </span>
              <div className="flex flex-wrap gap-2">
                {screen.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-[#FAFAFA] border border-[#E5E5E5] px-2.5 py-1 rounded-lg text-[#111111]"
                  >
                    <Check className="w-3 h-3 text-[#111111]" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#F3F3F5] px-6 md:px-14 py-10 relative">
            <button
              onClick={() => setZoomed(screen)}
              className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 bg-white/95 border border-[#E5E5E5] text-[#111111] text-[11px] font-semibold px-3 py-1.5 rounded-lg shadow-sm hover:bg-white transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Zoom</span>
            </button>

            <MacBookMockup
              src={screen.image}
              alt={screen.title}
              onClick={() => setZoomed(screen)}
              className="max-w-4xl mx-auto"
            />
          </div>
        </div>
      ))}

      {zoomed && (
        <div
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl max-w-6xl w-full overflow-hidden shadow-2xl"
          >
            <div className="px-5 h-12 border-b border-[#EAEAEA] flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#111111]">
                {zoomed.title}
              </span>
              <button
                onClick={() => setZoomed(null)}
                className="w-8 h-8 rounded-lg hover:bg-[#F3F3F5] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-[#FAFAFA]">
              <img
                src={zoomed.image}
                alt={zoomed.title}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
