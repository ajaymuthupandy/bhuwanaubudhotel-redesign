import Header from "@/components/Header";
import { NAV } from "@/components/nav";
import HeroScenes from "@/components/HeroVariants";
import Motion from "@/components/Motion";
import { BookingBar, FlipCard, Gallery, Tilt } from "@/components/Interactive";

const I = (n: string) => `/img/m/${n}.webp`;
const FULL = (n: string, ar: number) => ({ src: `/img/${n}.webp`, ar });

function Split({ text, className = "", as: Tag = "h2" }: { text: string; className?: string; as?: "h1" | "h2" | "h3" }) {
  return (
    <Tag data-split className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="w inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span className="inline-block">{w}&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}

const HERO = [FULL("aerial-83", 1.511), FULL("aerial-8", 1.592), FULL("dscf9701", 1.5), FULL("aerial-36", 1.334), FULL("aerial-72", 1.5)];

const HERO_CARDS = [
  "aerial-28", "dscf0744", "aerial-65", "bu-48", "dscf9701", "aerial-67", "dscf0773", "bu-31", "aerial-17", "dscf9586", "250-resto-pic4", "aerial-1",
].map(I);

const ROOMS = [
  {
    name: "Deluxe Double Room",
    view: "Garden View",
    front: `/img/double-1.webp`,
    back: `/img/double-3.webp`,
    perks: ["King four-poster bed", "Private garden terrace", "Bathtub & rain shower", "Smart TV & minibar"],
  },
  {
    name: "Deluxe Twin Room",
    view: "Garden View",
    front: `/img/twin-1.webp`,
    back: `/img/twin-3.webp`,
    perks: ["Two single beds", "Private garden terrace", "Bathtub & rain shower", "Smart TV & minibar"],
  },
];

const FACILITIES = [
  { name: "Guest Rooms", front: I("dscf9772"), back: I("dscf9590"), line: "40 Deluxe Rooms in Balinese timber and stone." },
  { name: "Kedaton Spa", front: I("dscf0744"), back: I("dscf0765"), line: "Balinese rituals in carved wooden suites." },
  { name: "Restaurant", front: I("bu-26"), back: I("250-resto-pic4"), line: "Farm-to-table plates beside the pool." },
  { name: "Swimming Pool", front: I("dscf9701"), back: I("aerial-28"), line: "Lagoon pool with a sunken pool bar." },
  { name: "Yoga Hall", front: I("bu-31"), back: I("260-yoga-pic3"), line: "An open timber hall facing the rice fields." },
  { name: "Meeting Rooms", front: I("bu-35"), back: I("bu-30"), line: "Bright halls for retreats and events." },
];

const GALLERY = [
  "aerial-17", "dscf0773", "aerial-65", "bu-48", "dscf9555", "aerial-42", "dscf0783-2", "aerial-2",
  "bu-43", "aerial-67", "dscf9586", "250-resto-pic6", "aerial-57", "bu-39", "dscf0752", "aerial-5",
].map(I);

export default function Home() {
  return (
    <>
      <Motion />
      <Header />
      <main>
        {/* ---------------- HERO ---------------- */}
        <section id="home" className="frame !p-0 bg-[var(--blue-deep)] text-white">
          <HeroScenes full={HERO} medium={HERO_CARDS} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(180deg,transparent,rgba(0,30,45,.7))]" />
          <div className="pointer-events-none relative z-10 flex h-full items-end justify-center px-[var(--gutter)] pb-[clamp(14px,2vh,22px)]">
            <div className="hero-dock pointer-events-auto w-full max-w-[1120px]">
              <BookingBar />
            </div>
          </div>
        </section>

        {/* ---------------- STORY ---------------- */}
        <section id="story" className="frame bg-[var(--ivory)]">
          <div className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ background: "url(/img/bg.png) center/cover" }} />
          <div className="wrap relative grid h-full min-h-0 items-center gap-[clamp(24px,4vw,64px)] lg:grid-cols-[1fr_1.05fr]">
            <div className="flex flex-col gap-4">
              <Split text="Bhuwana Ubud Hotel & Farm" className="sc text-[clamp(34px,4vw,62px)] leading-[1.02] text-[var(--blue)]" />
              <p data-reveal className="max-w-[560px] text-[clamp(17px,1.3vw,20px)] text-[var(--ink)]/80">
                <em className="text-[var(--gold)]">Bhuwana</em> means Earth, <em className="text-[var(--gold)]">Ubud</em> means medicine — a holistic retreat
                offering comfort and wellbeing, delivered with warmth and sincerity.
              </p>
              <div className="grid grid-cols-3 gap-[var(--gap)]">
                {[
                  ["40", "Deluxe Rooms"],
                  ["6", "Facilities"],
                  ["24", "Hour Care"],
                ].map(([n, l]) => (
                  <div key={l} data-flip-x className="rounded-[22px] border border-[var(--blue)]/12 bg-white/70 px-4 py-3 shadow-[0_20px_40px_-30px_rgba(0,72,108,.6)]">
                    <div className="sc text-[clamp(34px,3.4vw,52px)] leading-none text-[var(--blue)]" data-count={n}>{n}</div>
                    <div className="mt-1 text-[15px] text-[var(--ink)]/70">{l}</div>
                  </div>
                ))}
              </div>
              <div data-reveal className="flex flex-wrap items-center gap-3">
                <a href="#rooms" className="btn btn-gold">Explore Rooms</a>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--blue)]/20 px-4 py-2 text-[15px] text-[var(--blue)]">
                  <img decoding="async" src="/img/logo-icon-blue.png" alt="" className="h-5 w-5" /> Supports Sustainable Tourism
                </span>
              </div>
            </div>
            <div className="relative hidden h-full min-h-0 lg:block" style={{ perspective: "1600px" }}>
              <div data-tilt-scroll className="relative mx-auto h-[90%] my-[2.5%]" style={{ transformStyle: "preserve-3d" }}>
                <Tilt className="absolute inset-y-[4%] left-0 right-[22%] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgba(0,43,65,.7)]">
                  <div data-clip className="liquid relative h-full w-full overflow-hidden rounded-[32px]">
                    <img decoding="async" src={I("aerial-1")} alt="Bhuwana Ubud from above" className="img-cover" data-parallax />
                  </div>
                </Tilt>
                <div className="absolute bottom-0 right-0 h-[56%] w-[36%] overflow-hidden rounded-[28px] border-[6px] border-[var(--ivory)] shadow-2xl" style={{ transform: "translateZ(40px)" }}>
                  <div className="liquid h-full w-full"><img decoding="async" src={I("bu-50")} alt="Bhuwana Ubud entrance" className="img-cover" /></div>
                </div>
                <div className="absolute right-[6%] top-0 h-[34%] w-[28%] overflow-hidden rounded-[24px] border-[6px] border-[var(--ivory)] shadow-xl" style={{ transform: "translateZ(24px)" }}>
                  <div className="liquid h-full w-full"><img decoding="async" src={I("aerial-28")} alt="Pool from above" className="img-cover" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- ROOMS ---------------- */}
        <section id="rooms" className="frame bg-[var(--blue)] text-white">
          <div className="wrap grid h-full min-h-0 gap-[var(--gap)] lg:grid-cols-[0.8fr_1fr_1fr]">
            <div className="flex flex-col justify-between gap-5 py-2">
              <div className="flex flex-col gap-4">
                <Split text="Deluxe Rooms" className="sc text-[clamp(38px,4.4vw,68px)] leading-[1]" />
                <p data-reveal className="max-w-[380px] text-[18px] text-white/80">
                  Traditional Balinese architecture, contemporary fittings and rich finishes. Hover a room to turn it over.
                </p>
              </div>
              <div data-flip-in className="liquid relative hidden min-h-0 flex-1 overflow-hidden rounded-[26px] lg:block">
                <img decoding="async" src={I("dscf5415-1000x667")} alt="Deluxe bathroom with bathtub" className="img-cover absolute inset-0" />
              </div>
              <a href="#home" className="btn btn-gold self-start">Check Availability</a>
            </div>
            {ROOMS.map((r) => (
              <div key={r.name} data-flip-in className="min-h-[440px] lg:min-h-0">
                <FlipCard
                  className="h-full rounded-[30px]"
                  front={
                    <div className="relative h-full">
                      <img decoding="async" src={r.front} alt={r.name} className="img-cover" />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,30,45,.8))]" />
                      <div className="glass-lite absolute inset-x-4 bottom-4 flex items-end justify-between rounded-[22px] p-5">
                        <div>
                          <h3 className="sc text-[clamp(24px,2vw,32px)] leading-tight">{r.name}</h3>
                          <p className="text-[16px] italic text-white/85">{r.view}</p>
                        </div>
                        <span className="grid h-11 w-11 place-items-center rounded-full border border-white/50 text-xl">↻</span>
                      </div>
                    </div>
                  }
                  back={
                    <div className="relative h-full">
                      <img decoding="async" src={r.back} alt="" className="img-cover" />
                      <div className="absolute inset-0 bg-[var(--blue-deep)]/72" />
                      <div className="relative flex h-full flex-col justify-end gap-4 p-7">
                        <h3 className="sc text-[clamp(26px,2.2vw,36px)] leading-tight">{r.name}</h3>
                        <ul className="grid gap-2 text-[17px]">
                          {r.perks.map((p) => (
                            <li key={p} className="flex items-center gap-3"><span className="h-px w-5 bg-[var(--gold-soft)]" />{p}</li>
                          ))}
                        </ul>
                        <a href="#home" className="btn btn-gold self-start">Book this room</a>
                      </div>
                    </div>
                  }
                />
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- FACILITIES ---------------- */}
        <section id="facilities" className="frame bg-[var(--cream)]">
          <div className="wrap grid h-full min-h-0 grid-rows-[auto_1fr] gap-[var(--gap)]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Split text="Facilities" className="sc text-[clamp(38px,4.4vw,68px)] leading-none text-[var(--blue)]" />
              <p data-reveal className="max-w-[460px] text-[18px] text-[var(--ink)]/75">Spa, yoga, pool and a farm kitchen — all within the garden.</p>
            </div>
            <div className="grid min-h-0 grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
              {FACILITIES.map((f) => (
                <div key={f.name} data-flip-x className="h-[300px] lg:h-auto lg:min-h-0">
                  <FlipCard
                    className="h-full rounded-[26px]"
                    front={
                      <div className="relative h-full">
                        <img decoding="async" src={f.front} alt={f.name} className="img-cover" />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(0,30,45,.7))]" />
                        <h3 className="sc absolute bottom-5 left-6 text-[clamp(24px,2vw,32px)] text-white">{f.name}</h3>
                      </div>
                    }
                    back={
                      <div className="relative h-full text-white">
                        <img decoding="async" src={f.back} alt="" className="img-cover" />
                        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(0,72,108,.88),rgba(0,43,65,.6))]" />
                        <div className="relative flex h-full flex-col justify-end gap-2 p-6">
                          <h3 className="sc text-[clamp(24px,2vw,32px)]">{f.name}</h3>
                          <p className="text-[17px] text-white/90">{f.line}</p>
                        </div>
                      </div>
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- EXPERIENCES ---------------- */}
        <section id="experiences" className="frame bg-[var(--ivory)]">
          <div className="wrap grid h-full min-h-0 gap-[var(--gap)] lg:grid-cols-12 lg:grid-rows-2">
            <div className="flex flex-col justify-center gap-4 rounded-[28px] bg-[var(--blue)] p-7 text-white lg:col-span-4">
              <Split text="Life on the Farm" className="sc text-[clamp(34px,3.6vw,56px)] leading-[1.02]" />
              <p data-reveal className="text-[18px] text-white/85">Eco gardening, herbal cookery, morning yoga and free shuttles into Ubud, day and night.</p>
              <a data-reveal href="#contact" className="btn btn-gold self-start">Plan your stay</a>
            </div>
            {[
              { src: I("aerial-65"), t: "Floating Breakfast", c: "lg:col-span-5" },
              { src: I("dscf9586"), t: "Garden Terraces", c: "lg:col-span-3" },
              { src: I("dscf9555"), t: "Poolside Dining", c: "lg:col-span-3" },
              { src: I("aerial-67"), t: "Poolside Yoga", c: "lg:col-span-3" },
              { src: I("aerial-83"), t: "Rice Field Walks", c: "lg:col-span-6" },
            ].map((x) => (
              <figure key={x.t} data-flip-in className={`liquid group relative h-[260px] overflow-hidden rounded-[28px] lg:h-auto lg:min-h-0 ${x.c}`}>
                <img decoding="async" src={x.src} alt={x.t} className="img-cover absolute inset-0" />
                <figcaption className="glass-lite absolute bottom-4 left-4 rounded-full px-5 py-2 text-[17px] text-white">{x.t}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ---------------- GALLERY + REVIEW ---------------- */}
        <section id="gallery" className="frame bg-[var(--blue-deep)] text-white">
          <div className="grid h-full min-h-0 grid-rows-[auto_1fr_auto] gap-[var(--gap)]">
            <div className="wrap flex flex-wrap items-end justify-between gap-4">
              <Split text="Gallery" className="sc text-[clamp(38px,4.4vw,68px)] leading-none" />
              <p data-reveal className="text-[18px] text-white/70">Tap any photo to open it.</p>
            </div>
            <div className="min-h-0 px-[var(--gutter)]">
              <Gallery images={GALLERY} />
            </div>
            <div className="wrap grid items-center gap-[var(--gap)] lg:grid-cols-[1.3fr_1fr]">
              <blockquote data-reveal className="glass-dark rounded-[24px] p-5 text-[17px] leading-relaxed">
                <p className="italic text-white/90">“By far the best of them all. Quiet, beautiful grounds and pool, lovely food, delightful staff and a free shuttle every day and night. We will definitely go back.”</p>
                <footer className="mt-2 flex items-center gap-3 text-[16px] text-[var(--gold-soft)]">★★★★★ <span className="text-white/80">Sharon Jackson</span></footer>
              </blockquote>
              <div data-reveal className="overflow-hidden rounded-[24px] bg-white p-3">
                <img decoding="async" src={I("awards")} alt="Bhuwana Ubud awards" className="w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT (last) ---------------- */}
        <section id="contact" className="frame last-frame bg-[var(--cream)]">
          <div className="wrap grid h-full min-h-0 gap-[var(--gap)] lg:grid-cols-[1fr_1.15fr]">
            <div className="flex flex-col justify-start gap-5 lg:justify-center">
              <Split text="Stay With Us" className="sc text-[clamp(38px,4.4vw,64px)] leading-none text-[var(--blue)]" />
              <div data-reveal className="grid gap-2 text-[18px]">
                <p>Jl. Pengosekan, Br Kumbuh, Mas, Ubud, Bali 80571</p>
                <p><a className="hover:text-[var(--gold)]" href="tel:+62361971915">+62 361 971 915</a> · <a className="hover:text-[var(--gold)]" href="mailto:info@bhuwanaubudhotel.com">info@bhuwanaubudhotel.com</a></p>
              </div>
              <div data-reveal className="flex flex-wrap gap-3">
                <a className="btn btn-gold" href="https://wa.me/6285858777755" target="_blank" rel="noopener">WhatsApp Us</a>
                <a className="btn btn-ghost text-[var(--blue)]" href="tel:+62361971915">Call the Hotel</a>
              </div>
              <div className="hidden min-h-0 flex-1 grid-cols-2 gap-[var(--gap)] lg:grid">
                <div data-flip-in className="liquid relative overflow-hidden rounded-[24px]"><img decoding="async" src={I("bu-48")} alt="Bhuwana Ubud lobby" className="img-cover absolute inset-0" /></div>
                <div data-flip-in className="liquid relative overflow-hidden rounded-[24px]"><img decoding="async" src={I("aerial-36")} alt="Sunrise over the hotel" className="img-cover absolute inset-0" /></div>
              </div>
            </div>
            <div data-clip className="relative min-h-[300px] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(0,43,65,.6)] lg:min-h-0">
              <iframe
                title="Bhuwana Ubud Hotel map"
                src="https://www.google.com/maps?q=Bhuwana+Ubud+Hotel,+Jl.+Pengosekan,+Mas,+Ubud,+Bali&output=embed"
                className="absolute inset-0 h-full w-full border-0 grayscale-[.3]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="site-footer bg-[var(--blue-deep)] text-white">
        <div className="wrap flex flex-col gap-4 py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <a href="#home" aria-label="Bhuwana Ubud — home"><img decoding="async" src="/img/logo-bhuwna-white.png" alt="Bhuwana Ubud" className="h-auto w-[190px]" /></a>
            <nav className="flex flex-wrap gap-x-7 gap-y-2" aria-label="Footer">
              {NAV.map(([l, h]) => (
                <a key={h} href={h} className="text-[var(--nav-size)] text-white/85 transition-colors hover:text-[var(--gold-soft)]">{l}</a>
              ))}
            </nav>
            <a href="#home" className="btn btn-gold self-start !py-[.6em] lg:self-auto">Book Now</a>
          </div>
          <div className="flex flex-col gap-2 border-t border-white/12 pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-x-7 gap-y-1 text-[var(--nav-size)] text-white/85">
              <a href="tel:+62361971915" className="hover:text-[var(--gold-soft)]">+62 361 971 915</a>
              <a href="https://wa.me/6285858777755" target="_blank" rel="noopener" className="hover:text-[var(--gold-soft)]">WhatsApp +62 858 5877 7755</a>
              <a href="mailto:info@bhuwanaubudhotel.com" className="hover:text-[var(--gold-soft)]">info@bhuwanaubudhotel.com</a>
            </div>
            <p className="text-[14px] text-white/55">© 2026 Bhuwana Ubud. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <FooterHeight />
    </>
  );
}

function FooterHeight() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){var f=document.querySelector('.site-footer');if(!f)return;var s=function(){document.documentElement.style.setProperty('--footer-h',f.offsetHeight+'px')};s();new ResizeObserver(s).observe(f);})();`,
      }}
    />
  );
}
