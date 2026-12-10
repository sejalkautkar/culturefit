import { ArrowLeft, Bookmark, Check } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { GeneratedLook, Product, Slot } from '../types';

interface FinalFitViewProps {
  activeLook: GeneratedLook;
  checkedSlots: Record<Slot, boolean>;
  selectedSizes: Record<string, string>;
  onToggleSlot: (slot: Slot) => void;
  onBack: () => void;
  onAddSelectedToBag: (items: { product: Product; size: string }[]) => void;
  isSaved: boolean;
  onSaveLook: (look: GeneratedLook) => void;
}

export function FinalFitView({
  activeLook,
  checkedSlots,
  selectedSizes,
  onToggleSlot,
  onBack,
  onAddSelectedToBag,
  isSaved,
  onSaveLook,
}: FinalFitViewProps) {
  const slots: Slot[] = ['top', 'bottom', 'shoe', 'accessory'];
  const selectedCount = slots.filter((s) => checkedSlots[s]).length;
  const total = slots.reduce(
    (sum, s) => (checkedSlots[s] ? sum + activeLook.pieces[s].price : sum),
    0
  );

  return (
    <main className="max-w-[1040px] mx-auto px-4 md:px-8 pt-8 pb-20">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#767676] hover:text-[#111111] mb-3"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Remix Studio
      </button>

      <h1 className="text-[26px] font-bold tracking-tight text-[#111111] mb-6">
        Your Final Fit — {activeLook.title}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Checklist */}
        <div className="lg:col-span-7 space-y-3">
          {slots.map((slot) => {
            const item = activeLook.pieces[slot];
            const isChecked = checkedSlots[slot];
            return (
              <div
                key={slot}
                onClick={() => onToggleSlot(slot)}
                className={`bg-white rounded-xl border p-4 flex items-center gap-4 cursor-pointer transition-colors ${
                  isChecked ? 'border-[#111111]' : 'border-[#EFEFEF] opacity-60'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    isChecked
                      ? 'bg-[#111111] border-[#111111] text-white'
                      : 'border-[#CCCCCC]'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5" />}
                </div>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover bg-[#F7F7F7]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-[#111111] truncate">
                    {item.brand}
                  </p>
                  <p className="text-[12px] text-[#666666] truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#888888] mt-0.5">
                    Size: {selectedSizes[slot] || item.sizes[0]}
                  </p>
                </div>
                <p className="text-[14px] font-bold text-[#111111] tabular-nums">
                  {formatINR(item.price)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Summary Box */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-[#EAEAEA] p-6">
          <h2 className="text-[15px] font-bold text-[#111111] mb-4">
            Outfit Summary
          </h2>

          <div className="space-y-2.5 text-[13px] pb-4 border-b border-[#F2F2F2]">
            <div className="flex justify-between text-[#666666]">
              <span>Selected Pieces</span>
              <span className="font-semibold text-[#111111]">
                {selectedCount} of 4
              </span>
            </div>
            <div className="flex justify-between text-[#666666]">
              <span>Authentication &amp; QC</span>
              <span className="font-semibold text-[#15803D]">Included</span>
            </div>
          </div>

          <div className="flex justify-between items-baseline py-4">
            <span className="text-[14px] font-bold text-[#111111]">Total</span>
            <span className="text-[22px] font-bold text-[#111111] tabular-nums">
              {formatINR(total)}
            </span>
          </div>

          <button
            onClick={() => {
              const toAdd = slots
                .filter((slot) => checkedSlots[slot])
                .map((slot) => ({
                  product: activeLook.pieces[slot],
                  size:
                    selectedSizes[slot] || activeLook.pieces[slot].sizes[0],
                }));
              if (toAdd.length) onAddSelectedToBag(toAdd);
            }}
            className="w-full h-12 rounded-lg bg-[#111111] text-white text-[13px] font-bold hover:bg-[#2A2A2A] transition-colors mb-2.5"
          >
            Add Selected Pieces to Bag
          </button>

          <button
            onClick={() => onSaveLook(activeLook)}
            className={`w-full h-11 rounded-lg border text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              isSaved
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'border-[#E5E5E5] text-[#111111] hover:bg-[#F7F7F7]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved Look' : 'Save Look for Later'}
          </button>
        </div>
      </div>
    </main>
  );
}
