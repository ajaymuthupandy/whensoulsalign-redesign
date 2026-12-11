"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, type MutableRefObject } from "react";

type Props = {
  images: string[];
  /** helix: endless rising spiral. ring: flat circle (use with target to bring one to the front). */
  mode?: "helix" | "ring";
  /** degrees between neighbouring cards */
  step?: number;
  /** spiral radius, fraction of the container width */
  radius?: number;
  /** card width, fraction of the container width */
  cardW?: number;
  /** card height / width */
  ratio?: number;
  /** helix only: total rise, fraction of the container height */
  rise?: number;
  /** auto travel, cards per second (0 = still) */
  speed?: number;
  /** ring: index brought to the front */
  target?: number;
  /** stage tilt in degrees (rotateX) */
  tilt?: number;
  className?: string;
  /** extra travel in cards, driven from outside (e.g. scroll) */
  turnRef?: MutableRefObject<number>;
  /** fade cards crossing the centre line, front or back (0..1) */
  frontFade?: number;
  /** cap the radius at this fraction of the box height */
  radiusH?: number;
  /** perspective distance in px */
  persp?: number;
  /** cap card height at this fraction of the box height (after perspective) */
  fitH?: number;
  /** card size multiplier on narrow screens */
  mobileScale?: number;
  alts?: string[];
  onPick?: (i: number) => void;
};

const PERSP = 1600;
const wrap = (t: number, n: number) => ((((t + n / 2) % n) + n) % n) - n / 2;

