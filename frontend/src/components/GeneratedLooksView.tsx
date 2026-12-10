import { ArrowLeft, ArrowRight, Bookmark, RefreshCw } from 'lucide-react';
import { fallbackImg, formatINR, getLookTotal } from '../data/catalog';
import type { Gender, GeneratedLook, Slot } from '../types';

interface GeneratedLooksViewProps {
  gender: Gender;
  budget: number;
  prompt: string;
  generatedLooks: GeneratedLook[];
  savedLooks: GeneratedLook[];
  isGenerating: boolean;
  onBack: () => void;
  onShuffle: () => void;
  onToggleSave: (look: GeneratedLook) => void;
  onRemixLook: (look: GeneratedLook) => void;
}

export function GeneratedLooksView({
  gender,
  budget,
  prompt,
  generatedLooks,
  savedLooks,
  isGenerating,
  onBack,
  onShuffle,
  onToggleSave,
  onRemixLook,
}: GeneratedLooksViewProps) {
  return (
    <main className="max-w-[1360px] mx-auto px-4 md:px-8 pt-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#767676] hover:text-[#111111] mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Shop By Look
          </button>
          <h1 className="text-[26px] font-bold tracking-tight text-[#111111]">
            3 Looks Styled For You
          </h1>
          <p className="text-[13px] text-[#767676] mt-0.5">
            {gender === 'men' ? 'Men' : 'Women'} · Budget Under{' '}
            {formatINR(budget)}
            {prompt ? ` · "${prompt}"` : ''}
          </p>
        </div>

        <button
          onClick={onShuffle}
          disabled={isGenerating}
          className="inline-flex items-center gap-2 bg-white border border-[#E5E5E5] hover:border-[#111111] text-[12px] font-semibold px-4 h-10 rounded-lg transition-colors self-start disabled:opacity-60"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`}
          />
          Shuffle New Set
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {generatedLooks.map((look) => {
          const total = getLookTotal(look);
          const isSaved = savedLooks.some(
            (l) => l.id === look.id && l.title === look.title
          );

          return (
            <div
              key={look.id}
              className="bg-white rounded-xl border border-[#EAEAEA] p-5 flex flex-col justify-between hover:border-[#D4D4D8] transition-colors"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.14em] text-[#767676] uppercase">
                      {look.tag} · 4 PIECES
                    </span>
                    <h2 className="text-[17px] font-bold text-[#111111] mt-0.5">
                      {look.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => onToggleSave(look)}
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                      isSaved
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'border-[#EAEAEA] text-[#555555] hover:text-[#111111]'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>

                {/* Clean 2x2 Product Grid */}
                <div className="grid grid-cols-2 gap-2.5 mb-5">
                  {(Object.keys(look.pieces) as Slot[]).map((slot) => {
                    const item = look.pieces[slot];
                    return (
                      <div
                        key={slot}
                        className="group relative aspect-square rounded-xl bg-[#F7F7F7] overflow-hidden border border-[#F0F0F0]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(e) =>
                            (e.currentTarget.src = fallbackImg(item.brand))
                          }
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-2.5 text-white">
                          <p className="text-[11px] font-semibold leading-tight truncate">
                            {item.brand}
                          </p>
                          <p className="text-[10px] text-white/85 tabular-nums">
                            {formatINR(item.price)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Clean Footer */}
              <div className="pt-4 border-t border-[#F2F2F2] flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#888888]">
                    Outfit Total
                  </p>
                  <p className="text-[18px] font-bold text-[#111111] tabular-nums">
                    {formatINR(total)}
                  </p>
                </div>
                <button
                  onClick={() => onRemixLook(look)}
                  className="inline-flex items-center gap-2 bg-[#111111] text-white text-[12px] font-semibold px-5 h-10 rounded-lg hover:bg-[#2A2A2A] transition-colors"
                >
                  <span>Remix Look</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
