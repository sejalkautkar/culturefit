import { Bookmark } from 'lucide-react';
import { formatINR, getLookTotal } from '../data/catalog';
import type { GeneratedLook } from '../types';

interface SavedLooksViewProps {
  savedLooks: GeneratedLook[];
  onExplore: () => void;
  onReopenStudio: (look: GeneratedLook) => void;
}

export function SavedLooksView({
  savedLooks,
  onExplore,
  onReopenStudio,
}: SavedLooksViewProps) {
  return (
    <main className="max-w-[1180px] mx-auto px-4 md:px-8 pt-8 pb-20">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#111111]">
            Saved Looks
          </h1>
          <p className="text-[13px] text-[#767676]">
            Reopen any saved outfit to continue remixing or shop.
          </p>
        </div>
        <button
          onClick={onExplore}
          className="bg-[#111111] text-white text-[12px] font-semibold px-5 h-10 rounded-lg"
        >
          Explore Shop By Look
        </button>
      </div>

      {savedLooks.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#EAEAEA] py-16 text-center">
          <Bookmark className="w-8 h-8 text-[#CCCCCC] mx-auto mb-3" />
          <p className="text-[15px] font-bold text-[#111111]">
            No saved looks yet
          </p>
          <p className="text-[13px] text-[#767676] mt-1 mb-5">
            Start from any editorial look or generate a custom fit to save it
            here.
          </p>
          <button
            onClick={onExplore}
            className="bg-[#111111] text-white text-[12px] font-semibold px-5 h-10 rounded-lg"
          >
            Start Styling
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savedLooks.map((look, idx) => (
            <div
              key={`${look.id}-${idx}`}
              className="bg-white rounded-xl border border-[#EAEAEA] p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[15px] font-bold text-[#111111]">
                  {look.title}
                </h3>
                <span className="text-[11px] text-[#888888]">
                  {look.savedAt}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {Object.values(look.pieces).map((item) => (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.name}
                    className="aspect-square rounded-lg object-cover bg-[#F7F7F7]"
                  />
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#F2F2F2]">
                <span className="text-[15px] font-bold tabular-nums">
                  {formatINR(getLookTotal(look))}
                </span>
                <button
                  onClick={() => onReopenStudio(look)}
                  className="bg-[#111111] text-white text-[12px] font-semibold px-4 h-9 rounded-lg"
                >
                  Reopen Studio
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
