import {
  ArrowRight,
  Image as ImageIcon,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { fallbackImg, findProduct, formatINR } from '../data/catalog';
import type {
  CatalogData,
  EditorialLook,
  Gender,
  PinterestPreset,
} from '../types';

interface EntryViewProps {
  catalog: CatalogData;
  visibleEditorialLooks: EditorialLook[];
  gender: Gender;
  setGender: (g: Gender) => void;
  occasionFilter: string;
  setOccasionFilter: (occ: string) => void;
  prompt: string;
  setPrompt: (p: string) => void;
  budget: number;
  setBudget: (b: number) => void;
  showFiltersPopover: boolean;
  setShowFiltersPopover: (show: boolean) => void;
  selectedInspo: PinterestPreset | null;
  setSelectedInspo: (p: PinterestPreset | null) => void;
  onOpenInspoModal: () => void;
  isGenerating: boolean;
  onGenerate: () => void;
  onOpenEditorialLook: (look: EditorialLook) => void;
}

export function EntryView({
  catalog,
  visibleEditorialLooks,
  gender,
  setGender,
  occasionFilter,
  setOccasionFilter,
  prompt,
  setPrompt,
  budget,
  setBudget,
  showFiltersPopover,
  setShowFiltersPopover,
  selectedInspo,
  setSelectedInspo,
  onOpenInspoModal,
  isGenerating,
  onGenerate,
  onOpenEditorialLook,
}: EntryViewProps) {
  return (
    <main className="max-w-[1360px] mx-auto px-4 md:px-8 pt-8 pb-20">
      {/* Minimal Breadcrumb & Title */}
      <div className="text-center mb-7">
        <p className="text-[10px] tracking-[0.18em] uppercase text-[#888888] mb-1.5">
          HOME &nbsp;/&nbsp; FIT LAB
        </p>
        <h1 className="text-[28px] md:text-[34px] font-bold tracking-tight text-[#111111]">
          Shop By Look
        </h1>
        <p className="text-[13px] text-[#767676] mt-1">
          Pick a look to remix, or describe your vibe to build a complete
          verified outfit.
        </p>
      </div>

      {/* SINGLE, ZERO-CLUTTER EDITORIAL AI COMMAND BAR */}
      <div className="max-w-[780px] mx-auto mb-10 relative">
        <div className="bg-white rounded-xl border border-[#EAEAEA] p-2 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex items-center flex-1 px-3 py-1.5">
            <Sparkles className="w-4 h-4 text-[#111111] mr-2.5 shrink-0" />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onGenerate()}
              placeholder='Describe a fit — e.g. "Dark oversized concert fit under ₹25K"'
              className="w-full text-[14px] text-[#111111] placeholder-[#999999] focus:outline-none bg-transparent"
            />
          </div>

          <div className="flex items-center gap-2 px-2 sm:px-0">
            <button
              onClick={onOpenInspoModal}
              title="Upload Pinterest / Reference Photo"
              className={`flex items-center gap-1.5 px-3 h-10 rounded-lg text-[12px] font-medium border transition-colors ${
                selectedInspo
                  ? 'bg-[#F5F5F7] border-[#111111] text-[#111111]'
                  : 'border-[#EAEAEA] text-[#555555] hover:bg-[#F7F7F7]'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span className="hidden sm:inline">
                {selectedInspo ? 'Inspo Added' : 'Inspo'}
              </span>
            </button>

            <button
              onClick={onGenerate}
              disabled={isGenerating}
              className="flex-1 sm:flex-none bg-[#111111] text-white text-[13px] font-semibold px-5 h-10 rounded-lg hover:bg-[#2A2A2A] transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Styling...</span>
                </>
              ) : (
                <>
                  <span>Build Fit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Active Inspiration Chip */}
        {selectedInspo && (
          <div className="mt-2.5 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 bg-white border border-[#E5E5E5] rounded-full pl-1.5 pr-3 py-1 text-[12px]">
              <img
                src={selectedInspo.image}
                alt={selectedInspo.label}
                className="w-5 h-5 rounded-full object-cover"
              />
              <span className="font-medium text-[#111111]">
                Reference: {selectedInspo.label}
              </span>
              <button
                onClick={() => setSelectedInspo(null)}
                className="text-[#888888] hover:text-[#111111]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Compact Control Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {/* Men / Women Segmented Toggle */}
          <div className="inline-flex bg-[#EFEFF1] p-1 rounded-lg">
            {(['men', 'women'] as const).map((g) => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`px-5 py-1.5 rounded-md text-[12px] font-semibold uppercase tracking-wide transition-all ${
                  gender === g
                    ? 'bg-white text-[#111111] shadow-sm'
                    : 'text-[#767676] hover:text-[#111111]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Clean Underline Occasion Tabs */}
          <div className="flex items-center gap-5 text-[12px] font-semibold tracking-wide text-[#767676]">
            {['ALL', 'CONCERT', 'COLLEGE', 'DATE NIGHT', 'CASUAL'].map((occ) => (
              <button
                key={occ}
                onClick={() => setOccasionFilter(occ)}
                className={`pb-1 transition-colors ${
                  occasionFilter === occ
                    ? 'text-[#111111] border-b-2 border-[#111111]'
                    : 'hover:text-[#111111]'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>

          {/* Collapsible Budget & Preferences Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowFiltersPopover(!showFiltersPopover)}
              className="inline-flex items-center gap-2 bg-[#F3F3F5] hover:bg-[#EAEAEF] text-[#111111] text-[12px] font-medium px-3.5 h-9 rounded-lg transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Budget: {formatINR(budget)}</span>
            </button>

            {showFiltersPopover && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl border border-[#EAEAEA] shadow-xl p-4 z-30">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-bold uppercase tracking-wider">
                    Outfit Budget
                  </span>
                  <span className="text-[13px] font-bold tabular-nums">
                    {formatINR(budget)}
                  </span>
                </div>
                <input
                  type="range"
                  min={15000}
                  max={80000}
                  step={5000}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-[#111111] mb-3"
                />
                <div className="grid grid-cols-3 gap-1.5 mb-3">
                  {[20000, 35000, 60000].map((val) => (
                    <button
                      key={val}
                      onClick={() => setBudget(val)}
                      className={`py-1.5 rounded-lg text-[11px] font-semibold border ${
                        budget === val
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'border-[#E5E5E5] text-[#555555] hover:bg-[#F5F5F5]'
                      }`}
                    >
                      Under ₹{val / 1000}K
                    </button>
                  ))}
                </div>
                <button
                  onClick={onGenerate}
                  className="w-full bg-[#111111] text-white text-[12px] font-semibold py-2 rounded-lg hover:bg-[#2A2A2A]"
                >
                  Apply & Build Looks
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* EDITORIAL "SHOP BY LOOK" GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {visibleEditorialLooks.map((look) => {
          const g = look.gender;
          const lookPrice =
            findProduct(catalog, g, 'tops', look.pieces.top).price +
            findProduct(catalog, g, 'bottoms', look.pieces.bottom).price +
            findProduct(catalog, g, 'shoes', look.pieces.shoe).price +
            findProduct(catalog, g, 'accessories', look.pieces.accessory).price;

          return (
            <div
              key={look.id}
              onClick={() => onOpenEditorialLook(look)}
              className="group relative aspect-[2/3] rounded-xl overflow-hidden bg-[#EDEDED] cursor-pointer"
            >
              <img
                src={look.cover}
                alt={look.title}
                onError={(e) => (e.currentTarget.src = fallbackImg(look.title))}
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              />

              {/* Subtle Top-Right Action Pill on Hover */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-[#111111] text-[11px] font-semibold px-3 py-1.5 rounded-lg shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  Remix Fit
                </span>
              </div>

              {/* Minimal Bottom Gradient Label */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pt-16 pb-4 px-4 text-white">
                <p className="text-[13px] font-bold tracking-wider uppercase">
                  {look.title}
                </p>
                <div className="flex items-center justify-between mt-0.5 text-[11px] text-white/80">
                  <span>{look.subtitle}</span>
                  <span className="font-semibold text-white tabular-nums">
                    {formatINR(lookPrice)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