export default function Spiral({
  images, mode = "helix", step = 30, radius = 0.34, cardW = 0.3, ratio = 1.3, rise = 1.2,
  speed = 0.18, target, tilt = -8, className = "", mobileScale = 1.5, turnRef, frontFade = 0, radiusH, fitH, persp = PERSP, alts, onPick,
}: Props) {
  const box = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const shades = useRef<(HTMLSpanElement | null)[]>([]);
  const cfg = useRef({ target, speed, onPick, turnRef });
  cfg.current = { target, speed, onPick, turnRef };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const n = images.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = el.clientWidth, H = el.clientHeight;
    const ro = new ResizeObserver(() => { W = el.clientWidth; H = el.clientHeight; layoutSize(); });
    ro.observe(el);
    const k = () => (W < 600 ? mobileScale : 1);
    const cardWidth = () => {
      let w = W * cardW * k();
      if (fitH) {
        const R0 = W * radius * (W < 600 ? Math.min(1.2, mobileScale) : 1);
        w = Math.min(w, (H * fitH) / ratio / (persp / (persp - R0)));
      }
      return w;
    };
    function layoutSize() {
      const w = cardWidth(), h = w * ratio;
      cards.current.forEach((c) => {
        if (!c) return;
        c.style.width = `${w}px`;
        c.style.height = `${h}px`;
        c.style.margin = `${-h / 2}px 0 0 ${-w / 2}px`;
      });
    }
    layoutSize();

    let p = cfg.current.target ?? 0;
    let auto = 0;
    let settled = false;
    let visible = true;
    let drag = 0, dragging = false, lastX = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; };
    const move = (e: PointerEvent) => { if (!dragging) return; drag += (e.clientX - lastX) / (W * 0.18); lastX = e.clientX; };
    const up = () => { dragging = false; };
    if (cfg.current.target === undefined) {
      el.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    }

    let last = performance.now(), raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      const { target: tg, speed: sp } = cfg.current;
      if (tg !== undefined) {
        const diff = wrap(tg - p, n);
        if (Math.abs(diff) < 0.0005 && settled) return;
        settled = Math.abs(diff) < 0.0005;
        p += diff * Math.min(1, dt * 4.5);
      } else {
        const v = (window as unknown as { lenis?: { velocity?: number } }).lenis?.velocity ?? 0;
        auto += (reduce ? 0 : dt * sp) + v * 0.002 - drag * 0.5;
        drag *= 0.5;
        p = auto + (cfg.current.turnRef?.current ?? 0);
      }
      let R = W * radius * (W < 600 ? Math.min(1.2, mobileScale) : 1);
      if (radiusH) R = Math.min(R, H * radiusH);
      const cardH = cardWidth() * ratio;
      // keep the whole helix inside its box: subtract the perspective-enlarged card and the tilt drop of front cards
      const front = persp / (persp - R);
      const tiltDrop = Math.abs(Math.sin((tilt * Math.PI) / 180)) * R * front;
      const riseStep = Math.max(0, H * rise - cardH * front - tiltDrop * 2) / n;
      for (let i = 0; i < n; i++) {
        const c = cards.current[i];
        if (!c) continue;
        const t = wrap(i - p, n);
        const a = t * step;
        const rad = (a * Math.PI) / 180;
        const x = Math.sin(rad) * R;
        const z = Math.cos(rad) * R;
        const y = mode === "helix" ? -t * riseStep : 0;
        const depth = (Math.cos(rad) + 1) / 2;
        const fade = mode === "helix" ? Math.max(0, Math.min(1, (n / 2 - Math.abs(t)) / 0.8)) : 1;
        c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${a.toFixed(2)}deg)`;
        // frontFade: hide cards crossing the centre line (front or back), e.g. behind a heading
        const ff = frontFade ? 1 - frontFade * (1 - Math.max(0, Math.min(1, (Math.abs(Math.sin(rad)) - 0.28) / 0.3))) : 1;
        c.style.opacity = (fade * ff).toFixed(3);
        const s = shades.current[i];
        if (s) s.style.opacity = ((1 - depth) * 0.78).toFixed(3);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [images.length, mode, step, radius, cardW, ratio, rise, mobileScale, tilt, frontFade, radiusH, fitH, persp]);

  return (
    <div ref={box} className={`spiral ${className}`} style={{ perspective: `${persp}px` }}>
      <div className="spiral-stage" style={{ transform: `rotateX(${tilt}deg)` }}>
        {images.map((src, i) => (
          <div
            key={src + i}
            ref={(r) => { cards.current[i] = r; }}
            className={`spiral-card${target === undefined ? " two-sided" : ""}`}
            onClick={onPick ? () => cfg.current.onPick?.(i) : undefined}
          >
            <img decoding="async" src={src} alt={alts?.[i] ?? ""} loading={i < 4 ? "eager" : "lazy"} draggable={false} />
            <span ref={(r) => { shades.current[i] = r; }} className="spiral-shade" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Flat nautilus: cards wind inward along a traced spiral; the whole spiral turns with scroll while cards stay upright. */
export function Nautilus({ images, className = "" }: { images: string[]; className?: string }) {
  const n = images.length;
  const pts = images.map((_, i) => {
    const ang = ((180 + i * 48) * Math.PI) / 180;
    const r = 40 * Math.pow(0.83, i);
    return { x: 55 + Math.cos(ang) * r, y: 58 + Math.sin(ang) * r * 1.25, size: 30 * Math.pow(0.86, i) };
  });
  // finer path for the gold guide line (continues inward past the last card)
  const path: string[] = [];
  for (let k = 0; k <= (n + 3) * 8; k++) {
    const i = k / 8;
    const ang = ((180 + i * 48) * Math.PI) / 180;
    const r = 40 * Math.pow(0.83, i);
    path.push(`${k ? "L" : "M"}${(55 + Math.cos(ang) * r).toFixed(2)} ${(58 + Math.sin(ang) * r * 1.25).toFixed(2)}`);
  }
  return (
    <div className={`nautilus ${className}`} aria-hidden>
      <div className="naut-spin">
        <svg className="naut-line" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={path.join(" ")} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        {images.map((src, i) => (
          <div
            key={src + i}
            className="naut-card"
            style={{ width: `${pts[i].size.toFixed(2)}%`, left: `${pts[i].x.toFixed(2)}%`, top: `${pts[i].y.toFixed(2)}%`, zIndex: n - i }}
          >
            <img decoding="async" src={src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
