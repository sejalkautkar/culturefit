import { X } from 'lucide-react';
import type { PinterestPreset } from '../types';

interface InspoModalProps {
  presets: PinterestPreset[];
  onClose: () => void;
  onSelectPreset: (preset: PinterestPreset) => void;
}

export function InspoModal({
  presets,
  onClose,
  onSelectPreset,
}: InspoModalProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[16px] font-bold text-[#111111]">
            Upload Visual Inspiration
          </h3>
          <button
            onClick={onClose}
            className="text-[#767676] hover:text-[#111111]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-[12px] text-[#767676] mb-4">
          Pick a sample Pinterest aesthetic (demo) to extract silhouette and
          palette cues:
        </p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {presets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className="text-left rounded-xl border border-[#EAEAEA] hover:border-[#111111] overflow-hidden transition-colors"
            >
              <img
                src={preset.image}
                alt={preset.label}
                className="w-full h-32 object-cover"
              />
              <div className="p-2.5">
                <p className="text-[12px] font-bold text-[#111111]">
                  {preset.label}
                </p>
                <p className="text-[10px] text-[#767676] mt-0.5">
                  {preset.tags.join(' · ')}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
