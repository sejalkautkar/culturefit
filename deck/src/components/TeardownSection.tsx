import { ExternalLink } from 'lucide-react';
import { TEARDOWN_ITEMS } from '../data/deckData';

export function TeardownSection() {
  return (
    <section
      id="teardown"
      className="bg-white rounded-2xl border border-[#EAEAEA] p-6 md:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)]"
    >
      <div className="pb-5 border-b border-[#EFEFEF] mb-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#767676]">
          02 · TEARDOWN (6 PRODUCTS)
        </p>
        <h2 className="text-[28px] md:text-[32px] font-black tracking-tight text-[#111111] mt-1">
          What Works in Gaming, Luxury &amp; Marketplaces
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEARDOWN_ITEMS.map((item) => (
          <div
            key={item.id}
            className="bg-[#FAFAFA] rounded-xl border border-[#EAEAEA] p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#111111] text-white">
                  {item.category}
                </span>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#767676] hover:text-[#111111]"
                >
                  <span>{item.sourceLabel}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <h3 className="text-[16px] font-bold text-[#111111] mb-2.5">
                {item.product}
              </h3>

              <div className="space-y-1.5 text-[12px]">
                <p className="text-[#555555]">
                  <strong className="text-[#111111]">Mechanic: </strong>
                  {item.mechanic}
                </p>
                <p className="text-[#555555]">
                  <strong className="text-[#111111]">Return Loop: </strong>
                  {item.returnLoop}
                </p>
                <p className="text-[#555555]">
                  <strong className="text-[#111111]">Money: </strong>
                  {item.monetization}
                </p>
              </div>
            </div>

            <div className="mt-3.5 pt-3 border-t border-[#E5E5E5]">
              <p className="text-[12px] font-semibold text-[#111111]">
                → {item.takeawayForCC}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
