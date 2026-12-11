"use client";
import { useRef, useState, type ReactNode } from "react";

const WA = "6285858777755";

export function BookingBar() {
  const [inD, setIn] = useState("");
  const [outD, setOut] = useState("");
  const [promo, setPromo] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello Bhuwana Ubud, I'd like to check rates.\nCheck-in: ${inD || "-"}\nCheck-out: ${outD || "-"}${promo ? `\nPromo code: ${promo}` : ""}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };
  const field = "w-full bg-transparent text-white placeholder-white/60 outline-none [color-scheme:dark] text-[17px]";
  const Cal = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="hidden shrink-0 text-[var(--gold-soft)] sm:block">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
  const Tag = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="hidden shrink-0 text-[var(--gold-soft)] sm:block">
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.3" />
    </svg>
  );
  const cell = "group flex items-center gap-3 rounded-[20px] px-3 py-2 sm:px-5 sm:py-3 transition-colors duration-500 hover:bg-white/10 focus-within:bg-white/12";
  return (
    <form id="book" onSubmit={submit}
      className="dock glass grid w-full grid-cols-2 items-center gap-1 rounded-[26px] p-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:rounded-full">
      <label className={cell}>
        <Cal />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[13px] uppercase tracking-[0.14em] text-white/70">Check-in</span>
          <input type="date" value={inD} onChange={(e) => setIn(e.target.value)} className={field} />
        </span>
      </label>
      <label className={`${cell} lg:border-l lg:border-white/20 lg:rounded-none`}>
        <Cal />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[13px] uppercase tracking-[0.14em] text-white/70">Check-out</span>
          <input type="date" value={outD} min={inD} onChange={(e) => setOut(e.target.value)} className={field} />
        </span>
      </label>
      <label className={`${cell} lg:border-l lg:border-white/20 lg:rounded-none`}>
        <Tag />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[13px] uppercase tracking-[0.14em] text-white/70">Promo Code</span>
          <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Optional" className={field} />
        </span>
      </label>
      <button className="dock-btn group relative flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-full bg-[var(--gold)] py-3 pl-5 pr-2 sm:pl-7 sm:pr-3 text-[17px] text-white shadow-[0_14px_34px_-12px_rgba(160,114,21,.9)] transition-[background-color,box-shadow] duration-500 hover:bg-[#8a610f] ">
        <span className="relative z-10">View Rates</span>
        <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full bg-white/20 transition-transform duration-500 group-hover:translate-x-1 group-hover:rotate-[-45deg]">→</span>
        <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(255,255,255,.35),transparent)] transition-transform duration-1000 group-hover:translate-x-full" />
      </button>
    </form>
  );
}

/** Pointer-driven 3D tilt, contained in its own box */
export function Tilt({ children, className = "", max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = "perspective(1200px) rotateY(0) rotateX(0)"; };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={className}
      style={{ transformStyle: "preserve-3d", transition: "transform .6s cubic-bezier(.22,1,.36,1)" }}>
      {children}
    </div>
  );
}

/** Tap-to-flip on touch devices (hover handles desktop) */
export function FlipCard({ front, back, className = "" }: { front: ReactNode; back: ReactNode; className?: string }) {
  const [f, setF] = useState(false);
  return (
    <div className={`flip ${f ? "is-flipped" : ""} ${className}`} onClick={() => { if (matchMedia("(hover: none)").matches) setF((v) => !v); }} tabIndex={0}>
      <div className="flip-inner rounded-[inherit]">
        <div className="flip-face">{front}</div>
        <div className="flip-face flip-back">{back}</div>
      </div>
    </div>
  );
}

export function Gallery({ images }: { images: string[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const rowA = images.slice(0, Math.ceil(images.length / 2));
  const rowB = images.slice(Math.ceil(images.length / 2));
  const Row = ({ list, offset, dir }: { list: string[]; offset: number; dir: 1 | -1 }) => (
    <div className="marquee group relative flex min-h-0 overflow-hidden">
      <div className="flex shrink-0 gap-[var(--gap)] pr-[var(--gap)] group-hover:[animation-play-state:paused]"
        style={{ animation: `marquee ${list.length * 7}s linear infinite`, animationDirection: dir === 1 ? "normal" : "reverse" }}>
        {[...list, ...list].map((src, i) => (
          <button key={i} onClick={() => setOpen((i % list.length) + offset)} aria-label="Open photo"
            className="liquid relative aspect-[3/2] h-full shrink-0 overflow-hidden rounded-[22px]">
            <img src={src} alt="Bhuwana Ubud Hotel" loading="lazy" className="img-cover" />
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <>
      <div className="grid min-h-0 grid-rows-2 gap-[var(--gap)]" style={{ height: "100%" }}>
        <Row list={rowA} offset={0} dir={1} />
        <Row list={rowB} offset={rowA.length} dir={-1} />
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[var(--blue-deep)]/92 p-4 backdrop-blur-md" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <img src={images[open]} alt="" className="max-h-[86vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
          <button className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-white/40 text-2xl text-white" aria-label="Close">×</button>
          <button className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/40 text-2xl text-white" aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }}>‹</button>
          <button className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/40 text-2xl text-white" aria-label="Next"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }}>›</button>
        </div>
      )}
    </>
  );
}
