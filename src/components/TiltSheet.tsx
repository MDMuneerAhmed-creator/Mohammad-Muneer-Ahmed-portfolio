import { ReactNode, useEffect, useRef } from 'react';

interface TiltSheetProps {
  children: ReactNode;
  className?: string;
  local?: boolean;
  dataDepth?: number;
}

/**
 * Reproduces the reference `.sheet` 3D perspective hover tilt (`±2.2deg` around X/Y)
 * using exponential damping (1 - exp(-6 * dt)) on desktop fine-pointer devices,
 * while coexisting cleanly with scroll-linked `--sy` parallax via [data-depth].
 */
export function TiltSheet({
  children,
  className = '',
  local = false,
  dataDepth,
}: TiltSheetProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frameId = 0;
    let lastTime = performance.now();
    let isVisible = true;

    const applyTilt = (tx: number, ty: number) => {
      el.style.setProperty('--tx', tx.toFixed(4));
      el.style.setProperty('--ty', ty.toFixed(4));
    };

    const tick = (now: number) => {
      frameId = 0;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const factor = 1 - Math.exp(-6 * dt);
      currentX += (targetX - currentX) * factor;
      currentY += (targetY - currentY) * factor;

      if (
        Math.abs(targetX - currentX) > 0.0015 ||
        Math.abs(targetY - currentY) > 0.0015
      ) {
        applyTilt(currentX, currentY);
        frameId = requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        applyTilt(currentX, currentY);
        el.classList.remove('is-moving');
      }
    };

    const schedule = () => {
      if (!isVisible) return;
      el.classList.add('is-moving');
      if (!frameId) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    const clamp = (v: number) => Math.max(-1, Math.min(1, v));

    const onPointerMove = (e: PointerEvent) => {
      if (local) {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetX = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2);
        targetY = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2);
      } else {
        targetX = clamp((e.clientX / window.innerWidth - 0.5) * 2);
        targetY = clamp((e.clientY / window.innerHeight - 0.5) * 2);
      }
      schedule();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    const moveTarget: HTMLElement | Window = local ? el : window;
    const leaveTarget: HTMLElement = local ? el : document.documentElement;

    moveTarget.addEventListener('pointermove', onPointerMove as EventListener, {
      passive: true,
    });
    leaveTarget.addEventListener('pointerleave', onPointerLeave);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (!isVisible) {
        targetX = 0;
        targetY = 0;
        currentX = 0;
        currentY = 0;
        applyTilt(0, 0);
        el.classList.remove('is-moving');
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      }
    });
    observer.observe(el);

    return () => {
      moveTarget.removeEventListener('pointermove', onPointerMove as EventListener);
      leaveTarget.removeEventListener('pointerleave', onPointerLeave);
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [local]);

  return (
    <div
      ref={ref}
      className={`sheet ${className}`.trim()}
      data-depth={dataDepth !== undefined ? String(dataDepth) : undefined}
      style={{ '--tx': 0, '--ty': 0 } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
