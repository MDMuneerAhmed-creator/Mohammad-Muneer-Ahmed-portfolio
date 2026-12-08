import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  computeDepthOffset,
  computeElementTargetY,
  computeRoomScrollDuration,
} from '../utils/portfolioUtils';
import { RoomId } from '../types/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function useReducedMotionPreference(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Coordinates the museum-wide GSAP + ScrollTrigger engine:
 * - Viewport-synchronized [data-reveal] editorial entries (forward & back-scroll)
 * - Continuous bidirectional [data-depth] scroll parallax (--sy)
 * - Active room boundary tracking [data-room-section] without dimming sticky rails
 * - Unified animated room-to-room & sub-anchor scrolling
 */
export function useMuseumMotion(depsKey: string) {
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null);
  const depthSyncRef = useRef<() => void>(() => {});
  const revealViewportRef = useRef<() => void>(() => {});

  useEffect(() => {
    document.documentElement.classList.add('js');
    const reduced = useReducedMotionPreference();

    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );

    if (reduced) {
      revealEls.forEach((el) => el.classList.add('is-in'));
      document
        .querySelectorAll<HTMLElement>('[data-depth]')
        .forEach((el) => el.style.setProperty('--sy', '0px'));
      return;
    }

    const depthOffsets = new Map<HTMLElement, number>();
    const depthEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-depth]')
    );

    const updateDepths = () => {
      const vh = window.innerHeight;
      for (const el of depthEls) {
        const rect = el.getBoundingClientRect();
        const prev = depthOffsets.get(el) ?? 0;
        if (rect.bottom - prev < -vh || rect.top - prev > vh * 2) continue;
        const depth = parseFloat(el.dataset.depth || '0');
        const nextSy = computeDepthOffset(rect.top, prev, rect.height, vh, depth);
        if (nextSy !== prev) {
          depthOffsets.set(el, nextSy);
          el.style.setProperty('--sy', `${nextSy}px`);
        }
      }
    };
    depthSyncRef.current = updateDepths;

    const revealVisibleInViewport = () => {
      const vh = window.innerHeight;
      const cutoff = vh * 0.94;
      for (const el of revealEls) {
        if (el.classList.contains('is-in')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff && rect.bottom >= vh * 0.04) {
          el.classList.add('is-in');
          io.unobserve(el);
        }
      }
    };
    revealViewportRef.current = revealVisibleInViewport;

    // Reference editorial IntersectionObserver (threshold: 0.12, rootMargin: 0 0 -6% 0)
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));

    // Initial above-the-fold reveal sweep so entrance hall staggers cleanly on first frame
    let initialRevealFrame = requestAnimationFrame(() => {
      revealVisibleInViewport();
    });

    const ctx = gsap.context(() => {
      const roomSections = Array.from(
        document.querySelectorAll<HTMLElement>('[data-room-section]')
      );
      roomSections.forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 62%',
          end: 'bottom 28%',
          onToggle: (self) => {
            if (self.isActive) {
              section.setAttribute('data-room-active', 'true');
            } else {
              section.removeAttribute('data-room-active');
            }
          },
        });
      });
    });

    let scrollRafId = 0;
    const onScroll = () => {
      if (scrollRafId) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = 0;
        updateDepths();
      });
    };

    let resizeRafId = 0;
    const onResize = () => {
      if (resizeRafId) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        updateDepths();
        revealVisibleInViewport();
        ScrollTrigger.refresh();
      });
    };

    updateDepths();

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const cancelAutoScroll = () => {
      if (scrollTweenRef.current) {
        scrollTweenRef.current.kill();
        scrollTweenRef.current = null;
        revealVisibleInViewport();
      }
    };
    window.addEventListener('wheel', cancelAutoScroll, { passive: true });
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true });

    return () => {
      cancelAutoScroll();
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', cancelAutoScroll);
      window.removeEventListener('touchstart', cancelAutoScroll);
      cancelAnimationFrame(initialRevealFrame);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      ctx.revert();
    };
  }, [depsKey]);

  const scrollToElement = useCallback(
    (elementId: string, offsetTop = 0, immediate = false) => {
      const target = document.getElementById(elementId);
      if (!target) return;

      const targetY = computeElementTargetY(
        target.getBoundingClientRect().top,
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight,
        offsetTop
      );

      if (scrollTweenRef.current) {
        scrollTweenRef.current.kill();
        scrollTweenRef.current = null;
      }

      if (immediate || useReducedMotionPreference()) {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        requestAnimationFrame(() => {
          depthSyncRef.current();
          revealViewportRef.current();
          ScrollTrigger.refresh();
        });
        return;
      }

      const proxy = { y: window.scrollY };
      const distance = Math.abs(targetY - proxy.y);
      if (distance < 2) {
        depthSyncRef.current();
        revealViewportRef.current();
        return;
      }

      const duration = computeRoomScrollDuration(distance);

      scrollTweenRef.current = gsap.to(proxy, {
        y: targetY,
        duration,
        ease: 'power3.inOut',
        onUpdate: () => {
          window.scrollTo({
            top: proxy.y,
            behavior: 'instant' as ScrollBehavior,
          });
          depthSyncRef.current();
        },
        onComplete: () => {
          window.scrollTo({
            top: targetY,
            behavior: 'instant' as ScrollBehavior,
          });
          scrollTweenRef.current = null;
          depthSyncRef.current();
          revealViewportRef.current();
          ScrollTrigger.refresh();
        },
      });
    },
    []
  );

  const scrollToRoom = useCallback(
    (roomId: RoomId, immediate = false) => {
      scrollToElement(roomId, 0, immediate);
    },
    [scrollToElement]
  );

  return { scrollToRoom, scrollToElement };
}
