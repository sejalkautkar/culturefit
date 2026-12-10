import { Ban, ExternalLink, Sparkles } from 'lucide-react';
import { INSTANT_REJECTS_AVOIDED, RUBRIC_ITEMS } from '../data/deckData';
import { IphoneMockup, MacBookMockup } from './DeviceMockups';

export function HeroSection() {
  return (
    <div className="space-y-8">
      {/* SLIDE 01: COVER BOARD */}
      <section
        id="brief"
        className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.03)]"
      >
        <div className="px-6 md:px-10 py-4 border-b border-[#EFEFEF] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="leading-[0.9] tracking-tighter font-black text-[16px] uppercase text-[#111111]">
              CULTURE
              <span className="block text-[16px]">CIRCLE</span>
            </div>
            <span className="h-5 w-[1px] bg-[#E5E5E5]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#555555] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
              FIT LAB · CASE STUDY
            </span>
          </div>

          <a
            href="https://www.culture-circle.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#555555] hover:text-[#111111]"
          >
            <span>culture-circle.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="px-6 md:px-10 pt-10 pb-6 text-center max-w-3xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#767676] mb-3">
            CRACK THE GAME CODE
          </p>
          <h1 className="text-[38px] md:text-[56px] font-black tracking-tight leading-[1.02] text-[#111111]">
            CULTUREFIT (FIT LAB)
          </h1>
          <p className="text-[16px] md:text-[20px] font-medium text-[#555555] mt-3">
            Shop complete outfits, not just single items.
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            {[
              { k: 'ROLE', v: 'Product & UI' },
              { k: 'GOAL', v: 'Outfit Discovery' },
              { k: 'METRIC', v: 'Bigger Baskets' },
              { k: 'STACK', v: 'React · FastAPI · Gemini' },
            ].map((meta) => (
              <div
                key={meta.k}
                className="rounded-lg bg-[#FAFAFA] border border-[#EFEFEF] px-3.5 py-2.5"
              >
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#888888]">
                  {meta.k}
                </p>
                <p className="text-[12px] font-bold text-[#111111] mt-0.5">
                  {meta.v}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* MacBook + iPhone Mockup Stage */}
        <div className="bg-[#F3F3F5] border-t border-[#EAEAEA] px-6 md:px-14 pt-10 pb-12">
          <div className="relative max-w-5xl mx-auto flex items-end justify-center">
            <MacBookMockup
              src="/screenshots/01-shop-by-look.png"
              alt="CultureFit Shop By Look Desktop"
              className="w-full max-w-[820px]"
            />
            <IphoneMockup
              src="/screenshots/05-mobile-entry.png"
              alt="CultureFit Shop By Look Mobile"
              className="hidden md:block w-[195px] -ml-24 -mb-2 z-10 shrink-0"
            />
          </div>
        </div>
      </section>

      {/* SLIDE 02: PROBLEM & RUBRIC */}
      <section className="bg-white rounded-2xl border border-[#EAEAEA] p-6 md:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#767676]">
              01 · PROBLEM &amp; SOLUTION
            </p>
            <h2 className="text-[28px] md:text-[32px] font-black tracking-tight text-[#111111]">
              People dress in outfits, not single SKUs.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl bg-[#FAFAFA] border border-[#EFEFEF] p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#D32F2F]">
                  The Problem
                </p>
                <p className="text-[13px] text-[#333333] mt-1.5 leading-snug">
                  Building a 4-piece fit takes 10+ tabs and lots of guesswork.
                </p>
              </div>
              <div className="rounded-xl bg-[#111111] text-white p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">
                  Our Fix
                </p>
                <p className="text-[13px] text-white/90 mt-1.5 leading-snug">
                  Pick a look or type a vibe. Lock what you like. Remix the rest.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            {RUBRIC_ITEMS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4"
              >
                <p className="text-[24px] font-black tracking-tight text-[#111111] tabular-nums">
                  {item.weight}
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                  {item.label}
                </p>
                <p className="text-[11px] text-[#666666] mt-0.5">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Instant Rejects */}
        <div className="mt-7 pt-6 border-t border-[#EFEFEF]">
          <div className="flex items-center gap-2 mb-3">
            <Ban className="w-4 h-4 text-[#D32F2F]" />
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#111111]">
              What We Avoided (Instant Rejects)
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {INSTANT_REJECTS_AVOIDED.map((item) => (
              <div
                key={item.name}
                className="rounded-lg bg-[#FAFAFA] border border-[#EFEFEF] p-3"
              >
                <p className="text-[12px] font-bold text-[#111111] line-through decoration-[#D32F2F]/60">
                  {item.name}
                </p>
                <p className="text-[11px] text-[#666666] mt-0.5">
                  {item.whyAvoided}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
