interface StatementRoomProps {
  lead: string;
  paragraphs: string[];
}

export function StatementRoom({ lead, paragraphs }: StatementRoomProps) {
  return (
    <section
      id="about"
      data-room-section="about"
      aria-label="Statement"
      className="bg-[#f1efeb] text-[#141311] border-b border-[#141311]/16"
    >
      <div className="w-full flex flex-col lg:flex-row">
        {/* Left Sticky Rail */}
        <div className="w-full lg:w-[34%] lg:min-w-[340px] lg:max-w-[470px] px-5 md:px-10 py-12 lg:py-[var(--room-pad)] lg:border-r border-[#141311]/16">
          <div data-room-sign className="lg:sticky lg:top-[84px]">
            <h2 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#141311]">
              Statement
            </h2>
            <p className="mt-1.5 font-mono-tech text-[11.5px] text-[#69655e]">
              In his own words
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 px-5 md:px-10 lg:px-14 py-12 lg:py-[var(--room-pad)]">
          <p
            data-reveal
            className="text-[clamp(1.65rem,3vw,2.45rem)] font-normal tracking-[-0.025em] leading-[1.22] text-[#141311] max-w-[30ch] text-balance"
          >
            {lead}
          </p>

          <div className="mt-8 space-y-6 text-[16.5px] leading-[1.7] text-[#4a4743] max-w-[56ch]">
            {paragraphs.map((p, idx) => (
              <p
                key={p}
                data-reveal
                style={{ '--i': idx + 1 } as React.CSSProperties}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
