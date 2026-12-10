import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PortraitDepthCanvasProps {
  src: string;
  alt: string;
  leftLabel?: string;
  rightLabel?: string;
  yearTag?: string;
  onImageError?: () => void;
}

/**
 * Interactive 4-layer CSS 3D depth portrait calibrated for the 1287x1222
 * half-sketch mirror selfie transparent PNG cutout with restrained pointer
 * tracking (±0.8deg X, ±1deg Y, ±4px/±3px max translation), shoulder-anchored
 * technical annotations, and staggered ScrollTrigger entrance.
 */
export function PortraitDepthCanvas({
  src,
  alt,
  leftLabel = 'BUILDER',
  rightLabel = 'ENGINEER',
  yearTag = 'Portrait, 2026',
  onImageError,
}: PortraitDepthCanvasProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const bgPanelRef = useRef<HTMLDivElement | null>(null);
  const sketchLayerRef = useRef<HTMLDivElement | null>(null);
  const portraitLayerRef = useRef<HTMLDivElement | null>(null);
  const sketchRevealRef = useRef<HTMLDivElement | null>(null);
  const realisticRevealRef = useRef<HTMLDivElement | null>(null);
  const annotationsRef = useRef<HTMLDivElement | null>(null);

  const builderLineRef = useRef<SVGLineElement | null>(null);
  const engineerLineRef = useRef<SVGLineElement | null>(null);
  const builderGroupRef = useRef<HTMLDivElement | null>(null);
  const engineerGroupRef = useRef<HTMLDivElement | null>(null);
  const yearLabelRef = useRef<HTMLSpanElement | null>(null);
  const builderDotRef = useRef<SVGCircleElement | null>(null);
  const engineerDotRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const scene = sceneRef.current;
    if (!stage || !scene) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const canHoverFine = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;

    const ctx = gsap.context(() => {
      // Lock 3D depth separation cleanly with fixed scale: 1
      gsap.set(scene, {
        transformStyle: 'preserve-3d',
        transformPerspective: 2000,
        rotationX: 0,
        rotationY: 0,
        scale: 1,
      });
      gsap.set(bgPanelRef.current, { x: 0, y: 0, z: -8, scale: 1 });
      gsap.set(sketchLayerRef.current, { x: 0, y: 0, z: 0, scale: 1 });
      gsap.set(portraitLayerRef.current, { x: 0, y: 0, z: 10, scale: 1 });
      gsap.set(annotationsRef.current, { x: 0, y: 0, z: 15, scale: 1 });

      const builderLine = builderLineRef.current;
      const engineerLine = engineerLineRef.current;
      const bLen = builderLine ? builderLine.getTotalLength() : 200;
      const eLen = engineerLine ? engineerLine.getTotalLength() : 200;

      if (reducedMotion) {
        gsap.set(
          [
            bgPanelRef.current,
            sketchLayerRef.current,
            sketchRevealRef.current,
            realisticRevealRef.current,
            builderGroupRef.current,
            engineerGroupRef.current,
            yearLabelRef.current,
            builderDotRef.current,
            engineerDotRef.current,
          ],
          { clearProps: 'all', opacity: 1 }
        );
        if (builderLine) {
          gsap.set(builderLine, { strokeDasharray: bLen, strokeDashoffset: 0 });
        }
        if (engineerLine) {
          gsap.set(engineerLine, { strokeDasharray: eLen, strokeDashoffset: 0 });
        }
        return;
      }

      if (builderLine) {
        gsap.set(builderLine, { strokeDasharray: bLen, strokeDashoffset: bLen });
      }
      if (engineerLine) {
        gsap.set(engineerLine, { strokeDasharray: eLen, strokeDashoffset: eLen });
      }

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power2.out' },
      });

      // 1. Background architectural panel reveals
      tl.fromTo(
        bgPanelRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.65 }
      )
        // 2. Subtle architectural drafting ticks enter
        .fromTo(
          sketchLayerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          '-=0.35'
        )
        // 3. Left shoulder graphite sketch area reveals first
        .fromTo(
          sketchRevealRef.current,
          {
            opacity: 0,
            clipPath: 'polygon(0% 54%, 0% 56%, 0% 78%, 0% 100%, 0% 100%)',
          },
          {
            opacity: 1,
            clipPath: 'polygon(0% 54%, 46% 58%, 42% 78%, 45% 100%, 0% 100%)',
            duration: 0.72,
          },
          '-=0.3'
        )
        // 4. Realistic upper portrait, phone, hands, and right shoulder reveal cleanly
        .fromTo(
          realisticRevealRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          '-=0.45'
        );

      // 5. Annotation connector lines draw via stroke-dashoffset
      if (builderLine) {
        tl.to(
          builderLine,
          { strokeDashoffset: 0, duration: 0.6 },
          '-=0.4'
        );
      }
      if (engineerLine) {
        tl.to(
          engineerLine,
          { strokeDashoffset: 0, duration: 0.6 },
          '-=0.48'
        );
      }

      // 6. Endpoint dots + BUILDER / ENGINEER / Portrait, 2026 labels stagger in
      tl.fromTo(
        [builderDotRef.current, engineerDotRef.current],
        { opacity: 0, scale: 0 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          stagger: 0.1,
          transformOrigin: 'center center',
        },
        '-=0.35'
      ).fromTo(
        [builderGroupRef.current, engineerGroupRef.current, yearLabelRef.current],
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 },
        '-=0.32'
      );

      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top 88%',
        once: true,
        onEnter: () => tl.play(),
      });

      const rect = stage.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        tl.play();
      }

      // Ultra-subtle pointer-driven 3D parallax scoped exclusively to the portrait area
      let cleanupPointer = () => {};
      if (canHoverFine) {
        const getIntensity = () => (window.innerWidth >= 1024 ? 1 : 0.6);

        const qRotateY = gsap.quickTo(scene, 'rotationY', {
          duration: 0.8,
          ease: 'power2.out',
        });
        const qRotateX = gsap.quickTo(scene, 'rotationX', {
          duration: 0.8,
          ease: 'power2.out',
        });

        const qBgX = gsap.quickTo(bgPanelRef.current, 'x', {
          duration: 0.8,
          ease: 'power2.out',
        });
        const qBgY = gsap.quickTo(bgPanelRef.current, 'y', {
          duration: 0.8,
          ease: 'power2.out',
        });

        const qSketchX = gsap.quickTo(sketchLayerRef.current, 'x', {
          duration: 0.8,
          ease: 'power2.out',
        });
        const qSketchY = gsap.quickTo(sketchLayerRef.current, 'y', {
          duration: 0.8,
          ease: 'power2.out',
        });

        const qPortraitX = gsap.quickTo(portraitLayerRef.current, 'x', {
          duration: 0.8,
          ease: 'power2.out',
        });
        const qPortraitY = gsap.quickTo(portraitLayerRef.current, 'y', {
          duration: 0.8,
          ease: 'power2.out',
        });

        const qAnnX = gsap.quickTo(annotationsRef.current, 'x', {
          duration: 0.8,
          ease: 'power2.out',
        });
        const qAnnY = gsap.quickTo(annotationsRef.current, 'y', {
          duration: 0.8,
          ease: 'power2.out',
        });

        const clamp = (v: number) => Math.max(-1, Math.min(1, v));

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType === 'touch') return;
          const r = stage.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          const cx = r.left + r.width * 0.5;
          const cy = r.top + r.height * 0.5;
          const normX = clamp((e.clientX - cx) / (r.width * 0.5));
          const normY = clamp((e.clientY - cy) / (r.height * 0.5));
          const k = getIntensity();

          // Max ±1deg horizontal (rotateY), ±0.8deg vertical (rotateX)
          qRotateY(normX * 1 * k);
          qRotateX(-normY * 0.8 * k);

          // Restrained parallax bounded within ±4px X and ±3px Y
          qBgX(-normX * 2.8 * k);
          qBgY(-normY * 2 * k);

          qSketchX(-normX * 1 * k);
          qSketchY(-normY * 0.8 * k);

          qPortraitX(normX * 2.4 * k);
          qPortraitY(normY * 1.8 * k);

          qAnnX(normX * 4 * k);
          qAnnY(normY * 3 * k);
        };

        const onPointerLeave = () => {
          qRotateY(0);
          qRotateX(0);
          qBgX(0);
          qBgY(0);
          qSketchX(0);
          qSketchY(0);
          qPortraitX(0);
          qPortraitY(0);
          qAnnX(0);
          qAnnY(0);
        };

        stage.addEventListener('pointermove', onPointerMove, { passive: true });
        stage.addEventListener('pointerleave', onPointerLeave);

        cleanupPointer = () => {
          stage.removeEventListener('pointermove', onPointerMove);
          stage.removeEventListener('pointerleave', onPointerLeave);
        };
      }

      return () => {
        cleanupPointer();
        st.kill();
        tl.kill();
      };
    }, stage);

    return () => ctx.revert();
  }, [src]);

  return (
    <div
      ref={stageRef}
      data-testid="portrait-stage"
      className="portrait-3d-perspective relative w-full h-full flex items-end justify-center lg:justify-end select-none"
    >
      {/* Aspect-locked stage matching Half-Sketch_Mirror_Selfie_Portrait_536c2259.png (1287x1222), ~85-90% container height */}
      <div
        ref={sceneRef}
        className="portrait-3d-scene relative w-full max-w-[360px] sm:max-w-[480px] md:max-w-[540px] lg:w-auto lg:h-[clamp(480px,76svh,710px)] lg:max-w-full aspect-[1287/1222]"
      >
        {/* LAYER 1: Background geometric panel (translateZ(-8px)) — silhouette extends beyond */}
        <div
          ref={bgPanelRef}
          aria-hidden="true"
          className="portrait-layer-bg absolute right-[10%] bottom-[2%] w-[58%] h-[62%] bg-[#171b21]/85 border border-[#e6e9ec]/14 pointer-events-none"
        >
          <div className="absolute inset-3 border border-[#e6e9ec]/8 pointer-events-none" />
          <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-[#e6e9ec]/25 pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#e6e9ec]/25 pointer-events-none" />
        </div>

        {/* LAYER 2: Minimal museum drafting marks (translateZ(0px)) */}
        <div
          ref={sketchLayerRef}
          aria-hidden="true"
          className="portrait-layer-sketch absolute inset-0 pointer-events-none"
        >
          <svg
            viewBox="0 0 1287 1222"
            fill="none"
            className="w-full h-full opacity-50"
          >
            <line
              x1="40"
              y1="1185"
              x2="1247"
              y2="1185"
              stroke="rgba(230,233,236,0.12)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <path
              d="M 118 330 H 142 M 130 318 V 342"
              stroke="rgba(230,233,236,0.22)"
              strokeWidth="1.1"
            />
          </svg>
        </div>

        {/* LAYER 3: Main Portrait (translateZ(10px)) — exact transparent Half-Sketch PNG cutout */}
        <div
          ref={portraitLayerRef}
          className="portrait-layer-main absolute inset-0 pointer-events-none"
          style={{
            filter: 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.28))',
          }}
        >
          {/* Left-shoulder graphite sketch region underneath */}
          <div
            ref={sketchRevealRef}
            className="absolute inset-0"
            style={{
              clipPath:
                'polygon(0% 54%, 46% 58%, 42% 78%, 45% 100%, 0% 100%)',
            }}
          >
            <img
              src={src}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain object-bottom"
            />
          </div>

          {/* Remaining realistic portrait, phone, hands, and right shoulder */}
          <div
            ref={realisticRevealRef}
            className="absolute inset-0"
            style={{
              clipPath:
                'polygon(0% 0%, 100% 0%, 100% 100%, 38% 100%, 36% 78%, 42% 58%, 0% 55%)',
            }}
          >
            <img
              src={src}
              alt={alt}
              onError={onImageError}
              className="w-full h-full object-contain object-bottom"
            />
          </div>
        </div>

        {/* LAYER 4: BUILDER & ENGINEER annotations + vertical Portrait, 2026 (translateZ(15px)) */}
        <div
          ref={annotationsRef}
          aria-hidden="true"
          className="portrait-layer-annotations absolute inset-0 pointer-events-none"
        >
          <svg
            viewBox="0 0 1287 1222"
            fill="none"
            className="absolute inset-0 w-full h-full overflow-visible"
          >
            {/* BUILDER line: label -> left shoulder slope */}
            <line
              ref={builderLineRef}
              x1="126"
              y1="572"
              x2="312"
              y2="828"
              stroke="rgba(230, 233, 236, 0.52)"
              strokeWidth="1.35"
            />
            <circle
              ref={builderDotRef}
              cx="312"
              cy="828"
              r="3.8"
              fill="#e4501b"
              stroke="#0d0f12"
              strokeWidth="1.2"
            />

            {/* ENGINEER line: label -> right shoulder contour */}
            <line
              ref={engineerLineRef}
              x1="1182"
              y1="484"
              x2="1062"
              y2="804"
              stroke="rgba(230, 233, 236, 0.52)"
              strokeWidth="1.35"
            />
            <circle
              ref={engineerDotRef}
              cx="1062"
              cy="804"
              r="3.8"
              fill="#e4501b"
              stroke="#0d0f12"
              strokeWidth="1.2"
            />
          </svg>

          {/* BUILDER icon + label (clear of face, hands, and phone) */}
          <div
            ref={builderGroupRef}
            className="hidden sm:flex flex-col items-start absolute left-[2%] md:left-[2.5%] top-[38%] md:top-[39%]"
          >
            <svg
              width="22"
              height="16"
              viewBox="0 0 22 16"
              fill="none"
              className="text-[#a4aab1] mb-1.5 ml-6"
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
            <span className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[#a4aab1]">
              {leftLabel}
            </span>
          </div>

          {/* ENGINEER icon + label (clear of face, hair, and right edge) */}
          <div
            ref={engineerGroupRef}
            className="hidden sm:flex flex-col items-end absolute right-[2%] md:right-[3%] top-[31%] md:top-[32%]"
          >
            <svg
              width="34"
              height="12"
              viewBox="0 0 34 12"
              fill="none"
              className="text-[#a4aab1] mb-1.5"
            >
              <rect
                x="1"
                y="2"
                width="7"
                height="7"
                stroke="currentColor"
                strokeWidth="1"
              />
              <line
                x1="8"
                y1="5.5"
                x2="13.5"
                y2="5.5"
                stroke="currentColor"
                strokeWidth="1"
              />
              <rect
                x="13.5"
                y="2"
                width="7"
                height="7"
                stroke="currentColor"
                strokeWidth="1"
              />
              <line
                x1="20.5"
                y1="5.5"
                x2="26"
                y2="5.5"
                stroke="currentColor"
                strokeWidth="1"
              />
              <rect
                x="26"
                y="2"
                width="7"
                height="7"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <span className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[#a4aab1]">
              {rightLabel}
            </span>
          </div>

          {/* Vertical Portrait, 2026 label in right gallery margin */}
          <span
            ref={yearLabelRef}
            className="writing-vertical hidden sm:block absolute sm:-right-4 md:-right-6 lg:-right-7 bottom-[7%] font-mono-tech text-[10.5px] tracking-[0.12em] text-[#7f868e]"
          >
            {yearTag}
          </span>
        </div>
      </div>
    </div>
  );
}
