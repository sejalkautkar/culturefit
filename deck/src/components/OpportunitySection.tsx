import { Sparkles } from 'lucide-react';
import { OPPORTUNITY_IDEAS } from '../data/deckData';

const METRIC_STYLES: Record<string, string> = {
  Conversion: 'bg-[#EEF2FF] text-[#4338CA]',
  Discovery: 'bg-[#F0FDF4] text-[#15803D]',
  Retention: 'bg-[#FFFBEB] text-[#B45309]',
  Engagement: 'bg-[#F3F3F5] text-[#111111]',
};

export function OpportunitySection() {
  return (
    <section
      id="opportunity"
      className="bg-white rounded-2xl border border-[#EAEAEA] p-6 md:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)]"
    >
      <div className="pb-5 border-b border-[#EFEFEF] mb-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#767676]">
          03 · OPPORTUNITY MAP
        </p>
        <h2 className="text-[28px] md:text-[32px] font-black tracking-tight text-[#111111] mt-1">
          6 Ranked Ideas by Impact &amp; Effort
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {OPPORTUNITY_IDEAS.map((idea) => (
          <div
            key={idea.rank}
            className={`rounded-xl p-5 flex flex-col justify-between ${
              idea.isHero
                ? 'bg-[#111111] text-white border border-[#111111]'
                : 'bg-[#FAFAFA] text-[#111111] border border-[#EAEAEA]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                    idea.isHero
                      ? 'bg-white text-[#111111]'
                      : 'bg-white border border-[#E5E5E5] text-[#111111]'
                  }`}
                >
                  #{idea.rank} {idea.isHero ? '· HERO' : ''}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                    idea.isHero
                      ? 'bg-[#FACC15] text-[#111111]'
                      : METRIC_STYLES[idea.metric]
                  }`}
                >
                  {idea.metric}
                </span>
              </div>

              <h3 className="text-[16px] font-bold mb-1.5 flex items-center gap-1.5">
                {idea.isHero && (
                  <Sparkles className="w-4 h-4 text-[#FACC15] shrink-0" />
                )}
                <span>{idea.title}</span>
              </h3>
              <p
                className={`text-[12px] leading-snug ${
                  idea.isHero ? 'text-white/80' : 'text-[#555555]'
                }`}
              >
                {idea.summary}
              </p>
            </div>

            <div
              className={`mt-4 pt-2.5 border-t flex items-center justify-between text-[11px] font-semibold ${
                idea.isHero
                  ? 'border-white/15 text-white/80'
                  : 'border-[#E5E5E5] text-[#555555]'
              }`}
            >
              <span>Impact: {idea.impact}</span>
              <span>Effort: {idea.effort}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
