import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CANONICAL_RESUME_PDF_PATH,
  computeAdvisoryLockSchedule,
  computeDepthOffset,
  computeElementTargetY,
  computeFloorPlanMetrics,
  computeHeroPortraitParallax,
  computeRoomScrollDuration,
  getAdjacentRooms,
  getRoomPath,
  getTransitionDirection,
  HERO_PORTRAIT_PARALLAX_CONFIG,
  resolveActiveRoom,
  resolveLegacyHashRoute,
  resolveRoomFromPathname,
  shouldAdvanceSlideOnWheel,
  validatePortfolioProfile,
} from './portfolioUtils';

test('resolveActiveRoom picks the last room whose top passed triggerOffset', () => {
  const result = resolveActiveRoom(
    [
      { id: 'hall', top: -800 },
      { id: 'work', top: -120 },
      { id: 'engineering', top: 180 },
      { id: 'experience', top: 960 },
    ],
    220
  );
  assert.equal(result.activeRoom.id, 'engineering');
  assert.equal(result.activeRoom.theme, 'light');
  assert.equal(result.activeIndex, 2);
});

test('resolveActiveRoom defaults to entrance hall when empty', () => {
  const result = resolveActiveRoom([]);
  assert.equal(result.activeRoom.id, 'hall');
  assert.equal(result.progressRatio, 0);
});

test('resolveRoomFromPathname resolves primary routes, trailing slashes, aliases, and fallback', () => {
  assert.equal(resolveRoomFromPathname('/').activeRoom.theme, 'dark');
  assert.equal(resolveRoomFromPathname('/work/').activeRoom.theme, 'dark');
  assert.equal(resolveRoomFromPathname('/projects').activeRoom.id, 'work');
  assert.equal(resolveRoomFromPathname('/engineering').activeRoom.theme, 'light');
  assert.equal(resolveRoomFromPathname('/notes').activeRoom.theme, 'dark');
  assert.equal(resolveRoomFromPathname('/statement').activeRoom.theme, 'light');
  assert.equal(resolveRoomFromPathname('/unknown-path').activeRoom.id, 'hall');
});

test('resolveLegacyHashRoute maps legacy section hashes to clean paths', () => {
  assert.equal(resolveLegacyHashRoute('#work'), '/work');
  assert.equal(resolveLegacyHashRoute('#engineering'), '/engineering');
  assert.equal(resolveLegacyHashRoute('#chronology'), '/journey');
  assert.equal(resolveLegacyHashRoute('#unknown'), null);
  assert.equal(resolveLegacyHashRoute(''), null);
});

test('getTransitionDirection and getAdjacentRooms compute forward/backward navigation accurately', () => {
  assert.equal(getTransitionDirection(0, 2), 1);
  assert.equal(getTransitionDirection(4, 1), -1);
  assert.equal(getTransitionDirection(3, 3), 0);

  const first = getAdjacentRooms(0);
  assert.equal(first.prev, null);
  assert.equal(first.next?.path, '/work');

  const middle = getAdjacentRooms(2);
  assert.equal(middle.prev?.id, 'work');
  assert.equal(middle.next?.id, 'experience');

  const last = getAdjacentRooms(7);
  assert.equal(last.prev?.id, 'about');
  assert.equal(last.next, null);
  assert.equal(getRoomPath('contact'), '/contact');
});

test('shouldAdvanceSlideOnWheel advances short slides immediately and guards tall slide momentum', () => {
  assert.equal(
    shouldAdvanceSlideOnWheel({
      deltaY: 40,
      scrollY: 0,
      innerHeight: 900,
      scrollHeight: 900,
      timeSinceLastScrollMs: 50,
      timeSinceLastTransitionMs: 1000,
    }),
    1
  );

  // Cooldown prevents rapid multi-slide skips
  assert.equal(
    shouldAdvanceSlideOnWheel({
      deltaY: 60,
      scrollY: 0,
      innerHeight: 900,
      scrollHeight: 900,
      timeSinceLastScrollMs: 50,
      timeSinceLastTransitionMs: 250,
    }),
    0
  );

  // Tall slide in middle does not change slide
  assert.equal(
    shouldAdvanceSlideOnWheel({
      deltaY: 60,
      scrollY: 400,
      innerHeight: 900,
      scrollHeight: 2400,
      timeSinceLastScrollMs: 800,
      timeSinceLastTransitionMs: 1000,
    }),
    0
  );

  // Tall slide at bottom after pause advances
  assert.equal(
    shouldAdvanceSlideOnWheel({
      deltaY: 60,
      scrollY: 1500,
      innerHeight: 900,
      scrollHeight: 2400,
      timeSinceLastScrollMs: 500,
      timeSinceLastTransitionMs: 1000,
    }),
    1
  );
});

test('computeAdvisoryLockSchedule delays run B whenever trigger arrives while run A holds lock', () => {
  const overlap = computeAdvisoryLockSchedule(30);
  assert.equal(overlap.runBStart, overlap.runAEnd);
  assert.equal(overlap.waitDuration, overlap.runAEnd - 30);

  const after = computeAdvisoryLockSchedule(60);
  assert.equal(after.waitDuration, 0);
  assert.equal(after.runBStart, 60);
});

