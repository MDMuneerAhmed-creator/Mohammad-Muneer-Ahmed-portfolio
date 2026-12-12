import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ROOMS } from '../data/defaultPortfolio';
import { RoomDefinition, RoomId } from '../types/portfolio';
import {
  computeFloorPlanMetrics,
  FloorPlanMetrics,
} from '../utils/portfolioUtils';

interface TopBarProps {
  fullName: string;
  onSelectRoom: (roomId: RoomId) => void;
  onActiveRoomChange?: (room: RoomDefinition) => void;
}

const NAV_ITEMS: { label: string; href: string; path: string; id: RoomId }[] = [
  { label: 'Projects', href: '#work', path: '/work', id: 'work' },
  {
    label: 'Engineering',
    href: '#engineering',
    path: '/engineering',
    id: 'engineering',
  },
  {
    label: 'Experience',
    href: '#experience',
    path: '/experience',
    id: 'experience',
  },
  { label: 'Chronology', href: '#journey', path: '/journey', id: 'journey' },
  { label: 'Contact', href: '#contact', path: '/contact', id: 'contact' },
];

export function TopBar({
  fullName,
  onSelectRoom,
  onActiveRoomChange,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [metrics, setMetrics] = useState<FloorPlanMetrics>(() =>
    computeFloorPlanMetrics([], 0, 900, 1800)
  );

  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const lastRoomIdRef = useRef<RoomId>(metrics.activeRoom.id);
  const onActiveRoomChangeRef = useRef(onActiveRoomChange);
  onActiveRoomChangeRef.current = onActiveRoomChange;

  const measureSectionTops = useCallback(() => {
    return GALLERY_ROOMS.map((room) => {
      const el = document.getElementById(room.id);
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
  }, []);

  useEffect(() => {
    let rafId = 0;
    let cachedTops = measureSectionTops();

    const syncMetrics = () => {
      rafId = 0;
      const next = computeFloorPlanMetrics(
        cachedTops,
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight,
        60
      );
      setMetrics(next);
      if (next.activeRoom.id !== lastRoomIdRef.current) {
        lastRoomIdRef.current = next.activeRoom.id;
        onActiveRoomChangeRef.current?.(next.activeRoom);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncMetrics);
      }
    };

    const onResize = () => {
      cachedTops = measureSectionTops();
      onScroll();
    };

    rafId = requestAnimationFrame(() => {
      cachedTops = measureSectionTops();
      syncMetrics();
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [measureSectionTops]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);

    const frame = requestAnimationFrame(() => {
      panelRef.current?.querySelector('a')?.focus({ preventScroll: true });
    });

    const toggleEl = toggleRef.current;
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      toggleEl?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const activeSegment = metrics.segments[metrics.activeSegmentIndex];
  const isDark = metrics.activeRoom.theme === 'dark';

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    roomId: RoomId
  ) => {
    e.preventDefault();
    document.body.style.overflow = '';
    setMenuOpen(false);
    onSelectRoom(roomId);
  };

  return (
    <>
      <a
        href="#work"
        onClick={(e) => handleLinkClick(e, 'work')}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-3.5 focus:py-2.5 focus:bg-[#e6e9ec] focus:text-[#0d0f12] focus:text-[14px]"
      >
        Skip to the projects
      </a>

      <header
        data-tone={metrics.activeRoom.theme}
        data-scrolled={metrics.scrolled ? 'true' : undefined}
        className={`fixed top-0 left-0 right-0 z-40 h-[60px] px-5 md:px-10 grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] gap-2 items-center border-b transition-[color,background-color,border-color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDark ? 'text-[#e6e9ec]' : 'text-[#141311]'
        } ${
          metrics.scrolled
            ? isDark
              ? 'bg-[#0d0f12] border-[#e6e9ec]/14'
              : 'bg-[#f1efeb] border-[#141311]/10'
            : 'bg-transparent border-transparent'
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hall"
          onClick={(e) => handleLinkClick(e, 'hall')}
          aria-current={activeSegment?.id === 'hall' ? 'page' : undefined}
          className="justify-self-start py-2 text-[15px] font-medium tracking-[0.01em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
        >
          {fullName}
        </a>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-[15px] font-normal"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeSegment?.id === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className="nav-link-line py-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Proportional Room Floor-Plan Strip + Mobile Rooms Toggle */}
        <div className="justify-self-end flex items-center gap-3.5">
          <div
            className="hidden lg:flex items-center gap-3.5"
            aria-label={`Current room: ${activeSegment?.label ?? metrics.activeRoom.label}`}
          >
            <span className="font-mono-tech text-[12px] tracking-[0.02em] opacity-80 min-w-[9ch] text-right whitespace-nowrap">
              {activeSegment?.label ?? metrics.activeRoom.label}
            </span>

            <ol
              aria-label="Gallery rooms progress ruler"
              className="plan-strip"
              style={{ '--p': metrics.progress } as React.CSSProperties}
            >
              {metrics.segments.map((seg, idx) => (
                <li
                  key={seg.id}
                  className="plan-room"
                  style={{ '--w': seg.width } as React.CSSProperties}
                  data-current={
                    idx === metrics.activeSegmentIndex ? 'true' : undefined
                  }
                >
                  <a
                    href={`#${seg.id}`}
                    title={seg.label}
                    aria-label={`Go to ${seg.label}`}
                    onClick={(e) => handleLinkClick(e, seg.id)}
                    className="block w-full h-full focus-visible:outline-2 focus-visible:outline-[#e4501b]"
                  />
                </li>
              ))}
              <span className="plan-dot" aria-hidden="true" />
            </ol>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="rooms-panel"
            className="lg:hidden min-h-[44px] px-2 -mr-2 text-[15px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
          >
            {menuOpen ? 'Close' : 'Rooms'}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Rooms Overlay matching reference #rooms-panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="rooms-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Rooms"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:hidden fixed inset-0 z-50 overflow-auto pt-[84px] pb-10 px-5 md:px-10 ${
              isDark
                ? 'bg-[#0d0f12] text-[#e6e9ec]'
                : 'bg-[#f1efeb] text-[#141311]'
            }`}
          >
            <div className="flex items-center justify-between pb-6">
              <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] opacity-65">
                {fullName}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e4501b]"
              >
                Close
              </button>
            </div>

            <ol className="flex flex-col">
              {GALLERY_ROOMS.map((room, idx) => {
                const isCurrent = idx === metrics.activeSegmentIndex;
                return (
                  <li key={room.id}>
                    <a
                      href={`#${room.id}`}
                      aria-current={isCurrent ? 'location' : undefined}
                      onClick={(e) => handleLinkClick(e, room.id)}
                      className={`grid grid-cols-[3ch_1fr] items-baseline gap-4 py-[18px] border-t ${
                        isDark ? 'border-[#e6e9ec]/18' : 'border-[#141311]/16'
                      } focus-visible:outline-2 focus-visible:outline-[#e4501b]`}
                    >
                      <span
                        className={`font-mono-tech text-[12px] tabular-nums ${
                          isDark ? 'text-[#7f868e]' : 'text-[#69655e]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[26px] tracking-[-0.015em] leading-[1.15] ${
                          isCurrent
                            ? 'underline decoration-[#e4501b] decoration-1 underline-offset-[0.14em]'
                            : ''
                        }`}
                      >
                        {room.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
