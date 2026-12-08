import { ChronologyYear } from '../types/portfolio';

interface ChronologyRoomProps {
  range: string;
  entries: ChronologyYear[];
}

export function ChronologyRoom({ range, entries }: ChronologyRoomProps) {
  return (
    <section
      id="journey"
      data-room-section="journey"
      aria-label="Chronology"
      className="bg-[#0d0f12] text-[#e6e9ec] border-b border-[#e6e9ec]/14"
    >
      <div className="w-full flex flex-col lg:flex-row">
        {/* Left Sticky Rail */}
        <div className="w-full lg:w-[34%] lg:min-w-[340px] lg:max-w-[470px] px-5 md:px-10 py-12 lg:py-[var(--room-pad)] lg:border-r border-[#e6e9ec]/14">
          <div data-room-sign className="lg:sticky lg:top-[84px]">
            <h2 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#e6e9ec]">
              Chronology
            </h2>
            <p className="mt-1.5 font-mono-tech text-[11.5px] text-[#7f868e]">
              {range}
            </p>
          </div>
        </div>

        {/* Right Column: Year Timeline */}
        <div className="flex-1 px-5 md:px-10 lg:px-14 py-12 lg:py-[var(--room-pad)]">
          <ul className="divide-y divide-[#e6e9ec]/14 border-t border-b border-[#e6e9ec]/14">
            {entries.map((group, idx) => (
              <li
                key={group.year}
                data-reveal
                style={{ '--i': idx % 3 } as React.CSSProperties}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-4">
                  <span
                    data-depth="-0.03"
                    className="inline-block text-[clamp(2.2rem,3.6vw,3.1rem)] font-normal tracking-[-0.03em] leading-none text-[#7f868e] tabular-nums"
                  >
                    {group.year}
                  </span>
                </div>
                <ul className="md:col-span-8 space-y-5">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <p className="text-[17.5px] leading-[1.35] text-[#e6e9ec]">
                        {item.title}
                      </p>
                      {item.detail && (
                        <p className="mt-1.5 font-mono-tech text-[12px] text-[#7f868e]">
                          {item.detail}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
