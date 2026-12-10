interface MockupProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
}

export function MacBookMockup({
  src,
  alt,
  className = '',
  onClick,
}: MockupProps) {
  return (
    <div
      onClick={onClick}
      className={`select-none ${onClick ? 'cursor-zoom-in' : ''} ${className}`}
    >
      {/* Screen Lid */}
      <div className="relative mx-auto rounded-t-[18px] bg-[#161616] p-[10px] pb-[12px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.28)] border border-[#2C2C2E]">
        {/* Camera Dot */}
        <div className="absolute top-[4px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#2A2A2D]" />
        {/* Display */}
        <div className="rounded-[8px] overflow-hidden bg-white border border-black/10">
          <img src={src} alt={alt} className="w-full h-auto block" />
        </div>
      </div>

      {/* Aluminum Base Lip */}
      <div className="relative mx-auto w-[104%] -ml-[2%] h-[12px] rounded-b-[10px] bg-gradient-to-b from-[#E4E4E7] via-[#D4D4D8] to-[#A1A1AA] shadow-[0_10px_25px_-8px_rgba(0,0,0,0.25)]">
        <div className="mx-auto w-20 h-[4px] rounded-b-md bg-[#A1A1AA]/70" />
      </div>
    </div>
  );
}

export function IphoneMockup({
  src,
  alt,
  className = '',
  onClick,
}: MockupProps) {
  return (
    <div
      onClick={onClick}
      className={`select-none ${onClick ? 'cursor-zoom-in' : ''} ${className}`}
    >
      <div className="relative rounded-[34px] bg-[#161616] p-[9px] shadow-[0_28px_55px_-12px_rgba(0,0,0,0.35)] border border-[#2E2E32]">
        {/* Dynamic Island */}
        <div className="absolute top-[16px] left-1/2 -translate-x-1/2 z-10 w-[64px] h-[16px] rounded-full bg-[#111111]" />
        {/* Screen */}
        <div className="rounded-[26px] overflow-hidden bg-white">
          <img src={src} alt={alt} className="w-full h-auto block" />
        </div>
      </div>
    </div>
  );
}
