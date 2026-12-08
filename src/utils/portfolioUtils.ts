import { DEFAULT_PORTFOLIO, GALLERY_ROOMS } from '../data/defaultPortfolio';
import {
  PortfolioProfile,
  RoomDefinition,
  RoomId,
} from '../types/portfolio';

export const PORTFOLIO_STORAGE_KEY = 'muneer_portfolio_profile_v2';

export interface RoomProgressState {
  activeRoom: RoomDefinition;
  activeIndex: number;
  progressRatio: number;
}

/**
 * Resolves the active gallery room and normalized ruler position [0..1]
 * given the current viewport scroll trigger offset and section bounding tops.
 */
export function resolveActiveRoom(
  sectionTops: { id: RoomId; top: number }[],
  triggerOffset = 220
): RoomProgressState {
  if (sectionTops.length === 0) {
    return {
      activeRoom: GALLERY_ROOMS[0],
      activeIndex: 0,
      progressRatio: 0,
    };
  }

  let matchedId: RoomId = sectionTops[0].id;
  for (const item of sectionTops) {
    if (item.top <= triggerOffset) {
      matchedId = item.id;
    }
  }

  const foundIndex = GALLERY_ROOMS.findIndex((r) => r.id === matchedId);
  const safeIndex = foundIndex >= 0 ? foundIndex : 0;
  const maxIndex = Math.max(1, GALLERY_ROOMS.length - 1);

  return {
    activeRoom: GALLERY_ROOMS[safeIndex],
    activeIndex: safeIndex,
    progressRatio: safeIndex / maxIndex,
  };
}

const ROUTE_ALIASES: Record<string, RoomId> = {
  '/': 'hall',
  '/hall': 'hall',
  '/work': 'work',
  '/projects': 'work',
  '/engineering': 'engineering',
  '/experience': 'experience',
  '/journey': 'journey',
  '/chronology': 'journey',
  '/notes': 'notes',
  '/about': 'about',
  '/statement': 'about',
  '/contact': 'contact',
};

export function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim().toLowerCase();
  if (!trimmed || trimmed === '/') return '/';
  return trimmed.endsWith('/') ? trimmed.slice(0, -1) : trimmed;
}

export function getRoomPath(roomId: RoomId): string {
  const found = GALLERY_ROOMS.find((room) => room.id === roomId);
  return found ? found.path : '/';
}

export function resolveRoomFromPathname(pathname: string): RoomProgressState {
  const normalized = normalizePathname(pathname);
  const mappedId = ROUTE_ALIASES[normalized] ?? 'hall';
  const foundIndex = GALLERY_ROOMS.findIndex((room) => room.id === mappedId);
  const safeIndex = foundIndex >= 0 ? foundIndex : 0;
  const maxIndex = Math.max(1, GALLERY_ROOMS.length - 1);

  return {
    activeRoom: GALLERY_ROOMS[safeIndex],
    activeIndex: safeIndex,
    progressRatio: safeIndex / maxIndex,
  };
}

