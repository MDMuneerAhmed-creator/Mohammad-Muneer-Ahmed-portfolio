import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChronologyYear } from '../types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ChronologyRoomProps {
  range: string;
  entries: ChronologyYear[];
}

export function ChronologyRoom({ range, entries }: ChronologyRoomProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    const applyYearParallax = (intensity: number) => {
      const yearElements = gsap.utils.toArray<HTMLElement>(
        '.chronology-year-el',
        section
      );

      yearElements.forEach((yearElement) => {
        const rowElement = yearElement.closest<HTMLElement>('.chronology-row');
        if (!rowElement) return;

        // Calculate displacement per row so short rows move noticeably (~±30px on desktop)
        // without overlapping horizontal divider lines, and tall rows glide even further
        const getDisplacement = () => {
          const rowHeight = rowElement.offsetHeight || 140;
          const yearHeight = yearElement.offsetHeight || 56;
          const available = Math.max(0, rowHeight - yearHeight);
          const base = Math.min(48, Math.max(30, available * 0.45));
          return Math.round(base * intensity);
        };

        gsap.fromTo(
          yearElement,
          { y: () => getDisplacement() },
          {
            y: () => -getDisplacement(),
            ease: 'none',
            scrollTrigger: {
              trigger: rowElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    };

    mm.add(
      {
        isDesktop:
          '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isTablet:
          '(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        isReduced: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const conditions = context.conditions as {
          isDesktop?: boolean;
          isTablet?: boolean;
          isMobile?: boolean;
          isReduced?: boolean;
        };

        if (conditions.isReduced) {
          gsap.set(gsap.utils.toArray<HTMLElement>('.chronology-year-el', section), {
            clearProps: 'transform',
          });
          return;
        }

        if (conditions.isDesktop) {
          applyYearParallax(1);
        } else if (conditions.isTablet) {
          applyYearParallax(0.7);
        } else if (conditions.isMobile) {
          applyYearParallax(0.4);
        }
      }
    );

    let rafId = 0;
    const resizeObserver = new ResizeObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
    resizeObserver.observe(section);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      mm.revert();
    };
  }, [entries]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      data-room-section="journey"
      aria-label="Chronology"
      className="bg-[#0d0f12] text-[#e6e9ec] border-b border-[#e6e9ec]/14 overflow-x-clip"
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
                className="chronology-row py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-4">
                  <span className="chronology-year-el inline-block will-change-transform text-[clamp(2.6rem,4.6vw,4.1rem)] font-normal tracking-[-0.035em] leading-none text-[#7f868e] tabular-nums">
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
