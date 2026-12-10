import {
  Bookmark,
  ChevronDown,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { ViewMode } from '../types';

interface HeaderProps {
  view: ViewMode;
  setView: (v: ViewMode) => void;
  savedCount: number;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({
  view,
  setView,
  savedCount,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#EAEAEA]">
      {/* Primary Bar */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-[68px] flex items-center justify-between gap-4">
        {/* Logo & Delivery Location stacked like Culture Circle */}
        <div className="flex flex-col justify-center shrink-0">
          <button
            onClick={() => {
              if (window.location.search) {
                window.history.replaceState(null, '', '/');
              }
              setView('entry');
            }}
            className="text-left leading-[0.9] tracking-tighter font-black text-[18px] uppercase text-[#111111]"
          >
            CULTURE
            <span className="block text-[18px]">CIRCLE</span>
          </button>
          <div className="hidden sm:flex items-center gap-1 text-[10px] text-[#555555] mt-1">
            <MapPin className="w-3 h-3 text-[#111111]" />
            <span>Select Delivery Location</span>
            <ChevronDown className="w-3 h-3 text-[#767676]" />
          </div>
        </div>

        {/* Center Search Bar (rounded-lg matching Culture Circle) */}
        <div className="hidden md:flex flex-1 max-w-2xl items-center bg-[#F3F3F5] rounded-lg px-3.5 h-10 border border-transparent focus-within:border-[#D4D4D8] transition-colors">
          <Search className="w-4 h-4 text-[#767676] mr-2.5 shrink-0" />
          <input
            type="text"
            placeholder="Search For Red Jordans Under 10k"
            className="w-full bg-transparent text-[13px] text-[#111111] placeholder-[#767676] focus:outline-none"
          />
        </div>

        {/* Right Utility Controls (rounded-lg matching Culture Circle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button className="hidden sm:flex items-center gap-1.5 px-3 h-9 rounded-lg border border-[#E5E5E5] text-[12px] font-medium hover:bg-[#F7F7F7]">
            <span>🇮🇳</span>
            <span>IN</span>
            <ChevronDown className="w-3 h-3 text-[#767676]" />
          </button>

          <button
            onClick={() => setView('saved')}
            title="Saved Looks"
            className={`relative w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
              view === 'saved'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'border-[#E5E5E5] text-[#111111] hover:bg-[#F7F7F7]'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            {savedCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#111111] text-white text-[10px] font-bold flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenCart}
            title="Shopping Bag"
            className="relative w-9 h-9 rounded-lg border border-[#E5E5E5] flex items-center justify-center hover:bg-[#F7F7F7]"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#D32F2F] text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button className="hidden lg:flex items-center gap-2 bg-[#111111] text-white text-[11px] font-semibold px-3.5 h-9 rounded-lg hover:bg-[#222222] transition-colors">
            <span className="w-5 h-3.5 rounded-[3px] bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] inline-block" />
            <span>Get flat ₹2000 off</span>
          </button>
        </div>
      </div>

      {/* Secondary Category Navigation */}
      <div className="border-t border-[#F2F2F2] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-10 flex items-center justify-center gap-6 md:gap-8 overflow-x-auto no-scrollbar text-[11px] font-semibold tracking-wider text-[#555555] uppercase">
          <button
            onClick={() => setView('entry')}
            className="hover:text-[#111111] whitespace-nowrap"
          >
            ALL
          </button>
          <button className="flex items-center gap-1 whitespace-nowrap font-black text-[#111111]">
            <span className="w-4 h-4 rounded-full bg-[#22C55E] inline-flex items-center justify-center">
              <Zap className="w-2.5 h-2.5 fill-white text-white" />
            </span>
            NOW
          </button>
          <button className="hover:text-[#111111] whitespace-nowrap">
            BRANDS
          </button>
          <button className="hover:text-[#111111] whitespace-nowrap">
            SNEAKERS
          </button>
          <button className="hover:text-[#111111] whitespace-nowrap">
            APPAREL
          </button>
          <button className="hover:text-[#111111] whitespace-nowrap">
            WATCHES
          </button>
          <button className="hover:text-[#111111] whitespace-nowrap">
            ACCESSORIES
          </button>
          <button className="hover:text-[#111111] whitespace-nowrap">
            PERFUMES
          </button>
          <button
            onClick={() => {
              if (window.location.search) {
                window.history.replaceState(null, '', '/');
              }
              setView('entry');
            }}
            className="text-[#111111] border-b-2 border-[#111111] h-full flex items-center gap-1 whitespace-nowrap"
          >
            <Sparkles className="w-3 h-3" />
            FIT LAB
          </button>
          <button className="hover:text-[#111111] whitespace-nowrap">SALE</button>
          <button className="hover:text-[#111111] whitespace-nowrap">
            CULTURE MAG
          </button>
        </div>
      </div>

      {/* Culture Circle Black Announcement Strip */}
      <div className="bg-[#111111] text-white h-7 overflow-hidden flex items-center">
        <div className="max-w-[1440px] mx-auto px-4 w-full flex items-center justify-center gap-6 text-[10px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap overflow-x-auto no-scrollbar">
          <span>FIT LAB IS LIVE — BUILD &amp; REMIX VERIFIED LOOKS</span>
          <span className="text-white/40">•</span>
          <span>100% AUTHENTICATED LUXURY &amp; STREETWEAR</span>
          <span className="text-white/40 hidden sm:inline">•</span>
          <span className="hidden sm:inline">
            XPRESS 48H DISPATCH ON SELECT DROPS
          </span>
        </div>
      </div>
    </header>
  );
}