export function resolveLegacyHashRoute(hash: string): string | null {
  const cleaned = hash.replace(/^#/, '').trim().toLowerCase();
  if (!cleaned) return null;
  const candidate = `/${cleaned}`;
  const roomId = ROUTE_ALIASES[candidate];
  return roomId ? getRoomPath(roomId) : null;
}

export function getTransitionDirection(
  fromIndex: number,
  toIndex: number
): -1 | 0 | 1 {
  if (toIndex > fromIndex) return 1;
  if (toIndex < fromIndex) return -1;
  return 0;
}

export function getAdjacentRooms(activeIndex: number): {
  prev: RoomDefinition | null;
  next: RoomDefinition | null;
} {
  const safeIndex = Math.max(0, Math.min(GALLERY_ROOMS.length - 1, activeIndex));
  return {
    prev: safeIndex > 0 ? GALLERY_ROOMS[safeIndex - 1] : null,
    next:
      safeIndex < GALLERY_ROOMS.length - 1
        ? GALLERY_ROOMS[safeIndex + 1]
        : null,
  };
}

export interface WheelSlideCheckInput {
  deltaY: number;
  scrollY: number;
  innerHeight: number;
  scrollHeight: number;
  timeSinceLastScrollMs: number;
  timeSinceLastTransitionMs: number;
}

/**
 * Determines whether a mouse-wheel / trackpad gesture should advance to the
 * next (+1) or previous (-1) gallery slide without hijacking normal scrolling.
 */
export function shouldAdvanceSlideOnWheel({
  deltaY,
  scrollY,
  innerHeight,
  scrollHeight,
  timeSinceLastScrollMs,
  timeSinceLastTransitionMs,
}: WheelSlideCheckInput): -1 | 0 | 1 {
  if (timeSinceLastTransitionMs < 650) {
    return 0;
  }
  if (Math.abs(deltaY) < 18) {
    return 0;
  }

  const isShortPage = scrollHeight <= innerHeight + 16;
  if (isShortPage) {
    return deltaY > 0 ? 1 : -1;
  }

  if (timeSinceLastScrollMs < 420) {
    return 0;
  }

  const atBottom = scrollY + innerHeight >= scrollHeight - 6;
  if (deltaY > 28 && atBottom) {
    return 1;
  }

  const atTop = scrollY <= 6;
  if (deltaY < -28 && atTop) {
    return -1;
  }

  return 0;
}

/**
 * Computes execution window coordinates for Fig. 3 (PostgreSQL advisory lock).
 * Ensures run B always waits until run A releases pg_advisory_lock(run).
 */
export interface AdvisoryLockSchedule {
  runAStart: number;
  runAEnd: number;
  triggerB: number;
  runBStart: number;
  runBEnd: number;
  waitDuration: number;
}

export function computeAdvisoryLockSchedule(
  triggerOffset = 35
): AdvisoryLockSchedule {
  const runAStart = 12;
  const runAEnd = 52;
  const clampedTrigger = Math.max(runAStart + 4, Math.min(72, triggerOffset));
  const runBStart = Math.max(clampedTrigger, runAEnd);
  const runBDuration = 32;
  return {
    runAStart,
    runAEnd,
    triggerB: clampedTrigger,
    runBStart,
    runBEnd: runBStart + runBDuration,
    waitDuration: Math.max(0, runBStart - clampedTrigger),
  };
}

export interface ProfileValidationResult {
  valid: boolean;
  errors: {
    firstName?: string;
    lastName?: string;
    email?: string;
    role?: string;
  };
}

export function validatePortfolioProfile(
  draft: Pick<PortfolioProfile, 'firstName' | 'lastName' | 'email' | 'role'>
): ProfileValidationResult {
  const errors: ProfileValidationResult['errors'] = {};
  if (!draft.firstName.trim()) {
    errors.firstName = 'First name is required.';
  }
  if (!draft.lastName.trim()) {
    errors.lastName = 'Last name is required.';
  }
  if (!draft.role.trim()) {
    errors.role = 'Role headline is required.';
  }
  const emailTrimmed = draft.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Enter a valid email address.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function loadSavedPortfolio(): PortfolioProfile {
  if (typeof window === 'undefined') {
    return DEFAULT_PORTFOLIO;
  }
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioProfile>;
    return {
      ...DEFAULT_PORTFOLIO,
      ...parsed,
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : DEFAULT_PORTFOLIO.projects,
      socialLinks:
        Array.isArray(parsed.socialLinks) && parsed.socialLinks.length > 0
          ? parsed.socialLinks
          : DEFAULT_PORTFOLIO.socialLinks,
      chronology:
        Array.isArray(parsed.chronology) && parsed.chronology.length > 0
          ? parsed.chronology
          : DEFAULT_PORTFOLIO.chronology,
      alsoOnline: DEFAULT_PORTFOLIO.alsoOnline,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function savePortfolioProfile(profile: PortfolioProfile): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(profile));
}

export function resetPortfolioProfile(): PortfolioProfile {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
  }
  return DEFAULT_PORTFOLIO;
}

export interface FloorPlanSegment {
  id: RoomId;
  label: string;
  path: string;
  start: number;
  end: number;
  width: number;
}

export interface FloorPlanMetrics {
  progress: number;
  activeSegmentIndex: number;
  activeRoom: RoomDefinition;
  scrolled: boolean;
  segments: FloorPlanSegment[];
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

/**
 * Computes proportionally weighted floor-plan segments, normalized scroll
 * progress [0..1], and the room dictating TopBar tone at scrollY + navHeight.
 */
export function computeFloorPlanMetrics(
  sectionTops: number[],
  scrollY: number,
  innerHeight: number,
  scrollHeight: number,
  navHeight = 60
): FloorPlanMetrics {
  const maxScroll = Math.max(1, scrollHeight - innerHeight);
  const progress = clamp01(scrollY / maxScroll);
  const count = GALLERY_ROOMS.length;

  const segments: FloorPlanSegment[] = GALLERY_ROOMS.map((room, idx) => {
    if (sectionTops.length !== count) {
      const start = idx / count;
      const end = (idx + 1) / count;
      return {
        id: room.id,
        label: room.label,
        path: room.path,
        start,
        end,
        width: Math.max(0.02, end - start),
      };
    }

    const start =
      idx === 0
        ? 0
        : clamp01((sectionTops[idx] - 0.4 * innerHeight) / maxScroll);
    const end =
      idx === count - 1
        ? 1
        : clamp01((sectionTops[idx + 1] - 0.4 * innerHeight) / maxScroll);

    return {
      id: room.id,
      label: room.label,
      path: room.path,
      start,
      end,
      width: Math.max(0.02, end - start),
    };
  });

  let activeSegmentIndex = 0;
  for (let i = 0; i < segments.length; i++) {
    if (progress >= segments[i].start) {
      activeSegmentIndex = i;
    }
  }

  let toneIndex = 0;
  if (sectionTops.length === count) {
    for (let i = 0; i < sectionTops.length; i++) {
      if (sectionTops[i] <= scrollY + navHeight) {
        toneIndex = i;
      }
    }
  }

  return {
    progress,
    activeSegmentIndex,
    activeRoom: GALLERY_ROOMS[toneIndex] ?? GALLERY_ROOMS[0],
    scrolled: scrollY > 24,
    segments,
  };
}

/**
 * Computes rounded CSS pixel offset (--sy) for [data-depth] scroll parallax.
 */
export function computeDepthOffset(
  rectTop: number,
  prevOffset: number,
  rectHeight: number,
  viewportHeight: number,
  depth: number
): number {
  if (!Number.isFinite(depth) || depth === 0) return 0;
  const raw =
    (rectTop - prevOffset + rectHeight / 2 - viewportHeight / 2) * depth;
  const rounded = Math.round(raw * 10) / 10;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Computes clamped target scrollY for navigating to a room or sub-element.
 */
export function computeElementTargetY(
  rectTop: number,
  scrollY: number,
  viewportHeight: number,
  scrollHeight: number,
  offsetTop = 0
): number {
  const maxScroll = Math.max(0, scrollHeight - viewportHeight);
  const raw = Math.round(rectTop + scrollY - offsetTop);
  return Math.min(maxScroll, Math.max(0, raw));
}

/**
 * Computes smooth editorial room-to-room glide duration (seconds) from pixel distance.
 */
export function computeRoomScrollDuration(distancePx: number): number {
  if (!Number.isFinite(distancePx) || distancePx <= 0) return 0.42;
  return Math.min(0.95, Math.max(0.45, Math.round((distancePx / 3800) * 100) / 100));
}
