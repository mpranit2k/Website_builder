import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./index.css";
import HeroShader, { PlantCanvas } from "./components/HeroShader";

gsap.registerPlugin(ScrollTrigger);

function IconChip({ children, label }) {
  return (
    <span className="icon-chip" role="img" aria-label={label}>
      {children}
    </span>
  );
}

function Nav() {
  return (
    <header className="nav">
      <a className="nav-brand" href="#top" aria-label="Bloom home">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/></svg>
        <span>bloom</span>
      </a>
      <button type="button" className="liquid-glass nav-menu">
        <span className="nav-menu-label">Menu</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </button>
    </header>
  );
}

function HeroCenter() {
  return (
    <div className="hero-center">
      <img src="/logo.png" alt="Bloom" width="80" height="80" className="hero-logo rounded-2xl" />
      <h1 className="hero-title">
        Innovating the spirit of <em>bloom</em> AI
      </h1>
      <p className="hero-sub">
        Tell Bloom what you want to grow. It sketches the garden, the arrangement, the structure. Then you make it real.
      </p>
      <div className="hero-actions">
        <a href="#cta" className="liquid-glass-strong hero-cta btn-press">
          <span>Explore Now</span>
          <IconChip label="Download">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </IconChip>
        </a>
      </div>
      <ul className="hero-pills" aria-label="Bloom features">
        <li>
          <a className="liquid-glass pill" href="#gallery">
            Artistic Gallery
          </a>
        </li>
        <li>
          <a className="liquid-glass pill" href="#generation">
            AI Generation
          </a>
        </li>
        <li>
          <a className="liquid-glass pill" href="#structures">
            3D Structures
          </a>
        </li>
      </ul>
    </div>
  );
}

function HeroQuote() {
  return (
    <blockquote className="hero-quote">
      <span className="quote-label">Visionary Design</span>
      <p className="quote-text">
        &ldquo;We imagined a realm with <span className="font-serif">no ending</span>.&rdquo;
      </p>
      <footer className="quote-author">
        <span className="quote-line" aria-hidden="true"></span>
        <span>Marcus Aurelio</span>
        <span className="quote-line" aria-hidden="true"></span>
      </footer>
    </blockquote>
  );
}

function RightPanel() {
  return (
    <aside className="right-panel" aria-label="Bloom community">
      <div className="right-top">
        <div className="liquid-glass social-pill">
          <a href="#twitter" className="link-fade" aria-label="Twitter">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M22 4.01c-1 .49-1.98.689-3 .99-1.121-1.265-2.783-1.335-4.38-.737S11.977 6.323 12 8v1c-3.245.083-6.135-1.395-8-4 0 0-4.182 7.433 4 11-1.872 1.247-3.739 2.088-6 2 3.308 1.803 6.913 2.423 10.034 1.517 3.58-1.04 6.522-3.723 7.283-8.132.397-2.286.543-4.482.683-6.375z" />
            </svg>
          </a>
          <a href="#linkedin" className="link-fade" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a href="#instagram" className="link-fade" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="#explore" className="link-fade" aria-label="Explore">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
        <button type="button" className="liquid-glass account-btn" aria-label="Account">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z" />
          </svg>
        </button>
      </div>

      <div className="liquid-glass community-card">
        <h2>Enter our ecosystem</h2>
        <p>Portfolios, plant logs, and shared arrangements from the Bloom community.</p>
      </div>

      <div className="right-features liquid-glass-strong">
        <div className="feature-row">
          <div className="liquid-glass feature-card">
            <IconChip label="Processing">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
              </svg>
            </IconChip>
            <h3>Processing</h3>
            <p>Generative drafts, rendered as you type.</p>
          </div>
          <div className="liquid-glass feature-card">
            <IconChip label="Growth Archive">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </IconChip>
            <h3>Growth Archive</h3>
            <p>Every arrangement you have ever grown, searchable.</p>
          </div>
        </div>
        <div className="liquid-glass sculpt-card">
          <img src="/hero-flowers.png" alt="Flowers" width="96" height="64" className="sculpt-thumb rounded-lg object-cover" />
          <div className="sculpt-copy">
            <h3>Advanced Plant Sculpting</h3>
            <p>Full 3D control, stem by stem.</p>
          </div>
          <button type="button" className="sculpt-add" aria-label="Add">
            +
          </button>
        </div>
      </div>
    </aside>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="glass-panel liquid-glass-strong">
        <Nav />
        <HeroCenter />
        <HeroQuote />
      </div>
      <RightPanel />
    </section>
  );
}

