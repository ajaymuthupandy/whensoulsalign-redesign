"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Spiral, { Nautilus } from "./Spiral";

gsap.registerPlugin(ScrollTrigger);

const BOOK = "https://calendly.com/jasmin-niedan-martinez/clarity-call";
const WA =
  "https://api.whatsapp.com/send?phone=491621802327&text=Hey!%20I%20found%20your%20contact%20through%20your%20website%20and%20would%20like%20to%20get%20more%20information.";
const IG = "https://www.instagram.com/jasmin.niedan.martinez";
const MAIL = "mailto:info@whensoulsalign.com";

const NAV = [
  ["home", "Home"],
  ["about", "About"],
  ["offerings", "Offerings"],
  ["mentorship", "Mentorship"],
  ["stories", "Stories"],
  ["journal", "Journal"],
  ["contact", "Contact"],
] as const;

/* ---------- icons ---------- */
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const Spark = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" opacity=".35" /><path d="M12 7 9 12l3 5 3-5-3-5Z" /></svg>
);
const Tri = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 5h18l-9 15L3 5Z" /><circle cx="12" cy="9" r="1.3" fill="currentColor" /></svg>
);
const IgIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z" /><path d="M9 9.5c.3 2 2.5 4.3 4.6 4.6l1-1.1 1.6.8c-.2 1-1 1.7-2 1.7C11 15.5 8.5 13 8.5 10c0-1 .7-1.8 1.7-2l.8 1.6-1 .9Z" /></svg>
);

/* ---------- data ---------- */
const QUESTIONS = [
  "Felt deep down you're meant for something more?",
  "Achieved success, but it didn't feel as good as expected?",
  "Felt like you're wearing a mask, even with those closest?",
  "Sensed untapped potential, but not sure how to reach it?",
  "Felt stuck in an endless self-improvement loop?",
  "Have everything you wanted, yet something's missing?",
];

const OFFERS = [
  { t: "1:1 Mentorship", img: "/img/m/img1861.webp", d: "Deep, personal guidance to realign your life with your soul." },
  { t: "Breathwork", img: "/img/m/img0241.webp", d: "Integrative rebirthing breathwork to release, reset and renew." },
  { t: "Kundalini Yoga", img: "/img/m/img0448.webp", d: "Live online, in-person and private classes to awaken your energy." },
  { t: "Sacred Offerings", img: "/img/m/img3213.webp", d: "Divine Touch, Conscious Creation and Quantum Shifts." },
  { t: "Ayurveda", img: "/img/m/dsc06477.webp", d: "Ancient wisdom to bring body, mind and soul into balance." },
];

const GAINS = [
  "Rediscover what makes your heart race and eyes sparkle",
  "Uncover the unique gifts you're meant to share",
  "Break free from “shoulds” and choose your own path",
  "Tune into your inner wisdom",
  "Build confidence from truly knowing yourself",
  "Make yourself the priority, guilt-free",
];

const PROGRAMS = [
  { g: "Mentorship", t: "Activation Session", d: "One powerful session to unlock clarity.", img: "/img/jasmin-11.webp" },
  { g: "Mentorship", t: "Life Transformation", d: "Redesign your life from the inside out.", img: "/img/dsc08771.webp" },
  { g: "Mentorship", t: "Laser Focused", d: "One goal. Full focus. Real breakthrough.", img: "/img/jasmin-5.webp" },
  { g: "Mentorship", t: "Holistic Health", d: "Heal body, mind and soul as one.", img: "/img/img0653.webp" },
  { g: "Mentorship", t: "Sparring Partner", d: "An honest ally for your biggest moves.", img: "/img/jasmin-6.webp" },
  { g: "Sacred Offerings", t: "Divine Touch", d: "Energetic healing through sacred touch.", img: "/img/img2155.webp" },
  { g: "Sacred Offerings", t: "Conscious Creation", d: "Create your life with intention.", img: "/img/wa-0917.webp" },
  { g: "Sacred Offerings", t: "Quantum Shifts", d: "Shift into your next reality.", img: "/img/jasmin-2.webp" },
];