test('validatePortfolioProfile rejects empty fields and invalid email', () => {
  const invalid = validatePortfolioProfile({
    firstName: ' ',
    lastName: '',
    role: '',
    email: 'not-an-email',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.firstName);
  assert.ok(invalid.errors.lastName);
  assert.ok(invalid.errors.role);
  assert.ok(invalid.errors.email);

  const valid = validatePortfolioProfile({
    firstName: 'Mohammad',
    lastName: 'Ahmed',
    role: 'Software Engineer',
    email: 'muneermohammadahmed@gmail.com',
  });
  assert.equal(valid.valid, true);
});

test('computeFloorPlanMetrics computes proportional room weights, progress, and header tone', () => {
  const tops = [0, 900, 3900, 5600, 8200, 9400, 10400, 11400];
  const metricsTop = computeFloorPlanMetrics(tops, 0, 900, 12300, 60);
  assert.equal(metricsTop.progress, 0);
  assert.equal(metricsTop.activeSegmentIndex, 0);
  assert.equal(metricsTop.activeRoom.id, 'hall');
  assert.equal(metricsTop.activeRoom.theme, 'dark');
  assert.equal(metricsTop.scrolled, false);
  assert.equal(metricsTop.segments.length, 8);
  assert.ok(metricsTop.segments[1].width > metricsTop.segments[0].width);

  const metricsEng = computeFloorPlanMetrics(tops, 3860, 900, 12300, 60);
  assert.equal(metricsEng.activeRoom.id, 'engineering');
  assert.equal(metricsEng.activeRoom.theme, 'light');
  assert.equal(metricsEng.scrolled, true);

  const metricsEnd = computeFloorPlanMetrics(tops, 11400, 900, 12300, 60);
  assert.equal(metricsEnd.progress, 1);
  assert.equal(metricsEnd.activeSegmentIndex, 7);
  assert.equal(metricsEnd.activeRoom.id, 'contact');
});

test('computeDepthOffset mirrors reference scroll parallax rounding and viewport centering', () => {
  assert.equal(computeDepthOffset(450, 0, 200, 900, 0.1), 10);
  assert.equal(computeDepthOffset(400, 10, 100, 900, 0.05), -0.5);
  assert.equal(computeDepthOffset(100, 0, 100, 900, 0), 0);
});

test('computeElementTargetY and computeRoomScrollDuration clamp scroll targets and glide timing', () => {
  assert.equal(computeElementTargetY(-200, 500, 900, 12000, 0), 300);
  assert.equal(computeElementTargetY(1500, 500, 900, 12000, 84), 1916);
  assert.equal(computeElementTargetY(-1000, 200, 900, 12000, 0), 0);
  assert.equal(computeElementTargetY(20000, 0, 900, 12000, 0), 11100);

  assert.equal(computeRoomScrollDuration(0), 0.42);
  assert.equal(computeRoomScrollDuration(800), 0.45);
  assert.equal(computeRoomScrollDuration(2850), 0.75);
  assert.equal(computeRoomScrollDuration(9500), 0.95);
});

test('computeHeroPortraitParallax enforces unified 4-layer GSAP parallax bounds and canonical resume path', () => {
  assert.equal(HERO_PORTRAIT_PARALLAX_CONFIG.perspectivePx, 2000);
  assert.equal(CANONICAL_RESUME_PDF_PATH, '/Mohammad_Muneer_Ahmed_Resume.pdf');

  const neutral = computeHeroPortraitParallax(0, 0);
  assert.deepEqual(neutral, {
    rotateX: 0,
    rotateY: 0,
    bgX: 0,
    bgY: 0,
    sketchX: 0,
    sketchY: 0,
    portraitX: 0,
    portraitY: 0,
    annotationX: 0,
    annotationY: 0,
  });

  const maxCorner = computeHeroPortraitParallax(1.8, -2.5);
  assert.deepEqual(maxCorner, {
    rotateY: 1.6,
    rotateX: 1.2,
    bgX: -7,
    bgY: 5,
    sketchX: -3.5,
    sketchY: 2.5,
    portraitX: 4.5,
    portraitY: -3.5,
    annotationX: 7.5,
    annotationY: -5.5,
  });

  const scaled = computeHeroPortraitParallax(1, 1, 0.5);
  assert.equal(scaled.rotateY, 0.8);
  assert.equal(scaled.bgX, -3.5);
  assert.equal(scaled.portraitX, 2.25);
  assert.equal(scaled.annotationX, 3.75);

  const nonFinite = computeHeroPortraitParallax(Number.NaN, Number.POSITIVE_INFINITY);
  assert.deepEqual(nonFinite, neutral);
});

import { buildCanonicalUrl, resolveProductionSiteOrigin } from './portfolioUtils';

test('resolveProductionSiteOrigin defers SEO domain generation unless a valid production URL is provided', () => {
  assert.equal(resolveProductionSiteOrigin(undefined), null);
  assert.equal(resolveProductionSiteOrigin(''), null);
  assert.equal(resolveProductionSiteOrigin('   '), null);
  assert.equal(resolveProductionSiteOrigin('http://localhost:3000'), null);
  assert.equal(resolveProductionSiteOrigin('http://127.0.0.1:3000'), null);
  assert.equal(
    resolveProductionSiteOrigin('https://ais-dev-l3rd2eaouil6lwewnmcnjs-730132737797.asia-east1.run.app'),
    null
  );
  assert.equal(
    resolveProductionSiteOrigin('https://ais-pre-l3rd2eaouil6lwewnmcnjs-730132737797.asia-east1.run.app'),
    null
  );
  assert.equal(resolveProductionSiteOrigin('ftp://portfolio.example'), null);
  assert.equal(
    resolveProductionSiteOrigin('https://portfolio.example.com/some/path/'),
    'https://portfolio.example.com'
  );
  assert.equal(
    buildCanonicalUrl('https://portfolio.example.com/', '/work/'),
    'https://portfolio.example.com/work'
  );
  assert.equal(
    buildCanonicalUrl('https://portfolio.example.com', '/'),
    'https://portfolio.example.com/'
  );
});
