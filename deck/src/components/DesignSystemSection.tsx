export function DesignSystemSection() {
  const colors = [
    { name: 'Primary Ink', hex: '#111111', bg: 'bg-[#111111]', text: 'text-white', role: 'CTAs, Active States, Typography' },
    { name: 'Canvas', hex: '#FAFAFA', bg: 'bg-[#FAFAFA] border border-[#E5E5E5]', text: 'text-[#111111]', role: 'Page Background' },
    { name: 'Card Surface', hex: '#FFFFFF', bg: 'bg-white border border-[#E5E5E5]', text: 'text-[#111111]', role: 'Product & Look Cards' },
    { name: 'Verified Auth', hex: '#DCFCE7', bg: 'bg-[#DCFCE7]', text: 'text-[#15803D]', role: 'Authenticity Certificate Pill' },
    { name: 'Concierge Tint', hex: '#F4F3FF', bg: 'bg-[#F4F3FF]', text: 'text-[#4F46E5]', role: 'Culture Concierge & Cashback' },
    { name: 'Xpress Accent', hex: '#FFFBEB', bg: 'bg-[#FFFBEB] border border-[#FEF08A]', text: 'text-[#111111]', role: '48h Xpress Dispatch Tag' },
  ];

  return (
    <section
      id="design-system"
      className="bg-white rounded-2xl border border-[#EAEAEA] p-6 md:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)]"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#EFEFEF] mb-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#767676]">
            04 · VISUAL LANGUAGE &amp; TOKENS
          </p>
          <h2 className="text-[28px] md:text-[34px] font-black tracking-tight text-[#111111] mt-1">
            Built Natively in Culture Circle’s Design System
          </h2>
        </div>
        <span className="text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-[#F3F3F5] text-[#111111]">
          Consistent Color · Typography · Corner Radii
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Color Palette */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#767676] mb-3.5">
            Color System
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {colors.map((c) => (
              <div
                key={c.name}
                className="rounded-xl border border-[#EAEAEA] overflow-hidden bg-white"
              >
                <div className={`h-16 ${c.bg} flex items-end p-2.5`}>
                  <span className={`text-[11px] font-bold tabular-nums ${c.text}`}>
                    {c.hex}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-[12px] font-bold text-[#111111]">{c.name}</p>
                  <p className="text-[10px] text-[#767676] mt-0.5 leading-snug">
                    {c.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography & Corner Radius */}
        <div className="lg:col-span-5 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#767676]">
            Typography &amp; Geometry
          </p>

          <div className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4 space-y-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#888888]">
                Brand Display · Black Tight
              </span>
              <p className="text-[22px] font-black tracking-tighter uppercase leading-none text-[#111111] mt-1">
                CULTURE CIRCLE · FIT LAB
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#EAEAEA]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#888888]">
                Pricing · Tabular Numerals
              </span>
              <p className="text-[20px] font-bold tabular-nums text-[#111111] mt-0.5">
                ₹12,499{' '}
                <span className="text-[12px] font-normal text-[#999999] line-through">
                  ₹15,999
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
              <div className="h-9 rounded-lg bg-[#111111] text-white text-[11px] font-semibold flex items-center justify-center mb-2">
                Button · 8px
              </div>
              <p className="text-[11px] font-bold text-[#111111]">rounded-lg</p>
              <p className="text-[10px] text-[#767676]">CTAs, Inputs, Size Chips</p>
            </div>
            <div className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
              <div className="h-9 rounded-xl border-2 border-[#111111] bg-white text-[#111111] text-[11px] font-semibold flex items-center justify-center mb-2">
                Card · 12px
              </div>
              <p className="text-[11px] font-bold text-[#111111]">rounded-xl</p>
              <p className="text-[10px] text-[#767676]">Looks, PDP &amp; Studio Cards</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