const STORIES = [
  { n: "Rebecca", img: "/img/m/t-rebecca.webp", q: "Powerful AF — I'm obsessed! She creates an incredibly safe space with zero judgment, allowing you to be your true self." },
  { n: "Julien", img: "/img/m/t-julien.webp", q: "I spoke with her like I never spoke before. Everything that came from her is peace and love." },
  { n: "Mia", img: "/img/m/t-mia.webp", q: "Jasmin is a natural healer who holds the most sacred space of unconditional love and transformation." },
  { n: "Inna", img: "/img/m/t-inna.webp", q: "After the classes I feel so much feminine energy rise — this is Jasmin's magic." },
  { n: "Rafael", img: "/img/m/t-rafael.webp", q: "Clear, simple instruction and beautiful energy. A calming, supportive, safe space to practise." },
  { n: "Irina", img: "/img/m/t-irina.webp", q: "It moved so much in me. I felt so blissful and connected. It's life-changing!" },
];

const HELIX = [
  "/img/m/hero.webp", "/img/m/jasmin-10.webp", "/img/m/dsc08771.webp", "/img/m/jasmin-11.webp", "/img/m/dsc09069.webp",
  "/img/m/moi.webp", "/img/m/jasmin-5.webp", "/img/m/img0740.webp", "/img/m/jasmin-2.webp", "/img/m/wa-0917.webp",
];
const ORBIT = [
  "/img/m/img1861.webp", "/img/m/img0448.webp", "/img/m/img3213.webp", "/img/m/dsc06477.webp", "/img/m/img2155.webp",
  "/img/m/jasmin2-9.webp", "/img/m/blog-1.webp", "/img/m/blog-2.webp", "/img/m/two-2.webp", "/img/m/ig-1.webp",
  "/img/m/jasmin-10.webp", "/img/m/dsc08771.webp", "/img/m/moi.webp", "/img/m/img0740.webp",
];
const NAUT = ["/img/m/jasmin-17.webp", "/img/m/dsc09069.webp", "/img/m/img0740.webp", "/img/m/jasmin-11.webp", "/img/m/moi.webp", "/img/m/img0241.webp", "/img/m/jasmin-10.webp", "/img/m/img0448.webp", "/img/m/two-2.webp", "/img/m/dsc08771.webp"];

const POSTS = [
  { c: "p1", img: "/img/m/blog-1.webp", t: "Kundalini Yoga: Awakening to Your True Nature", d: "Sep 5, 2025" },
  { c: "p2", img: "/img/m/blog-2.webp", t: "The day I started dancing for ME", d: "Jul 30, 2025" },
  { c: "p3", img: "/img/m/blog-3.webp", t: "The gift of being uniquely you", d: "Jun 16, 2025" },
];

/* ---------- helpers ---------- */
function Split({ text, cls = "ch" }: { text: string; cls?: string }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className={cls}>
          {c === " " ? " " : c}
        </span>
      ))}
    </>
  );
}

function useTilt<T extends HTMLElement>(max = 10) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { rotateY: x * max, rotateX: -y * max, duration: 0.6, ease: "power3.out", transformPerspective: 900 });
    };
    const leave = () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "power3.out" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);
  return ref;
}

