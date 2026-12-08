import { useState } from 'react';
import { ArrowRight, ArrowUpRight, User } from 'lucide-react';
import { PortfolioProfile } from '../types/portfolio';
import { PortraitDepthCanvas } from './PortraitDepthCanvas';
import { TiltSheet } from './TiltSheet';

interface EntranceHallProps {
  profile: PortfolioProfile;
  onNavigateWork: () => void;
}

const HERO_PORTRAIT_PATH =
  '/assets/aistudio/Thoughtful_Engineer_Portrait_Sketch_f3f92d58.png';

export function EntranceHall({ profile, onNavigateWork }: EntranceHallProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="hall"
      data-room-section="hall"
      aria-label="Entrance hall"
      className="relative min-h-[100svh] pt-[60px] bg-[#0d0f12] text-[#e6e9ec] flex flex-col justify-between overflow-x-clip"
    >
      <div className="w-full flex-1 flex flex-col lg:flex-row">
        {/* Left Rail: Typographic Identity & Primary Action */}
        <div className="w-full lg:w-[34%] lg:min-w-[340px] lg:max-w-[470px] px-5 md:px-10 py-10 lg:py-14 lg:border-r border-[#e6e9ec]/14 flex flex-col justify-between gap-10">
          <div className="pt-2 lg:pt-6">
            <h1
              data-reveal
              className="text-[clamp(3.1rem,5.4vw,5.4rem)] font-medium tracking-[-0.04em] leading-[0.94] text-[#e6e9ec] text-balance"
            >
              <span className="block">{profile.firstName}</span>
              {profile.middleName && (
                <span className="block">{profile.middleName}</span>
              )}
              <span className="block">{profile.lastName}</span>
            </h1>

            <p
              data-reveal
              style={{ '--i': 1 } as React.CSSProperties}
              className="mt-7 text-[18px] md:text-[20px] font-normal tracking-[-0.015em] leading-[1.3] text-[#e6e9ec]"
            >
              {profile.role}
            </p>
            <p
              data-reveal
              style={{ '--i': 2 } as React.CSSProperties}
              className="mt-2.5 font-mono-tech text-[11.5px] leading-[1.5] text-[#7f868e] tracking-tight"
            >
              {profile.metaLine}
            </p>
          </div>

          <div className="space-y-7">
            <p
              data-reveal
              style={{ '--i': 3 } as React.CSSProperties}
              className="text-[15.5px] leading-[1.6] text-[#a4aab1] max-w-[35ch]"
            >
              {profile.heroSummary}
            </p>

            <div
              data-reveal
              style={{ '--i': 4 } as React.CSSProperties}
              className="flex items-center gap-6"
            >
              <button
                type="button"
                onClick={onNavigateWork}
                className="museum-action group inline-flex items-center gap-3 px-5 py-3 bg-[#e6e9ec] text-[#0d0f12] text-[13.5px] font-medium tracking-tight hover:bg-[#e4501b] hover:text-[#ffffff] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4501b]"
              >
                <span>Projects</span>
                <ArrowRight size={15} className="action-arrow" />
              </button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="museum-ext inline-flex items-center gap-1 text-[13.5px] text-[#e6e9ec] border-b border-[#e6e9ec]/45 pb-0.5 transition-colors hover:border-[#e4501b] hover:text-[#e4501b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Gallery Canvas: Framed Portrait Plate & Callout */}
        <div className="flex-1 relative px-5 md:px-10 lg:px-14 py-8 lg:py-10 flex items-center justify-center overflow-hidden">
          <TiltSheet className="w-full max-w-[780px]">
            <figure className="relative w-full flex items-center justify-end pr-0 md:pr-8">
              {/* Callout Left: BUILDER pointing from dark canvas onto portrait */}
              <div
                aria-hidden="true"
                data-depth="-0.05"
                className="hidden sm:flex flex-col items-start mr-2 md:mr-4 -mt-20 z-20 pointer-events-none select-none"
              >
                <svg
                  width="22"
                  height="16"
                  viewBox="0 0 22 16"
                  fill="none"
                  className="text-[#7f868e] mb-1.5 ml-6"
                >
                  <rect
                    x="0.75"
                    y="0.75"
                    width="20.5"
                    height="14.5"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <line
                    x1="0.75"
                    y1="5"
                    x2="21.25"
                    y2="5"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <line
                    x1="4"
                    y1="9"
                    x2="13"
                    y2="9"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
                <span className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[#7f868e]">
                  {profile.portraitCalloutLeft}
                </span>
                <svg
                  width="148"
                  height="112"
                  viewBox="0 0 148 112"
                  fill="none"
                  className="mt-1 ml-10 text-[#e6e9ec]/30"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="138"
                    y2="104"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <circle cx="138" cy="104" r="2.2" fill="currentColor" />
                </svg>
              </div>

              {/* Offset paper plate + Three.js Depth Portrait Card */}
              <div className="relative w-full max-w-[460px] aspect-[3/4]">
                <div
                  aria-hidden="true"
                  data-depth="0.10"
                  className="hidden md:block absolute -right-7 -bottom-7 w-[58%] h-[68%] bg-[#e6e3dd] pointer-events-none"
                />
                {!imgError ? (
                  <PortraitDepthCanvas
                    src={HERO_PORTRAIT_PATH}
                    alt={`${profile.firstName} ${profile.middleName} ${profile.lastName}, editorial pencil-sketch portrait leaning on a railing.`}
                    onImageError={() => setImgError(true)}
                  />
                ) : (
                  <div className="relative z-10 w-full h-full bg-[#f1efeb] border border-[#141311]/16 flex flex-col items-center justify-center gap-3 text-[#4a4743]">
                    <User size={40} strokeWidth={1.25} />
                    <span className="font-mono-tech text-xs">
                      {profile.firstName} {profile.middleName} {profile.lastName}
                    </span>
                  </div>
                )}
              </div>

              <figcaption className="sr-only">
                {profile.portraitCaption}
              </figcaption>
            </figure>
          </TiltSheet>
        </div>
      </div>

      {/* Subtle architectural stack marquee divider */}
      <div
        aria-hidden="true"
        className="w-full border-t border-[#e6e9ec]/14 bg-[#0d0f12] overflow-hidden py-2.5"
      >
        <div className="hall-marquee-track flex items-center gap-6 whitespace-nowrap font-mono-tech text-[11px] tracking-[0.12em] text-[#7f868e]">
          {[...profile.techRibbon, ...profile.techRibbon].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-6">
              <span>{item}</span>
              <span className="w-1 h-1 bg-[#e4501b] inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
