import {
  ArrowRight,
  Bookmark,
  Lock,
  RefreshCw,
  Unlock,
  Zap,
} from 'lucide-react';
import { fallbackImg, formatINR, getLookTotal } from '../data/catalog';
import type {
  CatalogData,
  CatalogSlotKey,
  GeneratedLook,
  Product,
  Slot,
} from '../types';

const SLOT_KEY_MAP: Record<Slot, CatalogSlotKey> = {
  top: 'tops',
  bottom: 'bottoms',
  shoe: 'shoes',
  accessory: 'accessories',
};

interface RemixStudioViewProps {
  catalog: CatalogData;
  activeLook: GeneratedLook;
  lockedSlots: Record<Slot, boolean>;
  selectedSizes: Record<string, string>;
  swapSlot: Slot | null;
  isRemixing: boolean;
  onToggleLock: (slot: Slot) => void;
  onSetSwapSlot: (slot: Slot | null) => void;
  onRemixUnlocked: (nudge?: string) => void;
  onReplacePiece: (slot: Slot, item: Product) => void;
  onOpenPdp: (item: Product, slot: Slot) => void;
  isSaved: boolean;
  onToggleSave: (look: GeneratedLook) => void;
  onReviewFinal: () => void;
}

export function RemixStudioView({
  catalog,
  activeLook,
  lockedSlots,
  selectedSizes,
  swapSlot,
  isRemixing,
  onToggleLock,
  onSetSwapSlot,
  onRemixUnlocked,
  onReplacePiece,
  onOpenPdp,
  isSaved,
  onToggleSave,
  onReviewFinal,
}: RemixStudioViewProps) {
  const slots: Slot[] = ['top', 'bottom', 'shoe', 'accessory'];

  return (
    <main className="max-w-[1360px] mx-auto px-4 md:px-8 pt-7 pb-24">
      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-[20px] font-bold tracking-tight text-[#111111]">
              {activeLook.title}
            </h1>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F3F3F5] text-[#555555] uppercase">
              {Object.values(lockedSlots).filter(Boolean).length} of 4 Locked
            </span>
          </div>
          <p className="text-[12px] text-[#767676]">
            Lock pieces you love, then remix the rest or swap any item
            individually.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onToggleSave(activeLook)}
            className={`inline-flex items-center gap-1.5 text-[12px] font-semibold px-4 h-10 rounded-lg border transition-colors ${
              isSaved
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#111111]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved Look' : 'Save Look'}
          </button>
          <button
            onClick={onReviewFinal}
            className="inline-flex items-center gap-2 bg-[#111111] text-white text-[12px] font-semibold px-5 h-10 rounded-lg hover:bg-[#2A2A2A]"
          >
            <span>
              Review Final Fit · {formatINR(getLookTotal(activeLook))}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2-COLUMN EDITORIAL WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* LEFT COLUMN: Visual Outfit Board + Playful Remix Engine */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-[#EAEAEA] p-5 sticky top-32">
          <div className="grid grid-cols-2 gap-3 mb-5">
            {slots.map((slot) => {
              const item = activeLook.pieces[slot];
              const isLocked = lockedSlots[slot];
              return (
                <div
                  key={slot}
                  onClick={() => onOpenPdp(item, slot)}
                  className={`relative aspect-square rounded-xl overflow-hidden bg-[#F7F7F7] cursor-pointer border-2 transition-all ${
                    isLocked
                      ? 'border-[#111111]'
                      : 'border-transparent hover:border-[#D4D4D8]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) =>
                      (e.currentTarget.src = fallbackImg(item.brand))
                    }
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    title={isLocked ? 'Unlock piece' : 'Lock piece'}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLock(slot);
                    }}
                    className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      isLocked
                        ? 'bg-[#111111] text-white'
                        : 'bg-white/90 text-[#555555] hover:text-[#111111]'
                    }`}
                  >
                    {isLocked ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : (
                      <Unlock className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <span className="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur-sm text-[#111111] text-[10px] font-bold uppercase px-2 py-0.5 rounded-md">
                    {slot}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Tactile Remix CTA */}
          <button
            onClick={() => onRemixUnlocked()}
            disabled={isRemixing}
            className="w-full bg-[#111111] hover:bg-[#2A2A2A] text-white text-[13px] font-semibold h-11 rounded-lg flex items-center justify-center gap-2 transition-colors mb-3.5 disabled:opacity-70"
          >
            <RefreshCw
              className={`w-4 h-4 ${isRemixing ? 'animate-spin' : ''}`}
            />
            <span>{isRemixing ? 'Remixing...' : 'Remix Unlocked Pieces'}</span>
          </button>

          {/* Quick AI Steering Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-[#888888] mr-1">
              AI Nudge:
            </span>
            {['Make it darker', 'Lower budget', 'More minimal'].map((nudge) => (
              <button
                key={nudge}
                onClick={() => onRemixUnlocked(nudge)}
                disabled={isRemixing}
                className="text-[11px] font-medium bg-[#F3F3F5] hover:bg-[#EAEAEF] text-[#111111] px-3 py-1.5 rounded-lg transition-colors disabled:opacity-60"
              >
                {nudge}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Clean Culture Circle Piece Cards + Inline Replacement Picker */}
        <div className="lg:col-span-7 space-y-3.5">
          {slots.map((slot) => {
            const item = activeLook.pieces[slot];
            const isLocked = lockedSlots[slot];
            const isSwapping = swapSlot === slot;
            const alternatives =
              catalog[activeLook.gender][SLOT_KEY_MAP[slot]] || [];

            return (
              <div
                key={slot}
                className="bg-white rounded-xl border border-[#EAEAEA] p-4 transition-all"
              >
                <div
                  onClick={() => onOpenPdp(item, slot)}
                  className="flex items-center gap-4 cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-xl bg-[#F7F7F7] overflow-hidden shrink-0 border border-[#F0F0F0]">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) =>
                        (e.currentTarget.src = fallbackImg(item.brand))
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#888888]">
                        {slot}
                      </span>
                      {item.xpress && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold bg-[#FFFBEB] text-[#111111] px-1.5 py-0.5 rounded">
                          <Zap className="w-2.5 h-2.5 fill-[#FACC15] text-[#FACC15]" />
                          XPRESS
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] font-bold text-[#111111] truncate">
                      {item.brand}
                    </p>
                    <p className="text-[12px] text-[#666666] truncate">
                      {item.name}
                    </p>
                    <div className="flex items-center gap-2.5 mt-1.5">
                      <span className="text-[14px] font-bold text-[#111111] tabular-nums">
                        {formatINR(item.price)}
                      </span>
                      <span className="text-[11px] text-[#767676]">
                        · Size:{' '}
                        <strong className="text-[#111111]">
                          {selectedSizes[slot] || item.sizes[0]}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Clean Action Controls */}
                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLock(slot);
                      }}
                      className={`px-3 h-9 rounded-lg text-[12px] font-semibold flex items-center gap-1.5 border transition-colors ${
                        isLocked
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="w-3.5 h-3.5" />
                      ) : (
                        <Unlock className="w-3.5 h-3.5" />
                      )}
                      <span>{isLocked ? 'Locked' : 'Lock'}</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSetSwapSlot(isSwapping ? null : slot);
                      }}
                      className={`px-3 h-9 rounded-lg text-[12px] font-semibold border transition-colors ${
                        isSwapping
                          ? 'bg-[#F3F3F5] border-[#111111] text-[#111111]'
                          : 'bg-white border-[#E5E5E5] text-[#111111] hover:bg-[#F7F7F7]'
                      }`}
                    >
                      Replace
                    </button>
                  </div>
                </div>

                {/* Inline Alternatives Strip */}
                {isSwapping && (
                  <div className="mt-4 pt-4 border-t border-[#F0F0F0]">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#767676]">
                        Verified {slot} Alternatives
                      </span>
                      <button
                        onClick={() => onSetSwapSlot(null)}
                        className="text-[11px] text-[#767676] hover:text-[#111111]"
                      >
                        Close
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {alternatives.map((alt) => {
                        const isCurrent = alt.id === item.id;
                        return (
                          <button
                            key={alt.id}
                            onClick={() => onReplacePiece(slot, alt)}
                            className={`text-left p-2 rounded-xl border transition-all flex items-center gap-2.5 ${
                              isCurrent
                                ? 'border-[#111111] bg-[#FAFAFA]'
                                : 'border-[#EFEFEF] hover:border-[#BBBBBB]'
                            }`}
                          >
                            <img
                              src={alt.image}
                              alt={alt.name}
                              className="w-12 h-12 rounded-lg object-cover bg-[#F7F7F7] shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-[11px] font-bold text-[#111111] truncate">
                                {alt.brand}
                              </p>
                              <p className="text-[10px] text-[#666666] truncate">
                                {alt.name}
                              </p>
                              <p className="text-[11px] font-bold text-[#111111] mt-0.5 tabular-nums">
                                {formatINR(alt.price)}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <p className="text-[11px] text-[#999999] text-center pt-2">
            Powered by Gemini AI styling with verified Culture Circle catalog
            data.
          </p>
        </div>
      </div>
    </main>
  );
}