function ValueProp() {
  return (
    <section className="section value-prop" id="value-prop">
      <div className="liquid-glass section-glass">
        <p className="eyebrow">Why Bloom</p>
        <h2 className="section-title">From a single idea to a full arrangement</h2>
        <p className="section-intro">You start with a thought, a color, a season. Bloom does the hard part.</p>
        <div className="pillar-grid">
          <article className="pillar" id="gallery">
            <img src="/gallery.png" alt="Artistic Gallery" className="w-full h-40 object-cover rounded-xl mb-4" />
            <h3>Artistic Gallery</h3>
            <p>
              A library of finished designs by working florists and plant designers. Pull one apart, see how it was
              built, borrow what works.
            </p>
          </article>
          <article className="pillar" id="generation">
            <img src="/generation.png" alt="AI Generation" className="w-full h-40 object-cover rounded-xl mb-4" />
            <h3>AI Generation</h3>
            <p>
              Type a mood, a room, an occasion. Bloom drafts layouts, plant mixes, and palettes in seconds. Your taste
              decides what stays.
            </p>
          </article>
          <article className="pillar" id="structures">
            <img src="/sculpting.png" alt="3D Structures" className="w-full h-40 object-cover rounded-xl mb-4" />
            <h3>3D Structures</h3>
            <p>
              Skip the flat sketch. Rotate the arrangement, walk around it, check the light before you touch a single
              stem.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Feature3D() {
  return (
    <section className="section feature-3d" id="sculpting">
      <div className="liquid-glass-strong section-glass">
        <p className="eyebrow">Advanced Plant Sculpting</p>
        <h2 className="section-title">Shape it in 3D before you build it</h2>
        <p className="section-intro">
          Mockups lie. A photo of a centerpiece tells you nothing about how it holds up from the side, or how the
          shadow falls at 6pm.
        </p>
        <ul className="feature-list">
          <li>Rotate any arrangement in full 3D, stem by stem.</li>
          <li>Swap plants, pots, and scales in real time.</li>
          <li>Export the model to share with a client or a grower.</li>
        </ul>
        <p className="feature-close">Design the thing you actually want to live with. Then grow it.</p>
        <PlantCanvas className="plant-stage" />
      </div>
    </section>
  );
}

function SocialProof() {
  const testimonials = [
    {
      quote:
        "I sketched a wedding arch in Bloom on a Tuesday and sold it Friday. No revisions, no back and forth.",
      name: "Sofia M.",
      role: "event florist",
    },
    {
      quote:
        "Three 3D views beat twenty flat mockups with the client. They finally understood the scale.",
      name: "Daniel R.",
      role: "studio lead",
    },
    {
      quote:
        "Bloom caught a planting mistake that would have died in the ground. Worth it for that alone.",
      name: "Priya K.",
      role: "garden designer",
    },
  ];

  const stats = [
    { value: "12,000", label: "arrangements built last month" },
    { value: "38%", label: "fewer client revisions, measured across active studios" },
    { value: "4.9 / 5", label: "rating, 800+ reviews" },
  ];

  return (
    <section className="section social-proof" id="proof">
      <div className="liquid-glass section-glass">
        <p className="eyebrow">Who Uses Bloom</p>
        <h2 className="section-title">Built with florists, not against them</h2>
        <p className="section-intro">
          Bloom started as an internal tool at a small studio. The studio kept shipping better work, so we opened it
          up.
        </p>
        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <figure key={t.name} className="testimonial">
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption>
                <span className="testimonial-name">{t.name}</span>
                <span className="testimonial-role">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <dl className="stat-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt className="stat-value">{s.value}</dt>
              <dd className="stat-label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="section cta" id="cta">
      <div className="liquid-glass-strong section-glass cta-glass">
        <p className="eyebrow">Enter Our Ecosystem</p>
        <h2 className="section-title">Your next arrangement starts here</h2>
        <p className="section-intro">
          Try Bloom free for 14 days. Full 3D, full gallery, no card required. Keep everything you make, even if you
          leave.
        </p>
        <div className="cta-actions">
          <a href="#signup" className="liquid-glass-strong cta-button btn-press">
            Start Growing
          </a>
          <a href="#gallery" className="link-fade cta-secondary">
            Read the gallery first
          </a>
        </div>
        <p className="cta-small">Free plan stays free. Cancel anytime.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="liquid-glass footer-glass">
        <a className="nav-brand" href="#top" aria-label="Bloom home">
          <img src="/logo.png" alt="" width="32" height="32" />
          <span>bloom</span>
        </a>
        <p className="footer-copy">&copy; {new Date().getFullYear()} Bloom. Design the thing you want to live with.</p>
      </div>
    </footer>
  );
}

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from(".hero-logo, .hero-title, .hero-cta, .hero-pills", {
        y: 32,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.1,
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".feature-3d",
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 1,
          },
        })
        .from(".feature-3d .section-title", { opacity: 0, y: 60 })
        .from(".feature-3d .section-intro", { opacity: 0, y: 40 }, "-=0.4")
        .from(".feature-3d .feature-list li", { opacity: 0, y: 40, stagger: 0.15 }, "-=0.4")
        .from(".feature-close, .plant-stage", { opacity: 0, scale: 0.94 }, "-=0.5");

      gsap.from(".testimonial", {
        scrollTrigger: {
          trigger: ".social-proof",
          start: "top 72%",
        },
        y: 48,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".stat", {
        scrollTrigger: {
          trigger: ".stat-grid",
          start: "top 85%",
        },
        opacity: 0,
        y: 24,
        duration: 0.5,
        ease: "power2.out",
      });
    }, rootRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app" ref={rootRef}>
      <HeroShader className="shader-hero" />
      <main className="app-content">
        <Hero />
        <ValueProp />
        <Feature3D />
        <SocialProof />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
