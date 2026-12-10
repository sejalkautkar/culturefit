import { useState } from 'react';
import {
  BadgeCheck,
  Headphones,
  Heart,
  Share2,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { fallbackImg, formatINR } from '../data/catalog';
import type { Product, Slot } from '../types';

interface PdpViewProps {
  item: Product;
  slot: Slot;
  activeLookTitle?: string;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  onBackToStudio: () => void;
  onAddSingleToCart: (product: Product, size: string) => void;
}

export function PdpView({
  item,
  slot,
  selectedSize,
  onSelectSize,
  onBackToStudio,
  onAddSingleToCart,
}: PdpViewProps) {
  const [activeThumb, setActiveThumb] = useState<number>(0);
  const [fulfilment, setFulfilment] = useState<'standard' | 'priority'>(
    'standard'
  );
  const [liked, setLiked] = useState<boolean>(false);

  const priorityFee = Math.round(item.price * 0.08);
  const discountPct =
    item.mrp > item.price
      ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
      : 0;
  const cashback = Math.round(item.price * 0.1);
  const slotLabel = slot.charAt(0).toUpperCase() + slot.slice(1);

  return (
    <main className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-20">
      {/* Culture Circle 3-Column PDP Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Thumbnail Rail */}
        <div className="lg:col-span-1 flex lg:flex-col gap-2.5 order-2 lg:order-1 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveThumb(0)}
            className={`w-16 h-16 rounded-lg bg-white overflow-hidden shrink-0 border transition-colors ${
              activeThumb === 0
                ? 'border-2 border-[#111111]'
                : 'border-[#EAEAEA] hover:border-[#BBBBBB]'
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              onError={(e) => (e.currentTarget.src = fallbackImg(item.brand))}
              className="w-full h-full object-cover"
            />
          </button>

          {/* Authenticity Certificate Tile */}
          <button
            onClick={() => setActiveThumb(1)}
            className={`w-16 h-16 rounded-lg bg-[#F8FAFC] shrink-0 border flex flex-col items-center justify-center p-1 text-center transition-colors ${
              activeThumb === 1
                ? 'border-2 border-[#111111]'
                : 'border-[#EAEAEA] hover:border-[#BBBBBB]'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-[#DCFCE7] flex items-center justify-center mb-1">
              <BadgeCheck className="w-3.5 h-3.5 text-[#15803D]" />
            </span>
            <span className="text-[8px] leading-tight font-medium text-[#555555]">
              Certificate of authenticity
            </span>
          </button>

          {[2, 3].map((idx) => (
            <button
              key={idx}
              onClick={() => setActiveThumb(idx)}
              className={`w-16 h-16 rounded-lg bg-white overflow-hidden shrink-0 border transition-colors ${
                activeThumb === idx
                  ? 'border-2 border-[#111111]'
                  : 'border-[#EAEAEA] hover:border-[#BBBBBB]'
              }`}
            >
              <img
                src={item.image}
                alt={`${item.name} view ${idx}`}
                onError={(e) => (e.currentTarget.src = fallbackImg(item.brand))}
                className="w-full h-full object-cover opacity-90"
              />
            </button>
          ))}
        </div>

        {/* Center Main Product Image Card */}
        <div className="lg:col-span-6 order-1 lg:order-2 bg-white rounded-xl border border-[#EAEAEA] relative aspect-square overflow-hidden flex items-center justify-center">
          {/* Top-Left Authenticity Pill */}
          <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 bg-[#DCFCE7] text-[#15803D] text-[11px] font-medium px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>View Authenticity Certificate &gt;</span>
          </div>

          {/* Top-Right Action Stack */}
          <div className="absolute top-4 right-4 z-10 flex items-start gap-3 text-[#333333]">
            <button
              title="Share"
              className="p-1.5 rounded-lg hover:bg-[#F5F5F5] transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={() => setLiked((v) => !v)}
                className="flex flex-col items-center p-1 rounded-lg hover:bg-[#F5F5F5]"
              >
                <Heart
                  className={`w-4 h-4 ${
                    liked ? 'fill-[#D32F2F] text-[#D32F2F]' : ''
                  }`}
                />
                <span className="text-[10px] font-medium text-[#555555] mt-0.5">
                  39.0k
                </span>
              </button>
              <button
                onClick={onBackToStudio}
                className="flex flex-col items-center p-1 rounded-lg hover:bg-[#F5F5F5]"
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-[10px] font-medium text-[#555555] mt-0.5">
                  Try On
                </span>
              </button>
            </div>
          </div>

          {activeThumb === 1 ? (
            <div className="p-8 text-center max-w-sm">
              <div className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mx-auto mb-3">
                <BadgeCheck className="w-6 h-6" />
              </div>
              <h3 className="text-[16px] font-bold text-[#111111]">
                Culture Circle Authenticity Guarantee
              </h3>
              <p className="text-[12px] text-[#666666] mt-2 leading-relaxed">
                Every {item.brand} piece passes multi-point physical
                verification, stitching &amp; tag inspection, and UV checks
                before dispatch.
              </p>
            </div>
          ) : (
            <img
              src={item.image}
              alt={item.name}
              onError={(e) => (e.currentTarget.src = fallbackImg(item.brand))}
              className="w-full h-full object-cover"
            />
          )}

          {/* Subtle Bottom-Left Watermark */}
          <div className="absolute bottom-4 left-4 text-[9px] font-black tracking-wider uppercase text-[#CCCCCC] leading-tight pointer-events-none">
            AS SEEN ON
            <span className="block text-[11px]">SHARK TANK</span>
          </div>
        </div>

        {/* Right Info & Purchase Cards */}
        <div className="lg:col-span-5 order-3 space-y-3.5">
          {/* Top Card: Title + Culture Concierge */}
          <div className="bg-white rounded-xl border border-[#EAEAEA] p-5">
            <p className="text-[12px] text-[#767676]">
              {slotLabel} &nbsp;·&nbsp; {item.brand}
            </p>
            <h1 className="text-[20px] font-bold text-[#111111] mt-1 leading-snug">
              {item.name}
            </h1>

            {/* Culture Concierge Lavender Box */}
            <div className="mt-4 bg-[#F4F3FF] rounded-lg p-3.5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#111111] text-white flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4" />
              </div>
              <div className="text-[11px] leading-relaxed">
                <p className="font-bold text-[#111111]">
                  Includes Culture Concierge
                </p>
                <p className="text-[#555555]">
                  A dedicated associate will be assigned for priority handling
                  and personalized support for you.{' '}
                  <span className="font-semibold text-[#111111] underline cursor-pointer">
                    Know More
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Card: Sizes, Fulfilment, Price & CTAs */}
          <div className="bg-white rounded-xl border border-[#EAEAEA] p-5">
            <p className="text-[12px] font-medium text-[#555555] mb-2.5">
              Select Your Size
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {item.sizes.map((sz) => {
                const isSelected = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    onClick={() => onSelectSize(sz)}
                    className={`min-w-[60px] px-3 py-2 rounded-lg text-center border transition-colors ${
                      isSelected
                        ? 'border-2 border-[#111111] bg-[#FAFAFA]'
                        : 'border-[#E5E5E5] bg-white hover:border-[#BBBBBB]'
                    }`}
                  >
                    <span className="block text-[12px] font-bold text-[#111111]">
                      {sz}
                    </span>
                    <span className="block text-[10px] text-[#767676] tabular-nums">
                      {formatINR(item.price)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Standard vs Priority Fulfilment */}
            <div className="space-y-2 mb-4">
              <button
                type="button"
                onClick={() => setFulfilment('standard')}
                className={`w-full rounded-lg p-3 flex items-center justify-between text-left border transition-colors ${
                  fulfilment === 'standard'
                    ? 'border-2 border-[#111111] bg-white'
                    : 'border-[#E5E5E5] bg-white hover:border-[#CCCCCC]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      fulfilment === 'standard'
                        ? 'border-[#111111]'
                        : 'border-[#CCCCCC]'
                    }`}
                  >
                    {fulfilment === 'standard' && (
                      <span className="w-2 h-2 rounded-full bg-[#111111]" />
                    )}
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#767676] flex items-center gap-1">
                      <Truck className="w-3 h-3" /> STANDARD
                    </p>
                    <p className="text-[12px] font-semibold text-[#111111]">
                      Sourced within 5–7 days
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[13px] font-bold text-[#111111] tabular-nums">
                    {formatINR(item.price)}
                  </p>
                  <p className="text-[10px] text-[#767676]">Lowest price</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFulfilment('priority')}
                className={`w-full rounded-lg p-3 flex items-center justify-between text-left border transition-colors ${
                  fulfilment === 'priority'
                    ? 'border-2 border-[#111111] bg-white'
                    : 'border-[#E5E5E5] bg-white hover:border-[#CCCCCC]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      fulfilment === 'priority'
                        ? 'border-[#111111]'
                        : 'border-[#CCCCCC]'
                    }`}
                  >
                    {fulfilment === 'priority' && (
                      <span className="w-2 h-2 rounded-full bg-[#111111]" />
                    )}
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#767676]">
                      PRIORITY FULFILMENT
                    </p>
                    <p className="text-[12px] font-semibold text-[#111111]">
                      Express 48h Dispatch
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[13px] font-bold text-[#111111] tabular-nums">
                    + {formatINR(priorityFee)}
                  </p>
                  <p className="text-[10px] text-[#767676]">
                    Recommended price
                  </p>
                </div>
              </button>
            </div>

            {/* Price & Cashback */}
            <div className="pt-2 pb-4 border-b border-[#F2F2F2]">
              <p className="text-[11px] font-semibold text-[#4F46E5]">
                Verified FIT LAB Price
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-[22px] font-bold text-[#111111] tabular-nums">
                  {formatINR(
                    fulfilment === 'priority'
                      ? item.price + priorityFee
                      : item.price
                  )}
                </span>
                <span className="text-[13px] text-[#999999] line-through tabular-nums">
                  {formatINR(item.mrp)}
                </span>
                {discountPct > 0 && (
                  <span className="text-[11px] font-bold bg-[#EEF2FF] text-[#4F46E5] px-1.5 py-0.5 rounded">
                    ↓ {discountPct}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#333333] mt-1.5">
                Get Instant Cashback worth{' '}
                <strong className="text-[#4F46E5]">
                  {formatINR(cashback)}
                </strong>{' '}
                as a gift card
              </p>
            </div>

            {/* Action Button (rounded-lg) */}
            <div className="mt-4">
              <button
                onClick={() => onAddSingleToCart(item, selectedSize)}
                className="w-full h-12 rounded-lg bg-[#111111] text-white text-[13px] font-bold hover:bg-[#222222] transition-colors"
              >
                Add Single Item
              </button>
            </div>

            {/* EMI Bar */}
            <div className="mt-4 pt-3 border-t border-[#F2F2F2] flex items-center justify-between text-[11px]">
              <div>
                <p className="font-semibold text-[#111111]">
                  EMI from {formatINR(item.emi)}
                  <span className="font-normal text-[#767676]">/month</span>
                </p>
                <p className="text-[#767676] text-[10px]">
                  0% on UPI via snapmint · 11 bank offers
                </p>
              </div>
              <span className="text-[#767676] font-bold">&gt;</span>
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white rounded-xl border border-[#EAEAEA] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1.5">
              Product Details
            </p>
            <p className="text-[12px] leading-relaxed text-[#555555]">
              {item.desc}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
