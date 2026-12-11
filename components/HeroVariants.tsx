"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Img = { src: string; ar: number };

/** rAF loop that runs only while `active` and the element is on screen */
function useLoop(ref: React.RefObject<HTMLElement | null>, active: boolean, frame: (dt: number) => void) {
  const f = useRef(frame);
  f.current = frame;
  useEffect(() => {
    const el = ref.current;
    if (!el || !active) return;
    let raf = 0, last = performance.now(), on = true;
    const tick = (t: number) => {
      const dt = Math.min(48, t - last) / 16.667; // 1 = one 60fps frame
      last = t;
      f.current(dt);
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [ref, active]);
}

/** eased pointer position, -0.5..0.5 */
function usePointer(ref: React.RefObject<HTMLElement | null>) {
  const p = useRef({ tx: 0, ty: 0, x: 0, y: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      p.current.tx = (e.clientX - r.left) / r.width - 0.5;
      p.current.ty = (e.clientY - r.top) / r.height - 0.5;
    };
    const leave = () => { p.current.tx = 0; p.current.ty = 0; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, [ref]);
  return p;
}

const RING_STEP_MS = 2300;

/** Only the current and previous background are ever in the DOM (two decoded images, not fourteen). */
function Crossfade({ src }: { src: string }) {
  const [layers, setLayers] = useState([{ src, id: 0 }]);
  useEffect(() => {
    setLayers((l) => (l[l.length - 1].src === src ? l : [l[l.length - 1], { src, id: l[l.length - 1].id + 1 }]));
  }, [src]);
  return (
    <>
      {layers.map((l, i) => (
        <img key={l.id} src={l.src} alt="" decoding="async" className={`img-cover absolute inset-0${i > 0 ? " xfade-in" : ""}`} />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* RING — cards arrive one by one, then each photo turns to the front   */
/* ------------------------------------------------------------------ */
function Ring({ images, active, cycle, onInteract }: { images: string[]; active: boolean; cycle: number; onInteract: () => void }) {
  const N = images.length;
  const step = 360 / N;
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const shades = useRef<(HTMLDivElement | null)[]>([]);
  const ptr = usePointer(stage);
  const st = useRef({ angle: 0, target: 0, vel: 0, drag: false, lastX: 0, moved: 0, R: 500, idle: 0, k: 0 });
  const [front, setFront] = useState(0);
  const frontRef = useRef(0);

  useEffect(() => {
    const size = () => {
      const w = stage.current!.clientWidth, h = stage.current!.clientHeight;
      const pw = Math.min(w * (w < 640 ? 0.56 : 0.24), h * 0.42);
      const R = pw / 2 / Math.tan(Math.PI / N) + pw * 0.12;
      st.current.R = R;
      ring.current!.style.setProperty("--pw", `${pw}px`);
      ring.current!.style.setProperty("--R", `${R}px`);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage.current!);
    return () => ro.disconnect();
  }, [N]);

  // each time the ring scene starts: wait for the cards to arrive, then step from the current photo
  useEffect(() => {
    if (active) st.current.idle = -1600 / 16.667;
  }, [active, cycle]);

  useLoop(stage, active, (dt) => {
    const s = st.current, p = ptr.current;
    p.x += (p.tx - p.x) * 0.06 * dt; p.y += (p.ty - p.y) * 0.06 * dt;
    if (!s.drag) {
      if (Math.abs(s.vel) > 0.02) { // momentum after a drag
        s.angle += s.vel * dt; s.vel *= Math.pow(0.94, dt);
        if (Math.abs(s.vel) <= 0.02) { s.k = Math.round(-s.angle / step); s.target = -s.k * step; s.idle = 0; }
      } else {
        s.idle += dt;
        if (s.idle > RING_STEP_MS / 16.667) { s.k += 1; s.target = -s.k * step; s.idle = 0; }
        s.angle += (s.target - s.angle) * 0.065 * dt;
      }
    }
    ring.current!.style.transform = `translateZ(${-s.R}px) rotateX(${(-p.y * 10 - 4).toFixed(2)}deg) rotateY(${(s.angle + p.x * 14).toFixed(2)}deg)`;
    const f = ((Math.round(-s.angle / step) % N) + N) % N;
    if (f !== frontRef.current) { frontRef.current = f; setFront(f); }
    for (let i = 0; i < N; i++) {
      const a = ((i * step + s.angle) * Math.PI) / 180;
      const sh = shades.current[i];
      if (sh) sh.style.opacity = (0.75 - ((Math.cos(a) + 1) / 2) * 0.75).toFixed(3);
    }
  });

  const down = (e: React.PointerEvent) => {
    const s = st.current;
    s.drag = true; s.lastX = e.clientX; s.moved = 0; s.vel = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    onInteract();
  };
  const move = (e: React.PointerEvent) => {
    const s = st.current;
    if (!s.drag) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX; s.moved += Math.abs(dx);
    s.angle += dx * 0.22; s.vel = dx * 0.22;
  };
  const up = () => {
    const s = st.current;
    if (!s.drag) return;
    s.drag = false;
    if (Math.abs(s.vel) <= 0.02) { s.k = Math.round(-s.angle / step); s.target = -s.k * step; s.idle = 0; }
  };
  const goTo = (i: number) => {
    const s = st.current;
    if (s.moved > 6) return;
    let k = i;
    while (-k * step - s.angle > 180) k += N;
    while (-k * step - s.angle < -180) k -= N;
    s.k = k; s.target = -k * step; s.vel = 0; s.idle = 0;
    onInteract();
  };

  return (
    <div ref={stage} className="absolute inset-0 touch-pan-y select-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ cursor: "grab" }}>
      <Crossfade src={images[front].replace("/img/m/", "/img/")} />
      <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_40%,rgba(0,43,65,.45),rgba(0,43,65,.88))]" />
      <div className="absolute inset-0" style={{ perspective: "1500px", perspectiveOrigin: "50% 36%" }}>
        <div ref={ring} className="absolute left-1/2 top-[39%] h-0 w-0" style={{ transformStyle: "preserve-3d" }}>
          {images.map((src, i) => {
            // arrival order: front card first, then outward left/right
            const off = Math.min(i, N - i);
            return (
              <button
                key={src}
                onClick={() => goTo(i)}
                aria-label={`Show photo ${i + 1}`}
                className="ring-card absolute"
                style={{ transform: `rotateY(${i * step}deg) translateZ(var(--R))` } as CSSProperties}
              >
                <span key={cycle} className="ring-in absolute inset-0 overflow-hidden rounded-[22px]" style={{ animationDelay: `${off * 160 + 150}ms` }}>
                  <img src={src} alt="" draggable={false} className="img-cover pointer-events-none" />
                  <span ref={(el) => { shades.current[i] = el as HTMLDivElement | null; }} className="pointer-events-none absolute inset-0 bg-[var(--blue-deep)]" />
                  <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.28),transparent_40%)]" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DEPTH — photos fly in one by one and drift toward you; mouse steers  */
/* ------------------------------------------------------------------ */
const SLOTS = [
  [-0.34, -0.18], [0.3, -0.24], [-0.06, 0.1], [0.36, 0.1], [-0.38, 0.12], [0.08, -0.3],
  [-0.22, -0.02], [0.2, 0.02], [-0.3, -0.3], [0.38, -0.04], [0.02, -0.12], [-0.12, -0.2],
];
function Depth({ images, bgImages, active, cycle }: { images: string[]; bgImages: string[]; active: boolean; cycle: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const ptr = usePointer(stage);
  const t = useRef({ travel: 0, elapsed: 0 });
  const dims = useRef({ w: 1440, h: 800 });
  const [bg, setBg] = useState(0);
  const N = images.length;
  const GAP = 420, L = N * GAP;

  useEffect(() => {
    const size = () => { dims.current = { w: stage.current!.clientWidth, h: stage.current!.clientHeight }; };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage.current!);
    return () => ro.disconnect();
  }, []);

  // restart the one-by-one arrival each time this scene starts
  useEffect(() => {
    if (active) { t.current.elapsed = 0; setBg((b) => (b + 1) % bgImages.length); }
  }, [active, cycle, bgImages.length]);

  useLoop(stage, active, (dt) => {
    const p = ptr.current, { w, h } = dims.current, T = t.current;
    p.x += (p.tx - p.x) * 0.05 * dt; p.y += (p.ty - p.y) * 0.05 * dt;
    T.travel += 2.2 * dt;
    T.elapsed += dt * 16.667;
    world.current!.style.transform = `rotateY(${(p.x * 16).toFixed(2)}deg) rotateX(${(-p.y * 10).toFixed(2)}deg)`;
    for (let i = 0; i < N; i++) {
      const c = cards.current[i];
      if (!c) continue;
      const zBase = ((i * GAP + T.travel) % L) - L + 420;
      let z = zBase;
      // arrival: card i flies in from deep space, one after another
      const a = Math.min(1, Math.max(0, (T.elapsed - i * 260) / 1100));
      const ease = 1 - Math.pow(1 - a, 3);
      z -= (1 - ease) * 1400;
      const [sx, sy] = SLOTS[i % SLOTS.length];
      const fadeIn = Math.min(1, (zBase + L - 420) / 900);
      const fadeOut = Math.min(1, Math.max(0, (400 - z) / 260));
      const o = ease * Math.max(0, fadeIn) * fadeOut;
      c.style.transform = `translate3d(${(sx * w).toFixed(1)}px, ${(sy * h).toFixed(1)}px, ${z.toFixed(1)}px)`;
      c.style.opacity = o.toFixed(3);
      c.style.pointerEvents = o > 0.4 ? "auto" : "none";
    }
  });

  return (
    <div ref={stage} className="absolute inset-0 overflow-hidden bg-[var(--blue-deep)]">
      <div className="absolute inset-0 opacity-55"><Crossfade src={bgImages[bg]} /></div>
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_45%,rgba(0,43,65,.15),rgba(0,43,65,.85))]" />
      <div className="absolute inset-0" style={{ perspective: "900px" }}>
        <div ref={world} className="absolute left-1/2 top-[40%] h-0 w-0" style={{ transformStyle: "preserve-3d" }}>
          {images.map((src, i) => (
            <button
              key={src}
              ref={(el) => { cards.current[i] = el; }}
              onClick={() => setBg(i % bgImages.length)}
              aria-label={`Show photo ${i + 1}`}
              className="depth-card absolute overflow-hidden rounded-[18px]"
              style={{ opacity: 0 }}
            >
              <img src={src} alt="" className="img-cover transition-transform duration-700 hover:scale-110" draggable={false} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero: Ring and Depth play in turn, crossfading                       */
/* ------------------------------------------------------------------ */
const SCENE_MS = [9 * RING_STEP_MS + 1800, 15000]; // ring: every photo once; depth: ~15s

export default function HeroScenes({ full, medium }: { full: Img[]; medium: string[] }) {
  const [scene, setScene] = useState(0);
  const [cycle, setCycle] = useState(0);
  const timer = useRef(0);

  const schedule = useCallback((ms: number) => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setScene((s) => 1 - s);
      setCycle((c) => c + 1);
    }, ms);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    schedule(SCENE_MS[scene]);
    return () => clearTimeout(timer.current);
  }, [scene, schedule]);

  // someone is playing with the ring: give them time before switching scenes
  const hold = useCallback(() => schedule(12000), [schedule]);

  return (
    <>
      <div className="absolute inset-0 transition-[opacity,transform] duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)]"
        aria-hidden={scene !== 0} style={{ opacity: scene === 0 ? 1 : 0, transform: scene === 0 ? "none" : "scale(.96)", pointerEvents: scene === 0 ? "auto" : "none", visibility: scene === 0 ? "visible" : "hidden", transitionProperty: "opacity, transform, visibility", transitionDelay: scene === 0 ? "0s" : "0s, 0s, 1.4s" }}>
        <Ring images={medium.slice(0, 9)} active={scene === 0} cycle={cycle} onInteract={hold} />
      </div>
      <div className="absolute inset-0 transition-[opacity,transform] duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)]"
        aria-hidden={scene !== 1} style={{ opacity: scene === 1 ? 1 : 0, transform: scene === 1 ? "none" : "scale(.96)", pointerEvents: scene === 1 ? "auto" : "none", visibility: scene === 1 ? "visible" : "hidden", transitionProperty: "opacity, transform, visibility", transitionDelay: scene === 1 ? "0s" : "0s, 0s, 1.4s" }}>
        <Depth images={medium} bgImages={full.map((f) => f.src)} active={scene === 1} cycle={cycle} />
      </div>
    </>
  );
}