/* ---------- strip flip (venetian) ---------- */
const STRIPS = 7;
function StripFlip({ src, label }: { src: string; label: string }) {
  const [faces, setFaces] = useState<[string, string]>([src, src]);
  const [turned, setTurned] = useState(false);
  const shown = useRef(src);
  useEffect(() => {
    if (src === shown.current) return;
    shown.current = src;
    // put new image on the hidden face, then turn
    setFaces((f) => (turned ? [src, f[1]] : [f[0], src]));
    const id = requestAnimationFrame(() => setTurned((t) => !t));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);
  return (
    <div className="strips rv">
      {Array.from({ length: STRIPS }).map((_, i) => {
        const pos = `${(i / (STRIPS - 1)) * 100}% 50%`;
        const style = (u: string) => ({
          backgroundImage: `url(${u})`,
          backgroundSize: `${STRIPS * 100}% 100%`,
          backgroundPosition: pos,
        });
        return (
          <div key={i} className={`strip${turned ? " turn" : ""}`} style={{ transitionDelay: `${i * 70}ms` }}>
            <div className="sf a" style={style(faces[0])} />
            <div className="sf b" style={style(faces[1])} />
          </div>
        );
      })}
      <div className="strips-cap">{label}</div>
    </div>
  );
}

/* ---------- main ---------- */
export default function Site() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [sent, setSent] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const heroTurn = useRef(0);
  const freebieTilt = useTilt<HTMLDivElement>(6);

  /* smooth scroll + scroll triggers */
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: !reduce });
    lenisRef.current = lenis;
    (window as unknown as { lenis: Lenis }).lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      if (reduce) return;
      // hero intro
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero h1 .ch", { yPercent: 110, rotateX: -80, opacity: 0, duration: 1.1, stagger: 0.035 })
        .from(".hero .hero-fade", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.8")
        .from(".hero .spiral", { opacity: 0, scale: 0.85, duration: 1.6 }, 0.1);

      // hero holds while the spiral makes one full 360deg turn (HELIX.length cards), then releases to the next section
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 600px)", () => {
        ScrollTrigger.create({
          trigger: ".hero", start: () => `top top+=${headerH()}`, end: "+=100%", pin: true, pinSpacing: true, scrub: true,
          onUpdate: (self) => { heroTurn.current = self.progress * HELIX.length; },
        });
      });
      mm.add("(max-width: 1023px), (max-height: 599px)", () => {
        ScrollTrigger.create({
          trigger: ".hero", start: "top top", end: "bottom top",
          onUpdate: (self) => { heroTurn.current = self.progress * HELIX.length; },
        });
      });

      // reveal on entry
      gsap.utils.toArray<HTMLElement>("main > section:not(.hero) .rv").forEach((el) => {
        gsap.from(el, { y: 34, opacity: 0, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 96%", once: true } });
      });

      // flip-in offering cards (rotateX deal)
      gsap.from(".offer-grid .flip", {
        rotateX: -75, opacity: 0, y: 40, transformOrigin: "50% 100%", duration: 1.1, ease: "expo.out", stagger: 0.1,
        scrollTrigger: { trigger: ".offer-grid", start: "top 80%", once: true },
      });

      // question list stagger
      gsap.from(".qlist li", { x: 30, opacity: 0, duration: 0.5, stagger: 0.04, ease: "power3.out", scrollTrigger: { trigger: ".qlist", start: "top 96%", once: true } });
      gsap.from(".gain", { rotateY: 70, opacity: 0, transformOrigin: "0 50%", duration: 0.9, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: ".gains", start: "top 96%", once: true } });

      // in-frame parallax (images move inside their clipped frame)
      gsap.utils.toArray<HTMLElement>(".pframe img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // nautilus spiral turns with scroll, cards stay upright
      gsap.fromTo(".naut-spin", { "--rot": "-12deg" }, { "--rot": "12deg", ease: "none", scrollTrigger: { trigger: ".nautilus", start: "top bottom", end: "bottom top", scrub: 1 } });

      // quote band: bg parallax + word light-up + side card flips
      gsap.fromTo(".band .bg img", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".band .w", { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".band", start: "top 70%", end: "center 45%", scrub: true } });

      // journal posts deal-in flip
      gsap.from(".post, .freebie, .ig a", { rotateY: -40, opacity: 0, transformOrigin: "0 50%", duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".journal", start: "top 75%", once: true } });
    });

    // active nav
    const secs = NAV.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secs.forEach((s) => io.observe(s));

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    // hash on load
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) requestAnimationFrame(() => lenis.scrollTo(el.getBoundingClientRect().top + window.scrollY - headerH(), { immediate: true }));
    }

    return () => {
      io.disconnect();
      window.removeEventListener("load", refresh);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    const el = document.getElementById(id);
    if (!el) return;
    const y = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - headerH();
    if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <header className="hdr">
        <div className="wrap">
          <a href="#home" onClick={go("home")} className="brand" aria-label="When Souls Align — home">
            <img decoding="async" src="/img/logo-gold.png" alt="When Souls Align logo" width={108} height={108} />
            <span>WHEN SOULS ALIGN</span>
          </a>
          <nav className="nav" aria-label="Main">
            {NAV.map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={go(id)} className={active === id ? "on" : ""}>
                {l}
              </a>
            ))}
          </nav>
          <a className="btn solid" href={BOOK} target="_blank" rel="noopener noreferrer">
            Book now
          </a>
          <button className={`burger${menu ? " open" : ""}`} aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <i /><i /><i />
          </button>
        </div>
      </header>
      <div className={`drawer${menu ? " open" : ""}`} aria-hidden={!menu}>
        {NAV.map(([id, l]) => (
          <a key={id} href={`#${id}`} onClick={go(id)} tabIndex={menu ? 0 : -1}>
            {l}
          </a>
        ))}
        <a className="btn solid" href={BOOK} target="_blank" rel="noopener noreferrer" tabIndex={menu ? 0 : -1}>
          Book your free call
        </a>
      </div>

      <main>
        {/* HERO */}
        <section id="home" className="hero frame tone-1">
          <div className="wrap">
            <div className="hero-copy">
              <h1 aria-label="Break Free, Be You">
                <span className="ln foil" aria-hidden><Split text="Break" /></span>
                <span className="ln foil" aria-hidden><Split text="Free" /></span>
                <span className="ln outline" aria-hidden><Split text="Be You" /></span>
              </h1>
              <p className="lead hero-fade" style={{ maxWidth: 520 }}>
                You so deeply deserve to live your best life and love who you are.
              </p>
              <p className="tag hero-fade">EMBODIMENT + MINDFULNESS + ALIGNMENT</p>
              <div className="hero-ctas hero-fade">
                <a className="btn solid" href={BOOK} target="_blank" rel="noopener noreferrer">
                  Book your free call <Arrow />
                </a>
                <a className="btn" href="#offerings" onClick={go("offerings")}>
                  Explore offerings
                </a>
              </div>
            </div>
            <div className="hero-spiral" aria-hidden>
              <Spiral images={HELIX} mode="helix" step={360 / HELIX.length} radius={0.46} cardW={0.27} ratio={2.1} rise={1} speed={0.05} tilt={-6} mobileScale={1.25} fitH={0.9} turnRef={heroTurn} />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="about frame tone-2">
          <div className="wrap">
            <div className="about-media">
              <div className="pframe rv"><img decoding="async" src="/img/moi.webp" alt="Jasmin holding a leaf in the jungle" loading="lazy" /></div>
              <div className="pframe rv"><img decoding="async" src="/img/img0740.webp" alt="Sunset swim in the ocean" loading="lazy" /></div>
              <div className="pframe rv"><img decoding="async" src="/img/jasmin2-9.webp" alt="Jasmin by the river" loading="lazy" /></div>
            </div>
            <div className="about-copy">
              <h2 className="h-xl rv">
                Do you feel stuck in a life that looks perfect outside, <span className="foil">but leaves you empty within?</span>
              </h2>
              <ul className="qlist">
                {QUESTIONS.map((q) => (
                  <li key={q}><Tri />{q}</li>
                ))}
              </ul>
              <p className="note rv">If you&apos;re thinking “That&apos;s me!”, take a deep breath.</p>
              <div className="rv">
                <a className="btn solid" href={BOOK} target="_blank" rel="noopener noreferrer">Book your free call <Arrow /></a>
              </div>
            </div>
          </div>
        </section>

        {/* OFFERINGS — hover Y-flip cards */}
        <section id="offerings" className="offer frame tone-1">
          <div className="wrap">
            <div className="offer-head">
              <h2 className="h-xl rv">
                It takes commitment. The reward? <span className="foil">Coming home to yourself.</span>
              </h2>
              <a className="btn rv" href="#mentorship" onClick={go("mentorship")}>All programs <Arrow /></a>
            </div>
            <div className="offer-grid">
              {OFFERS.map((o) => (
                <div
                  key={o.t}
                  className="flip"
                  tabIndex={0}
                  onClick={(e) => e.currentTarget.classList.toggle("is-flipped")}
                >
                  <div className="flip-inner">
                    <div className="face front">
                      <img decoding="async" src={o.img} alt={o.t} loading="lazy" />
                      <h3>{o.t}</h3>
                    </div>
                    <div className="face back">
                      <img decoding="async" className="mark" src="/img/logo-gold.png" alt="" />
                      <div style={{ display: "grid", gap: 12 }}>
                        <h3>{o.t}</h3>
                        <p>{o.d}</p>
                      </div>
                      <a href={BOOK} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                        Book a call <Arrow />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRANSFORM — nautilus spiral */}
        <section id="transform" className="trans frame tone-2">
          <div className="wrap">
            <Nautilus images={NAUT} />
            <div className="trans-copy">
              <h2 className="h-xl rv">
                Here&apos;s the exciting part — <span className="foil">it doesn&apos;t have to stay this way.</span>
              </h2>
              <p className="picture rv">
                Picture this: your body <b>pulsing with vitality</b>, your mind <b>clear and inspired</b>, your soul <b>full of purpose</b>.
              </p>
              <div className="gains">
                {GAINS.map((g) => (
                  <div className="gain" key={g}><Spark /><div>{g}</div></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Programs />

        {/* QUOTE BAND */}
        <section id="align" className="band frame">
          <div className="bg" aria-hidden><img decoding="async" src="/img/water-texture.webp" alt="" loading="lazy" /></div>
          <div className="wrap">
            <div className="orbit" aria-hidden>
              <Spiral images={ORBIT} mode="ring" step={360 / 14} radius={0.4} cardW={0.075} ratio={1.3} speed={0.12} tilt={-12} frontFade={0.9} persp={3000} />
            </div>
            <blockquote>
              <img decoding="async" src="/img/logo-gold.png" alt="" />
              <p className="big foil">
                {"When Souls Align in harmony the potential is infinite.".split(" ").map((w, i) => (
                  <span key={i}><span className="w">{w}</span>{" "}</span>
                ))}
              </p>
              <p className="sub">Life&apos;s ups and downs may test you, but they don&apos;t define you — your inner glow does.</p>
            </blockquote>
          </div>
        </section>

        <Stories />

        {/* JOURNAL — bento */}
        <section id="journal" className="journal frame tone-1">
          <div className="wrap">
            {POSTS.map((p) => (
              <article className={`post ${p.c}`} key={p.t}>
                <img decoding="async" src={p.img} alt="" loading="lazy" />
                <div className="pc">
                  <h3>{p.t}</h3>
                  <time>{p.d}</time>
                </div>
              </article>
            ))}
            <div className="freebie" ref={freebieTilt}>
              <h2>Free goodies, <span className="foil">just for you</span></h2>
              <p>Tools and tips for more ease, love, clarity and connection. Join the inner circle.</p>
              {sent ? (
                <p style={{ color: "var(--gold)" }}>Thank you — welcome to the inner circle.</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  <input type="email" required placeholder="Your email" aria-label="Email" />
                  <button className="btn solid" type="submit">Join</button>
                </form>
              )}
            </div>
            <div className="ig">
              {["/img/m/ig-1.webp", "/img/m/ig-2.webp", "/img/m/ig-3.webp", "/img/m/ig-4.webp"].map((s) => (
                <a key={s} href={IG} target="_blank" rel="noopener noreferrer" aria-label="Instagram post">
                  <img decoding="async" src={s} alt="" loading="lazy" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT (last) */}
        <section id="contact" className="contact frame tone-2 last">
          <div className="wrap">
            <div className="contact-copy">
              <h2 className="h-xl rv">
                Let&apos;s have a heart-to-heart about <span className="foil">where you dream of going.</span>
              </h2>
              <p className="lead rv">A free clarity call — no pressure, just you and what your soul is asking for.</p>
              <div className="row rv">
                <a className="btn solid" href={BOOK} target="_blank" rel="noopener noreferrer">Book a free call <Arrow /></a>
                <a className="btn" href={WA} target="_blank" rel="noopener noreferrer"><WaIcon /> WhatsApp</a>
                <a className="btn" href={MAIL}><MailIcon /> Email</a>
              </div>
              <div className="reach rv">
                <a href={MAIL}><MailIcon /><span>Email</span><b>info@<wbr />whensoulsalign.com</b></a>
                <a href={WA} target="_blank" rel="noopener noreferrer"><WaIcon /><span>WhatsApp</span><b>+49 162 180 2327</b></a>
                <a href={IG} target="_blank" rel="noopener noreferrer"><IgIcon /><span>Instagram</span><b>@jasmin.<wbr />niedan.<wbr />martinez</b></a>
              </div>
            </div>
            <div className="pframe rv"><img decoding="async" src="/img/jasmin-17.webp" alt="Jasmin with a torch at sunset" loading="lazy" /></div>
            <div className="pframe rv"><img decoding="async" src="/img/hero.webp" alt="Jasmin in golden light" loading="lazy" /></div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-brand">
            <img decoding="async" src="/img/logo-gold.png" alt="When Souls Align" width={148} height={148} />
            <p>
              <b>WHEN SOULS ALIGN</b>© 2026 When Souls Align. All rights reserved.
            </p>
          </div>
          <nav className="foot-nav" aria-label="Footer">
            {NAV.slice(1).map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={go(id)}>{l}</a>
            ))}
          </nav>
          <div className="social">
            <a href={IG} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IgIcon /></a>
            <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WaIcon /></a>
            <a href={MAIL} aria-label="Email"><MailIcon /></a>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ---------- isolated stateful sections (their timers re-render only themselves) ---------- */
function Programs() {
  const [prog, setProg] = useState(0);
  const touched = useRef(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    let onScreen = false;
    const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    const id = setInterval(() => {
      if (!touched.current && onScreen) setProg((p) => (p + 1) % PROGRAMS.length);
    }, 4200);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);
  const pick = (i: number) => { touched.current = true; setProg(i); };
  /* MENTORSHIP — venetian strip flip */
  return (
  <section id="mentorship" ref={ref} className="prog frame tone-1">
    <div className="wrap">
      <div className="prog-list">
        <h2 className="h-lg rv">
          Choose your <span className="foil">path to alignment</span>
        </h2>
        {(["Mentorship", "Sacred Offerings"] as const).map((g) => (
          <div className="prog-group rv" key={g}>
            <span>{g}</span>
            {PROGRAMS.map((p, i) =>
              p.g !== g ? null : (
                <button
                  key={p.t}
                  className={`prog-item${prog === i ? " on" : ""}`}
                  onMouseEnter={() => pick(i)}
                  onFocus={() => pick(i)}
                  onClick={() => pick(i)}
                >
                  <span>
                    <strong>{p.t}</strong>
                    <small>{p.d}</small>
                  </span>
                  <Arrow />
                </button>
              )
            )}
          </div>
        ))}
      </div>
      <StripFlip src={PROGRAMS[prog].img} label={PROGRAMS[prog].t} />
    </div>
  </section>
  );
}

const STORY_IMGS = STORIES.map((x) => x.img);
const STORY_ALTS = STORIES.map((x) => x.n);

function Stories() {
  const [story, setStory] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const onScreen = useRef(false);
  const showStory = useCallback((i: number) => setStory((i + STORIES.length) % STORIES.length), []);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (onScreen.current = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const id = setTimeout(() => { if (onScreen.current) showStory(story + 1); }, 6500);
    return () => clearTimeout(id);
  }, [story, showStory]);
  /* STORIES — portrait ring */
  return (
  <section id="stories" ref={ref} className="stories frame tone-2">
    <div className="wrap">
      <div className="ring-wrap">
        <Spiral
          images={STORY_IMGS}
          alts={STORY_ALTS}
          mode="ring"
          step={60}
          radius={0.5}
          cardW={0.6}
          ratio={1.7}
          fitH={0.9}
          mobileScale={1.25}
          target={story}
          tilt={0}
          onPick={showStory}
        />
      </div>
      <div className="story">
        <h2 className="h-lg rv">Kind words from <span className="foil">aligned souls</span></h2>
        <p className="q" key={story} style={{ animation: "none" }}>
          “{STORIES[story].q}”
        </p>
        <p className="who">{STORIES[story].n}</p>
        <div className="thumbs">
          {STORIES.map((s, i) => (
            <button key={s.n} className={i === story ? "on" : ""} onClick={() => showStory(i)} aria-label={`Show ${s.n}`}>
              <img decoding="async" src={s.img} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <div className="story-nav">
          <button className="round" aria-label="Previous" onClick={() => showStory(story - 1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <button className="round" aria-label="Next" onClick={() => showStory(story + 1)}><Arrow /></button>
        </div>
      </div>
    </div>
  </section>
  );
}

function headerH() {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
  return parseFloat(v) || 76;
}
