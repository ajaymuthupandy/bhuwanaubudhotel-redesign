"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Every scroll-triggered animation on the page. Scrolling itself is native (compositor-threaded, never janks). */
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ScrollTrigger.config({ ignoreMobileResize: true });

    const headerH = () => (document.querySelector(".site-header") as HTMLElement)?.offsetHeight ?? 0;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id === "#" ? document.body : document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const top = id === "#home" || id === "#" ? 0 : (el as HTMLElement).getBoundingClientRect().top + window.scrollY - headerH();
      window.scrollTo({ top: Math.round(top), behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", id);
      window.dispatchEvent(new Event("nav-close"));
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      if (reduce) return;
      // hero dock: rises after the liquid iris opens, fields stagger in
      const dock = document.querySelector(".hero-dock");
      if (dock) {
        const tl = gsap.timeline({ delay: 1.3 });
        tl.from(dock, { y: 70, opacity: 0, scale: 0.94, filter: "blur(10px)", duration: 1.3, ease: "expo.out", clearProps: "filter" })
          .from(dock.querySelectorAll("label, .dock-btn"), { y: 24, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 }, "-=0.9");
      }
      // headline line reveal
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = el.querySelectorAll(".w > span");
        gsap.from(words, {
          yPercent: 110, rotate: 4, duration: 1.1, ease: "expo.out", stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      // fade-rise
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28, opacity: 0, duration: 0.9, ease: "power3.out", delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      // 3D image flip-in
      gsap.utils.toArray<HTMLElement>("[data-flip-in]").forEach((el, i) => {
        gsap.fromTo(el, { rotateY: -75, opacity: 0, transformPerspective: 1200, transformOrigin: "left center" }, {
          rotateY: 0, opacity: 1, duration: 1.3, ease: "expo.out", delay: (i % 4) * 0.08,
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-flip-x]").forEach((el, i) => {
        gsap.fromTo(el, { rotateX: 70, opacity: 0, transformPerspective: 1200, transformOrigin: "center bottom" }, {
          rotateX: 0, opacity: 1, duration: 1.2, ease: "expo.out", delay: (i % 6) * 0.07,
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        });
      });
      // clip reveal for images
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(18% 18% 18% 18% round 28px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.4, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      // inner parallax: image scales inside its own clipped frame, never leaves it
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6, scale: 1.14 }, {
          yPercent: 6, scale: 1.14, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      // scroll-scrubbed 3D tilt inside section
      gsap.utils.toArray<HTMLElement>("[data-tilt-scroll]").forEach((el) => {
        gsap.fromTo(el, { rotateX: 10, rotateY: -12, transformPerspective: 1400 }, {
          rotateX: -4, rotateY: 6, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      // counters
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: end, duration: 1.8, ease: "power2.out",
          onUpdate: () => { el.textContent = String(Math.round(o.v)); },
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      });
    });

    // active nav link
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        document.querySelectorAll(".nav-link").forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    // pause perpetual animations (hero zoom, gallery rows) while their section is off-screen
    const vis = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("offscreen", !e.isIntersecting)));
    sections.forEach((s) => vis.observe(s));

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      io.disconnect(); vis.disconnect(); ctx.revert();
    };
  }, []);

  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="liquid" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="1" seed="3" result="n">
          <animate attributeName="baseFrequency" dur="9s" values="0.012 0.02;0.02 0.012;0.012 0.02" repeatCount="indefinite" />
        </feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
