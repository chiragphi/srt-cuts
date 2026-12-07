"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Emblem from "@/components/soon/Emblem";
import { BOOKING_URL, HANDLE, INSTAGRAM_URL, TIKTOK_URL } from "./links";

const STYLES = ["Tapers", "Fades", "Short & buzz", "Modern mullets", "Scissor work", "Lineups"];

/* ── Icons ─────────────────────────────────────────────────────────
   Hand-drawn at a light 1.5 stroke so they sit with the type instead of
   shouting over it.                                                    */

function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}

function InstagramGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 0 1-5.2 1.74 2.9 2.9 0 0 1 2.31-4.64c.3 0 .58.04.86.13V9.4a6.33 6.33 0 0 0-.86-.05A6.34 6.34 0 0 0 5 22.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.45a4.85 4.85 0 0 1-1.04-.05z" />
    </svg>
  );
}

/** Pill CTA with its arrow nested in its own circle. */
function BookButton({ label = "Book a cut", size = "md" }: { label?: string; size?: "md" | "lg" | "sm" }) {
  return (
    <a className={`ln-btn ln-btn--${size}`} href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
      <span>{label}</span>
      <span className="ln-btn-orb">
        <Arrow size={size === "sm" ? 13 : 16} />
      </span>
    </a>
  );
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Landing() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroPhotoRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  // Reveal sections as they scroll in. One observer, each element unobserved
  // once shown so nothing re-animates on the way back up.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The nav firms up once the hero top leaves the screen. A sentinel and an
  // observer instead of a scroll listener, so scrolling stays off the main thread.
  useEffect(() => {
    const el = topRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The hero photo leans toward the cursor, eased in a rAF loop that only
  // runs while there is distance left to cover. Mouse only.
  useEffect(() => {
    const el = heroPhotoRef.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `perspective(1200px) rotateY(${(cx * 6).toFixed(2)}deg) rotateX(${(-cy * 6).toFixed(2)}deg)`;
      raf = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ln" ref={rootRef}>
      <div className="ln-atmos" aria-hidden>
        <div className="ln-glow ln-glow--a" />
        <div className="ln-glow ln-glow--b" />
      </div>
      <div className="ln-grain" aria-hidden />

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <header className={`ln-nav${scrolled ? " is-solid" : ""}`}>
        <a className="ln-brand" href="#top" aria-label="SRT Cuts, back to top">
          <span className="ln-brand-mark">
            <Emblem uid="nav" plain />
          </span>
          <span className="ln-brand-name">SRT Cuts</span>
        </a>
        <nav className="ln-links" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#follow">Follow</a>
          <a href="#visit">Visit</a>
        </nav>
        <BookButton label="Book" size="sm" />
      </header>

      <main id="top">
        <div ref={topRef} className="ln-sentinel" aria-hidden />

        {/* ── Hero ──────────────────────────────────────────────── */}
        <section className="ln-hero">
          <div className="ln-hero-web" aria-hidden>
            <Emblem uid="web" plain />
          </div>

          <div className="ln-hero-copy">
            <p className="ln-eyebrow ln-in" style={{ "--d": 0 } as React.CSSProperties}>
              <span className="ln-dot" /> Now booking · Savant Barbershop
            </p>
            <h1 className="ln-h1">
              <span className="ln-line">
                <span className="ln-in" style={{ "--d": 1 } as React.CSSProperties}>Sharp cuts.</span>
              </span>
              <span className="ln-line">
                <em className="ln-in" style={{ "--d": 2 } as React.CSSProperties}>Clean lines.</em>
              </span>
            </h1>
            <p className="ln-lede ln-in" style={{ "--d": 3 } as React.CSSProperties}>
              Licensed barber out of Herriman, Utah. Tapers, fades, mullets and scissor work, now cutting at
              Savant Barbershop in South Jordan&rsquo;s District.
            </p>
            <div className="ln-hero-actions ln-in" style={{ "--d": 4 } as React.CSSProperties}>
              <BookButton size="lg" />
              <div className="ln-socials-mini">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="SRT Cuts on Instagram">
                  <InstagramGlyph size={19} />
                </a>
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="SRT Cuts on TikTok">
                  <TikTokGlyph size={17} />
                </a>
                <span className="ln-handle">{HANDLE}</span>
              </div>
            </div>
          </div>

          <div className="ln-hero-photo ln-in" style={{ "--d": 2 } as React.CSSProperties}>
            <div className="ln-tilt" ref={heroPhotoRef}>
              <div className="ln-bezel ln-bezel--photo">
                <div className="ln-bezel-core">
                  <Image
                    src="/hero-neon.jpg"
                    alt="SRT at the chair under pink neon, setting up his clippers"
                    width={1600}
                    height={2400}
                    sizes="(max-width: 860px) 88vw, 440px"
                    preload
                  />
                </div>
              </div>
              <div className="ln-tag">
                <span className="ln-tag-k">Chair</span>
                <span className="ln-tag-v">South Jordan, UT</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Styles marquee ────────────────────────────────────── */}
        <div className="ln-marquee" id="work" aria-label="Styles">
          <div className="ln-marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined}>
                {STYLES.map((s) => (
                  <li key={s}>
                    {s}
                    <span className="ln-star" aria-hidden>
                      ✦
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* ── Follow ────────────────────────────────────────────── */}
        <section className="ln-section" id="follow">
          <div className="ln-head" data-reveal>
            <p className="ln-kicker">Follow the work</p>
            <h2 className="ln-h2">
              Every cut ends up <em>online.</em>
            </h2>
            <p className="ln-sub">Fresh cuts, before-and-afters and open spots, posted as they happen.</p>
          </div>

          <div className="ln-follow">
            <a className="ln-card ln-card--ig" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" data-reveal>
              <div className="ln-bezel">
                <div className="ln-bezel-core ln-card-core">
                  <div className="ln-card-top">
                    <span className="ln-card-icon">
                      <InstagramGlyph size={26} />
                    </span>
                    <span className="ln-card-orb">
                      <Arrow size={18} />
                    </span>
                  </div>
                  <div>
                    <p className="ln-card-platform">Instagram</p>
                    <p className="ln-card-handle">{HANDLE}</p>
                    <p className="ln-card-note">Finished cuts, highlights by style, and DMs for questions.</p>
                  </div>
                </div>
              </div>
            </a>

            <a className="ln-card ln-card--tt" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" data-reveal style={{ "--rd": "90ms" } as React.CSSProperties}>
              <div className="ln-bezel">
                <div className="ln-bezel-core ln-card-core">
                  <div className="ln-card-top">
                    <span className="ln-card-icon">
                      <TikTokGlyph size={24} />
                    </span>
                    <span className="ln-card-orb">
                      <Arrow size={18} />
                    </span>
                  </div>
                  <div>
                    <p className="ln-card-platform">TikTok</p>
                    <p className="ln-card-handle">{HANDLE}</p>
                    <p className="ln-card-note">Cuts in motion, start to finish.</p>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* ── Visit ─────────────────────────────────────────────── */}
        <section className="ln-section ln-visit" id="visit">
          <div className="ln-visit-photo" data-reveal>
            <div className="ln-bezel ln-bezel--photo">
              <div className="ln-bezel-core">
                <Image
                  src="/barber.jpg"
                  alt="SRT doing scissor work on a client"
                  width={1005}
                  height={1005}
                  sizes="(max-width: 860px) 88vw, 480px"
                />
              </div>
            </div>
          </div>

          <div className="ln-visit-copy">
            <div className="ln-head ln-head--left" data-reveal>
              <p className="ln-kicker">How it works</p>
              <h2 className="ln-h2">
                Three steps to <em>fresh.</em>
              </h2>
            </div>

            <ol className="ln-steps">
              <li data-reveal>
                <span className="ln-step-n">01</span>
                <div>
                  <p className="ln-step-t">Book online</p>
                  <p className="ln-step-d">Pick a service and a time on the Savant booking page. Takes about a minute.</p>
                </div>
              </li>
              <li data-reveal style={{ "--rd": "70ms" } as React.CSSProperties}>
                <span className="ln-step-n">02</span>
                <div>
                  <p className="ln-step-t">Pull up</p>
                  <p className="ln-step-d">Savant Barbershop, in the District, South Jordan. Show up a few minutes early.</p>
                </div>
              </li>
              <li data-reveal style={{ "--rd": "140ms" } as React.CSSProperties}>
                <span className="ln-step-n">03</span>
                <div>
                  <p className="ln-step-t">Walk out fresh</p>
                  <p className="ln-step-d">
                    Questions first? Send a DM on{" "}
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                      Instagram
                    </a>
                    .
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* ── Closing CTA ───────────────────────────────────────── */}
        <section className="ln-final" data-reveal>
          <div className="ln-bezel ln-bezel--final">
            <div className="ln-bezel-core ln-final-core">
              <div className="ln-final-web" aria-hidden>
                <Emblem uid="final" plain />
              </div>
              <p className="ln-kicker">Open chair</p>
              <h2 className="ln-h2 ln-h2--xl">
                Your next cut is <em>one tap</em> away.
              </h2>
              <BookButton size="lg" />
            </div>
          </div>
        </section>
      </main>

      <footer className="ln-foot">
        <span>SRT Cuts · Herriman, Utah</span>
        <span className="ln-foot-links">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book
          </a>
        </span>
      </footer>
    </div>
  );
}
