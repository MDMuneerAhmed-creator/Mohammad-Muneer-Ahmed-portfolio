import { useState, useRef, useEffect } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  SlidersHorizontal,
  Eye,
  Download,
} from 'lucide-react';
import { PortfolioProfile } from '../types/portfolio';
import { ResumeViewerModal } from './ResumeViewerModal';

interface ContactRoomProps {
  profile: PortfolioProfile;
  onOpenEditor: () => void;
  onBackToTop?: () => void;
}

export function ContactRoom({
  profile,
  onOpenEditor,
  onBackToTop,
}: ContactRoomProps) {
  const [isResumeMenuOpen, setIsResumeMenuOpen] = useState(false);
  const [isViewerModalOpen, setIsViewerModalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const fullName = [profile.firstName, profile.middleName, profile.lastName]
    .filter(Boolean)
    .join(' ');

  // Close menu on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsResumeMenuOpen(false);
      }
    };
    if (isResumeMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isResumeMenuOpen]);

  return (
    <>
      <section
        id="contact"
        data-room-section="contact"
        aria-label="Contact"
        className="bg-[#0d0f12] text-[#e6e9ec] min-h-[100svh] flex flex-col justify-between px-5 md:px-10 py-16 md:py-24"
      >
        <div className="max-w-[780px] pt-10">
          <h2
            data-reveal
            className="text-[clamp(2.8rem,6.5vw,5.4rem)] font-normal tracking-[-0.035em] leading-[0.98] text-[#e6e9ec] text-balance"
          >
            {profile.contactHeadline}
          </h2>

          <p
            data-reveal
            style={{ '--i': 1 } as React.CSSProperties}
            className="mt-7 text-[16.5px] leading-[1.6] text-[#a4aab1] max-w-[44ch]"
          >
            {profile.contactSubcopy}
          </p>

          <div
            data-reveal
            style={{ '--i': 2 } as React.CSSProperties}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            {/* Primary Action: LinkedIn */}
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="museum-action museum-ext inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#e4501b] text-[#ffffff] text-[13.5px] font-medium tracking-tight hover:opacity-95 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4501b]"
            >
              <span>Message on LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>

            {/* Secondary Action: Resume Dropdown (View or Download) */}
            <div className="relative inline-block" ref={menuRef}>
              <button
                type="button"
                onClick={() => setIsResumeMenuOpen((prev) => !prev)}
                className="museum-action inline-flex items-center justify-center px-6 py-3.5 border border-[#e6e9ec]/30 text-[#e6e9ec] text-[13.5px] font-medium tracking-tight hover:border-[#e6e9ec] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4501b]"
                aria-expanded={isResumeMenuOpen}
                aria-haspopup="true"
                aria-label="Resume options: View or Download"
              >
                <span>Resume</span>
              </button>

              {/* View / Download Options Popup */}
              {isResumeMenuOpen && (
                <div
                  className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 z-30 min-w-[220px] bg-[#14171d] border border-[#e6e9ec]/25 shadow-2xl py-1.5 backdrop-blur-md animate-in fade-in slide-in-from-top-1 duration-150"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsResumeMenuOpen(false);
                      setIsViewerModalOpen(true);
                    }}
                    className="w-full text-left px-4 py-2.5 flex items-center gap-3 text-[13.5px] text-[#e6e9ec] hover:bg-[#e4501b] hover:text-white transition-colors cursor-pointer group"
                  >
                    <Eye size={15} className="text-[#e4501b] group-hover:text-white transition-colors" />
                    <div>
                      <p className="font-medium leading-none">View</p>
                      <p className="text-[11px] font-mono-tech text-[#a4aab1] group-hover:text-white/80 mt-1">
                        Open in viewer modal
                      </p>
                    </div>
                  </button>

                  <div className="h-[1px] bg-[#e6e9ec]/10 my-1" />

                  <a
                    href="/Mohammad_Muneer_Ahmed_Resume.pdf"
                    download="Mohammad_Muneer_Ahmed_Resume.pdf"
                    role="menuitem"
                    onClick={() => setIsResumeMenuOpen(false)}
                    className="w-full text-left px-4 py-2.5 flex items-center gap-3 text-[13.5px] text-[#e6e9ec] hover:bg-[#e4501b] hover:text-white transition-colors cursor-pointer group"
                  >
                    <Download size={15} className="text-[#e4501b] group-hover:text-white transition-colors" />
                    <div>
                      <p className="font-medium leading-none">Download</p>
                      <p className="text-[11px] font-mono-tech text-[#a4aab1] group-hover:text-white/80 mt-1">
                        Download PDF directly
                      </p>
                    </div>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Social Links & Colophon */}
        <div className="mt-20 pt-8 border-t border-[#e6e9ec]/16 space-y-10">
          <ul data-reveal className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {profile.socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={
                    link.url.startsWith('mailto:')
                      ? undefined
                      : 'noopener noreferrer'
                  }
                  className="museum-ext inline-flex items-center gap-1 text-[14px] text-[#e6e9ec] border-b border-[#e6e9ec]/40 pb-0.5 transition-colors hover:text-[#e4501b] hover:border-[#e4501b]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono-tech text-[11.5px] text-[#7f868e]">
              {fullName} · {profile.colophonLocation} · Built with React and
              Framer Motion · {profile.year}
            </p>

            <div className="flex items-center gap-6">
              {onBackToTop && (
                <button
                  type="button"
                  onClick={onBackToTop}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] text-[#a4aab1] hover:text-[#e4501b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
                >
                  <ArrowUp size={13} />
                  <span>Entrance hall</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-2 font-mono-tech text-[11.5px] text-[#a4aab1] hover:text-[#e4501b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
              >
                <SlidersHorizontal size={13} />
                <span>Edit portfolio info</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Resume Viewer Modal */}
      <ResumeViewerModal
        isOpen={isViewerModalOpen}
        onClose={() => setIsViewerModalOpen(false)}
      />
    </>
  );
}
