import { useEffect, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'brief', label: '01 Brief' },
  { id: 'teardown', label: '02 Teardown' },
  { id: 'opportunity', label: '03 Opportunity Map' },
  { id: 'concept', label: '04 Hero Concept' },
  { id: 'showcase', label: '05 Product UI' },
  { id: 'closing', label: '06 Architecture' },
];

export function DeckNav() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#EAEAEA]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#brief"
          className="flex items-center gap-3 shrink-0 group"
        >
          <div className="leading-[0.9] tracking-tighter font-black text-[16px] uppercase text-[#111111]">
            CULTURE
            <span className="block text-[16px]">CIRCLE</span>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#F3F3F5] text-[#111111] flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            FIT LAB · CASE STUDY
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-[11px] font-semibold tracking-wider uppercase text-[#666666]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="hover:text-[#111111] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-[#111111] text-white text-[12px] font-semibold px-4 h-9 rounded-lg hover:bg-[#222222] transition-colors shrink-0"
        >
          <span>Open Live Prototype</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-[#F2F2F2]">
        <div
          className="h-full bg-[#111111] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
