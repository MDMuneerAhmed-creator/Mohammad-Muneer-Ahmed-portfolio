import { useState } from 'react';
import { ArrowRight, ArrowUpRight, User } from 'lucide-react';
import { PortfolioProfile } from '../types/portfolio';
import { PortraitDepthCanvas } from './PortraitDepthCanvas';

interface EntranceHallProps {
  profile: PortfolioProfile;
  onNavigateWork: () => void;
}

const HERO_PORTRAIT_PATH =
  '/assets/aistudio/Half-Sketch_Mirror_Selfie_Portrait_536c2259.webp';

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
              className="text-[clamp(2.35rem,5.4vw,5.4rem)] font-medium tracking-[-0.04em] leading-[0.94] text-[#e6e9ec] text-balance"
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

        {/* Right Gallery Canvas: 4-Layer 3D Depth Portrait */}
        <div className="flex-1 relative px-5 md:px-10 lg:px-12 pt-5 pb-0 lg:pt-6 lg:pb-0 flex items-end justify-center lg:justify-end overflow-hidden min-h-[420px] sm:min-h-[540px] lg:min-h-[calc(100svh-104px)]">
          <figure className="relative w-full h-full flex items-end justify-center lg:justify-end">
            {!imgError ? (
              <PortraitDepthCanvas
                src={HERO_PORTRAIT_PATH}
                alt={`${profile.firstName} ${profile.middleName} ${profile.lastName}, editorial half-sketch mirror selfie portrait holding a smartphone.`}
                leftLabel={profile.portraitCalloutLeft}
                rightLabel={profile.portraitCalloutRight}
                yearTag="Portrait, 2026"
                onImageError={() => setImgError(true)}
              />
            ) : (
              <div className="relative z-10 w-full max-w-[540px] aspect-[1287/1222] border border-[#e6e9ec]/16 flex flex-col items-center justify-center gap-3 text-[#a4aab1]">
                <User size={40} strokeWidth={1.25} />
                <span className="font-mono-tech text-xs">
                  {profile.firstName} {profile.middleName} {profile.lastName}
                </span>
              </div>
            )}

            <figcaption className="sr-only">
              {profile.portraitCaption}
            </figcaption>
          </figure>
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
