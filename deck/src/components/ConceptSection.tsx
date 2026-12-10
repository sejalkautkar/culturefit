import { ArrowRight, Lock, RefreshCw, ShoppingBag, Sparkles } from 'lucide-react';

const LOOP_STEPS = [
  { step: '01', title: 'Pick or Type a Vibe', desc: 'Tap a look or describe what you want.', icon: Sparkles },
  { step: '02', title: 'Lock Favorites', desc: 'Pin the pieces you want to keep.', icon: Lock },
  { step: '03', title: 'AI Remix', desc: 'Swap or nudge the unlocked slots.', icon: RefreshCw },
  { step: '04', title: 'PDP & Bag', desc: 'Check details in a new tab and buy.', icon: ShoppingBag },
];

export function ConceptSection() {
  return (
    <section
      id="concept"
      className="bg-white rounded-2xl border border-[#EAEAEA] p-6 md:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)]"
    >
      <div className="pb-5 border-b border-[#EFEFEF] mb-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#767676]">
          05 · HOW IT WORKS
        </p>
        <h2 className="text-[28px] md:text-[32px] font-black tracking-tight text-[#111111] mt-1">
          The 4-Step Styling Loop
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {LOOP_STEPS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="bg-[#FAFAFA] rounded-xl border border-[#EAEAEA] p-5 relative"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="w-9 h-9 rounded-lg bg-[#111111] text-white flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-[12px] font-black text-[#CCCCCC] tabular-nums">
                  {item.step}
                </span>
              </div>
              <h3 className="text-[15px] font-bold text-[#111111]">
                {item.title}
              </h3>
              <p className="text-[12px] text-[#555555] mt-1">{item.desc}</p>
              {idx < LOOP_STEPS.length - 1 && (
                <ArrowRight className="hidden lg:block w-4 h-4 text-[#CCCCCC] absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
