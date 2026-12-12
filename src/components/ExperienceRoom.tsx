import { ArrowUpRight } from 'lucide-react';
import {
  AlsoOnlineItem,
  ExperienceItem,
  ExperienceStat,
} from '../types/portfolio';

interface ExperienceRoomProps {
  subtitle: string;
  summary: string;
  githubUrl: string;
  stats: ExperienceStat[];
  items: ExperienceItem[];
  alsoOnline: AlsoOnlineItem[];
}

export function ExperienceRoom({
  subtitle,
  summary,
  githubUrl,
  stats,
  items,
  alsoOnline,
}: ExperienceRoomProps) {
  return (
    <section
      id="experience"
      data-room-section="experience"
      aria-label="Experience and achievements"
      className="bg-[#0d0f12] text-[#e6e9ec] border-b border-[#e6e9ec]/14"
    >
      <div className="w-full flex flex-col lg:flex-row">
        {/* Left Sticky Rail */}
        <div className="w-full lg:w-[34%] lg:min-w-[340px] lg:max-w-[470px] px-5 md:px-10 py-12 lg:py-[var(--room-pad)] lg:border-r border-[#e6e9ec]/14">
          <div data-room-sign className="lg:sticky lg:top-[84px]">
            <h2 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#e6e9ec]">
              Experience &amp; achievements
            </h2>
            <p className="mt-1.5 font-mono-tech text-[11.5px] text-[#7f868e]">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 px-5 md:px-10 lg:px-14 py-12 lg:py-[var(--room-pad)] space-y-12">
          <div className="space-y-5">
            <h3
              data-reveal
              className="text-[clamp(2.1rem,3.8vw,3.1rem)] font-normal tracking-[-0.03em] leading-[1.08] text-[#e6e9ec]"
            >
              Experience &amp; Achievements
            </h3>
            <p
              data-reveal
              style={{ '--i': 1 } as React.CSSProperties}
              className="text-[16px] leading-[1.65] text-[#a4aab1] max-w-[58ch]"
            >
              {summary}
            </p>
            <div data-reveal style={{ '--i': 2 } as React.CSSProperties}>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="museum-ext inline-flex items-center gap-1 text-[13.5px] text-[#e6e9ec] border-b border-[#e6e9ec]/45 pb-0.5 transition-colors hover:border-[#e4501b] hover:text-[#e4501b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
              >
                <span>GitHub profile</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* 3-Column KPI Strip */}
          <div className="border-t border-b border-[#e6e9ec]/14 py-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                data-reveal
                style={{ '--i': idx } as React.CSSProperties}
              >
                <div className="text-[clamp(2.4rem,4vw,3.4rem)] font-normal tracking-[-0.03em] leading-none text-[#e6e9ec] tabular-nums">
                  {stat.value}
                </div>
                <p className="mt-3 font-mono-tech text-[11.5px] leading-[1.5] text-[#7f868e] max-w-[26ch]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* 2-Column Achievement Clusters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {items.map((item, idx) => (
              <div
                key={item.id}
                data-reveal
                style={{ '--i': idx % 2 } as React.CSSProperties}
                className="pb-6 border-b border-[#e6e9ec]/14"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="text-[19px] font-normal tracking-tight text-[#e6e9ec] leading-snug">
                    {item.title}
                  </h4>
                  <span className="font-mono-tech text-[11px] text-[#7f868e] whitespace-nowrap shrink-0">
                    {item.meta}
                  </span>
                </div>
                {item.description && (
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#a4aab1]">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Also Online */}
          <div className="pt-4 space-y-10">
            <h4
              data-reveal
              className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#7f868e]"
            >
              Also online
            </h4>

            {(() => {
              const grouped = new Map<string, typeof alsoOnline>();
              alsoOnline.forEach((item) => {
                const col = item.collection || 'COLLECTION I — INTELLIGENT SYSTEMS';
                if (!grouped.has(col)) grouped.set(col, []);
                grouped.get(col)!.push(item);
              });
              return Array.from(grouped.entries()).map(([collectionName, items], groupIdx) => (
                <div key={collectionName} className="space-y-4">
                  <h5
                    data-reveal
                    style={{ '--i': groupIdx } as React.CSSProperties}
                    className="font-mono-tech text-[11.5px] uppercase tracking-[0.08em] text-[#e4501b]"
                  >
                    {collectionName}
                  </h5>
                  <ul className="divide-y divide-[#e6e9ec]/14 border-t border-b border-[#e6e9ec]/14">
                    {items.map((entry, idx) => (
                      <li
                        key={entry.title}
                        data-reveal
                        style={{ '--i': idx + groupIdx } as React.CSSProperties}
                        className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
                      >
                        <div className="md:col-span-5">
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="museum-ext inline-flex items-center gap-1.5 text-[18px] text-[#e6e9ec] border-b border-[#e6e9ec]/45 pb-0.5 hover:text-[#e4501b] hover:border-[#e4501b] transition-colors"
                          >
                            <span>{entry.title}</span>
                            <ArrowUpRight size={14} />
                          </a>
                        </div>
                        <p className="md:col-span-5 text-[14.5px] text-[#a4aab1]">
                          {entry.description}
                        </p>
                        <span className="md:col-span-2 md:text-right font-mono-tech text-[11.5px] text-[#7f868e]">
                          {entry.tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ));
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
