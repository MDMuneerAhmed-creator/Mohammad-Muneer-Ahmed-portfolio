import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface PortraitDepthCanvasProps {
  src: string;
  alt: string;
  onImageError?: () => void;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform sampler2D uMap;
  uniform sampler2D uDepth;
  uniform vec2 uOffset;
  varying vec2 vUv;
  void main() {
    float d = texture2D(uDepth, vUv).r;
    vec2 uv = clamp(vUv + uOffset * (d - 0.42), vec2(0.002), vec2(0.998));
    gl_FragColor = texture2D(uMap, uv);
  }
`;

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Generates an aspect-matched sRGB color texture (`object-contain object-bottom`
 * over crisp #ffffff paper) and a soft depth-displacement CanvasTexture derived
 * from the portrait silhouette so the Three.js plane matches the static <img> framing.
 */
function buildPortraitTextures(
  img: HTMLImageElement,
  boxWidth: number,
  boxHeight: number
): { colorTexture: THREE.CanvasTexture; depthTexture: THREE.CanvasTexture } {
  const texW = Math.max(256, Math.min(1024, Math.round(boxWidth * 2)));
  const texH = Math.max(256, Math.min(1365, Math.round(boxHeight * 2)));

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = texW;
  colorCanvas.height = texH;
  const cCtx = colorCanvas.getContext('2d')!;
  cCtx.fillStyle = '#ffffff';
  cCtx.fillRect(0, 0, texW, texH);

  const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxAspect = texW / Math.max(1, texH);
  let drawW = texW;
  let drawH = texH;
  if (imgAspect > boxAspect) {
    drawW = texW;
    drawH = texW / imgAspect;
  } else {
    drawH = texH;
    drawW = texH * imgAspect;
  }
  const drawX = (texW - drawW) / 2;
  const drawY = texH - drawH; // object-bottom alignment

  cCtx.filter = 'contrast(1.03)';
  cCtx.drawImage(img, drawX, drawY, drawW, drawH);
  cCtx.filter = 'none';

  // Soft depth map: figure silhouette/head pushed forward, white paper background receded
  const depthW = 256;
  const depthH = Math.max(256, Math.round((depthW * texH) / texW));
  const depthCanvas = document.createElement('canvas');
  depthCanvas.width = depthW;
  depthCanvas.height = depthH;
  const dCtx = depthCanvas.getContext('2d')!;
  dCtx.drawImage(colorCanvas, 0, 0, depthW, depthH);
  const imgData = dCtx.getImageData(0, 0, depthW, depthH);
  const data = imgData.data;

  for (let y = 0; y < depthH; y++) {
    const ny = y / depthH;
    for (let x = 0; x < depthW; x++) {
      const nx = x / depthW;
      const idx = (y * depthW + x) * 4;
      const lum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;

      // Keep upper-right annotation callout ("ENGINEER" + leader line) flat on the paper plane
      const inCalloutZone = nx > 0.72 && ny < 0.62;
      const inkWeight = inCalloutZone
        ? 0
        : Math.min(1, Math.max(0, (0.94 - lum) * 1.35));

      const hx = (nx - 0.54) / 0.16;
      const hy = (ny - 0.28) / 0.15;
      const headBoost = Math.max(0, 1 - (hx * hx + hy * hy));

      const tx = (nx - 0.5) / 0.34;
      const ty = (ny - 0.56) / 0.32;
      const torsoBoost = Math.max(0, 1 - (tx * tx + ty * ty));

      const bottomFade = ny > 0.84 ? Math.max(0.35, 1 - (ny - 0.84) * 3.5) : 1;
      const figureFactor = Math.max(headBoost * 0.32, torsoBoost * 0.24) * bottomFade;

      const depthVal = Math.round(
        Math.min(255, Math.max(30, (0.18 + inkWeight * 0.52 + figureFactor) * 255))
      );
      data[idx] = depthVal;
      data[idx + 1] = depthVal;
      data[idx + 2] = depthVal;
      data[idx + 3] = 255;
    }
  }
  dCtx.putImageData(imgData, 0, 0);

  // Smooth depth transitions so displacement bends smoothly without tearing lines
  const blurredDepth = document.createElement('canvas');
  blurredDepth.width = depthW;
  blurredDepth.height = depthH;
  const bCtx = blurredDepth.getContext('2d')!;
  bCtx.filter = 'blur(10px)';
  bCtx.drawImage(depthCanvas, 0, 0);
  bCtx.filter = 'none';

  // Use NoColorSpace so ShaderMaterial texture2D() preserves sRGB paper & pencil tones 1:1 with <img>
  const colorTexture = new THREE.CanvasTexture(colorCanvas);
  colorTexture.colorSpace = THREE.NoColorSpace;
  colorTexture.minFilter = THREE.LinearFilter;
  colorTexture.magFilter = THREE.LinearFilter;
  colorTexture.generateMipmaps = false;
  colorTexture.wrapS = THREE.ClampToEdgeWrapping;
  colorTexture.wrapT = THREE.ClampToEdgeWrapping;

  const depthTexture = new THREE.CanvasTexture(blurredDepth);
  depthTexture.colorSpace = THREE.NoColorSpace;
  depthTexture.minFilter = THREE.LinearFilter;
  depthTexture.magFilter = THREE.LinearFilter;
  depthTexture.generateMipmaps = false;
  depthTexture.wrapS = THREE.ClampToEdgeWrapping;
  depthTexture.wrapT = THREE.ClampToEdgeWrapping;

  return { colorTexture, depthTexture };
}

export function PortraitDepthCanvas({
  src,
  alt,
  onImageError,
}: PortraitDepthCanvasProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    let disposed = false;
    let started = false;
    let cleanupEngine = () => {};

    const startEngine = () => {
      if (started || disposed) return;
      started = true;
      window.removeEventListener('pointermove', startEngine);
      window.removeEventListener('scroll', startEngine);

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          premultipliedAlpha: true,
          powerPreference: isSoftwareGl ? 'default' : 'low-power',
        });
      } catch {
        return;
      }

      renderer.toneMapping = THREE.NoToneMapping;
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = {
        uMap: { value: null as THREE.Texture | null },
        uDepth: { value: null as THREE.Texture | null },
        uOffset: { value: new THREE.Vector2(0, 0) },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });

      const geometry = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      let active = true;
      let ready = false;
      let firstDrawn = false;
      let frameId = 0;
      let idleTimer: number | undefined;
      let lastFrameTime = performance.now();
      let lastInputTime = performance.now();
      let scrollRatio = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));

      const pointer = new THREE.Vector2(0, 0);
      const currentOffset = new THREE.Vector2(0, 0);
      const targetOffset = new THREE.Vector2(0, 0);

      const syncSize = () => {
        if (disposed) return;
        const w = Math.max(1, wrap.clientWidth);
        const h = Math.max(1, wrap.clientHeight);
        renderer.setPixelRatio(
          isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
        );
        renderer.setSize(w, h, false);
        lastInputTime = performance.now();
        scheduleTick();
      };

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          idleTimer = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            idleTimer = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            idleTimer = window.setTimeout(cb, 80);
          }
        };
        idleTimer = window.setTimeout(poll, 5);
      };

      const tick = (now: number) => {
        frameId = 0;
        if (disposed || !ready) return;
        const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
        lastFrameTime = now;
        const t = now / 1000;

        targetOffset.set(
          0.012 * pointer.x + 0.0018 * Math.sin((t / 11) * Math.PI * 2),
          -(0.008 * pointer.y) + 0.014 * scrollRatio + 0.0012 * Math.cos((t / 7) * Math.PI * 2)
        );
        currentOffset.lerp(targetOffset, 1 - Math.exp(-5 * dt));
        uniforms.uOffset.value.copy(currentOffset);

        renderer.render(scene, camera);

        if (!firstDrawn) {
          firstDrawn = true;
          setLive(true);
        }

        if (active) {
          scheduleTick();
        }
      };

      function scheduleTick() {
        if (frameId || disposed || !active) return;
        if (isSoftwareGl) {
          if (idleTimer !== undefined) return;
          afterDraw(() => {
            idleTimer = undefined;
            if (!disposed && active) {
              frameId = requestAnimationFrame(tick);
            }
          });
          return;
        }

        if (performance.now() - lastInputTime > 2000) {
          if (idleTimer !== undefined) return;
          idleTimer = window.setTimeout(() => {
            idleTimer = undefined;
            if (!disposed && active) {
              frameId = requestAnimationFrame(tick);
            }
          }, 42);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (disposed) return;
        const { colorTexture, depthTexture } = buildPortraitTextures(
          img,
          wrap.clientWidth || 460,
          wrap.clientHeight || 613
        );
        uniforms.uMap.value = colorTexture;
        uniforms.uDepth.value = depthTexture;
        ready = true;
        syncSize();
        frameId = requestAnimationFrame(tick);
      };
      img.src = src;

      const resizeObs = new ResizeObserver(syncSize);
      resizeObs.observe(wrap);

      const onPointerMove = (e: PointerEvent) => {
        pointer.set(
          (e.clientX / window.innerWidth - 0.5) * 2,
          (e.clientY / window.innerHeight - 0.5) * 2
        );
        lastInputTime = performance.now();
        scheduleTick();
      };

      const onPointerLeave = () => {
        pointer.set(0, 0);
        lastInputTime = performance.now();
        scheduleTick();
      };

      const onScroll = () => {
        scrollRatio = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
        lastInputTime = performance.now();
        scheduleTick();
      };

      const onVisibility = () => {
        active = !document.hidden;
        if (active) {
          lastFrameTime = performance.now();
          scheduleTick();
        } else if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      };

      const io = new IntersectionObserver(([entry]) => {
        active = entry.isIntersecting && !document.hidden;
        if (active) {
          lastFrameTime = performance.now();
          scheduleTick();
        } else if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      });
      io.observe(wrap);

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);

      cleanupEngine = () => {
        resizeObs.disconnect();
        io.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        document.documentElement.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVisibility);
        if (frameId) cancelAnimationFrame(frameId);
        if (idleTimer !== undefined) clearTimeout(idleTimer);
        uniforms.uMap.value?.dispose();
        uniforms.uDepth.value?.dispose();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    };

    window.addEventListener('pointermove', startEngine, { passive: true });
    window.addEventListener('scroll', startEngine, { passive: true });

    return () => {
      disposed = true;
      window.removeEventListener('pointermove', startEngine);
      window.removeEventListener('scroll', startEngine);
      cleanupEngine();
    };
  }, [src]);

  return (
    <div
      ref={wrapRef}
      data-testid="portrait-stage"
      data-live={live ? 'true' : undefined}
      className="portrait-stage relative z-10 w-full h-full bg-[#ffffff] overflow-hidden shadow-2xl flex items-end justify-center"
    >
      <img
        src={src}
        alt={alt}
        onError={onImageError}
        className="portrait-img w-full h-full object-contain object-bottom contrast-[1.03] select-none"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="portrait-canvas absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
