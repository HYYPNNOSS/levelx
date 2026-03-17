"use client"
import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Reveal({
  children,
  delay = 0,
  className = "",
  from = "bottom",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  from?: "bottom" | "left" | "right";
}) {
  const { ref, inView } = useInView();
  const translate =
    from === "left" ? "-translate-x-10" : from === "right" ? "translate-x-10" : "translate-y-8";
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        inView ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${translate}`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MARQUEE STRIP
───────────────────────────────────────────── */
function MarqueeStrip({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden bg-[#c8ff00] py-3 border-y-2 border-black">
      <div
        className="flex gap-0 whitespace-nowrap"
        style={{ animation: "marquee 22s linear infinite" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="text-black font-black text-sm tracking-[0.18em] uppercase px-8 flex items-center gap-8"
          >
            {item}
            <span className="text-black/30">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-33.333%) } }`}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SKILL BAR
───────────────────────────────────────────── */
function SkillBar({ label, value, delay = 0 }: { label: string; value: number; delay?: number }) {
  const { ref, inView } = useInView(0.3);
  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-xs font-black tracking-[0.15em] uppercase text-black/50">{label}</span>
        <span
          className="font-black text-2xl tabular-nums transition-all duration-1000"
          style={{ transitionDelay: `${delay}ms`, color: inView ? "#c8ff00" : "transparent", textShadow: inView ? "0 0 0 #000" : "none" }}
        >
          {value}
        </span>
      </div>
      <div className="h-1.5 bg-black/10 w-full">
        <div
          className="h-full bg-black transition-all duration-1000 ease-out"
          style={{ width: inView ? `${value}%` : "0%", transitionDelay: `${delay + 100}ms` }}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   COUNTER
───────────────────────────────────────────── */
function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView();
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─────────────────────────────────────────────
   MAIN
───────────────────────────────────────────── */
export default function FootballAcademy2() {
  const [navBg, setNavBg] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setNavBg(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div
      className="bg-white text-black overflow-x-hidden"
      style={{ fontFamily: "'Syne', sans-serif", cursor: "default" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Syne+Mono&display=swap');
        * { font-family: 'Syne', sans-serif; }
        .mono { font-family: 'Syne Mono', monospace; }
        .clip-diag { clip-path: polygon(0 0, 100% 0, 100% 88%, 0 100%); }
        .clip-diag-r { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 88%); }
        .clip-tri { clip-path: polygon(0 0, 100% 0, 50% 100%); }
        .text-stroke { -webkit-text-stroke: 2px black; color: transparent; }
        .text-stroke-white { -webkit-text-stroke: 2px white; color: transparent; }
        .text-stroke-green { -webkit-text-stroke: 2px #c8ff00; color: transparent; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: white; }
        ::-webkit-scrollbar-thumb { background: #c8ff00; border: 1px solid black; }
        .noise::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 10;
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(2px, -2px); }
          60% { transform: translate(-1px, 1px); }
          80% { transform: translate(1px, -1px); }
        }
        .glitch:hover { animation: glitch 0.3s ease; }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin-slow { animation: spin-slow 18s linear infinite; }
      `}</style>

      {/* ── NAV ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg ? "bg-white/95 backdrop-blur-sm border-b-2 border-black" : ""}`}>
        <div className="flex items-center justify-between px-6 md:px-12 py-4">
          <div className="text-white text-2xl tracking-tighter flex items-center gap-1">
            LEVEL<span className="inline-block bg-[#c8ff00] text-black px-1">X</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            {["platform", "players", "pathways", "community"].map((s) => (
              <button key={s} onClick={() => go(s)} className="text-xs font-bold text-white tracking-[0.15em] uppercase hover:text-[#c8ff00] hover:bg-black px-2 py-1 transition-all">
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={() => go("signup")}
            className="hidden md:flex items-center gap-2 bg-black text-white font-bold text-xs tracking-[0.15em] uppercase px-6 py-3 hover:bg-[#c8ff00] hover:text-black transition-all border-2 border-black"
          >
            Free Trial
            <span>→</span>
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden font-black text-xl">
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div className="bg-black text-white px-6 py-6 flex flex-col gap-4 border-t-2 border-[#c8ff00]">
            {["platform", "players", "pathways", "community"].map((s) => (
              <button key={s} onClick={() => go(s)} className="text-left font-bold tracking-[0.15em] uppercase text-sm hover:text-[#c8ff00]">{s}</button>
            ))}
            <button onClick={() => go("signup")} className="bg-[#c8ff00] text-black font-black text-sm tracking-wider uppercase py-3 mt-2">
              Free Trial →
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[700px] overflow-hidden noise">
        {/* video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1600&q=80"
        >
          {/* <source src="/hero.mp4" type="video/mp4" /> */}
        </video>

        {/* diagonal black overlay bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent z-[1]" />

        {/* top-left corner mark */}
        <div className="absolute top-20 left-6 md:left-12 z-10 flex items-center gap-3" style={{ animation: "fadeSlideUp 0.6s 0.1s both" }}>
          <div className="w-2 h-2 bg-[#c8ff00]" />
          <span className="mono text-white/50 text-xs tracking-[0.2em] uppercase">Season 2025–26</span>
        </div>

        {/* right side vertical text */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex flex-col items-center gap-3" style={{ writingMode: "vertical-rl", animation: "fadeSlideUp 0.6s 0.8s both" }}>
          <span className="mono text-white/30 text-[0.6rem] tracking-[0.3em] uppercase">Scroll Down</span>
          <div className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent" />
        </div>

        {/* main headline */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-6 md:px-12 pb-16 md:pb-20">
          <div className="max-w-6xl">
            <p className="mono text-[#c8ff00] text-xs tracking-[0.3em] uppercase mb-4 flex items-center gap-3" style={{ animation: "fadeSlideUp 0.6s 0.2s both" }}>
              <span className="inline-block w-8 h-px bg-[#c8ff00]" />
              Football Digital Academy
            </p>

            <h1
              className="font-black leading-none tracking-tighter text-white uppercase mb-2"
              style={{ fontSize: "clamp(3.5rem, 12vw, 11rem)", animation: "fadeSlideUp 0.7s 0.3s both" }}
            >
              TRAIN
            </h1>
            <h1
              className="font-black leading-none tracking-tighter uppercase mb-2 text-stroke-white"
              style={{ fontSize: "clamp(3.5rem, 12vw, 11rem)", animation: "fadeSlideUp 0.7s 0.4s both" }}
            >
              DEVELOP
            </h1>
            <h1
              className="font-black leading-none tracking-tighter text-[#c8ff00] uppercase"
              style={{ fontSize: "clamp(3.5rem, 12vw, 11rem)", animation: "fadeSlideUp 0.7s 0.5s both" }}
            >
              CONQUER
            </h1>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start" style={{ animation: "fadeSlideUp 0.6s 0.7s both" }}>
              <button
                onClick={() => go("signup")}
                className="glitch bg-[#c8ff00] text-black font-black text-sm tracking-[0.12em] uppercase px-10 py-4 border-2 border-black hover:bg-black hover:text-[#c8ff00] transition-all"
              >
                BOOK FREE TRIAL →
              </button>
              <button
                onClick={() => go("platform")}
                className="border-2 border-white/40 text-white font-bold text-sm tracking-[0.12em] uppercase px-10 py-4 hover:border-[#c8ff00] hover:text-[#c8ff00] transition-all"
              >
                SEE THE PLATFORM
              </button>
            </div>
          </div>
        </div>

        {/* floating badge */}
        <div className="absolute top-1/2 right-16 -translate-y-1/2 z-10 hidden lg:flex">
          <div className="relative w-28 h-28">
            <svg viewBox="0 0 120 120" className="w-full h-full spin-slow">
              <path id="circle" d="M60,10 a50,50 0 1,1 -0.01,0" fill="none" />
              <text className="text-[9px]" fill="#c8ff00" fontSize="9" fontFamily="Syne Mono" fontWeight="700" letterSpacing="3">
                <textPath href="#circle">DIGITAL ACADEMY • EST. 2024 • JOIN NOW • </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-black text-3xl">⚽</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <MarqueeStrip items={[
        "Booking System", "Video Library", "Player Profiles", "Coach Dashboard",
        "Club Pathways", "Skill Ratings", "Digital Consent", "Merch Store",
      ]} />

      {/* ── STATS ── */}
      <section className="bg-black text-white py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/10 border border-white/10">
          {[
            { n: 24, s: "+", l: "Active Players" },
            { n: 18,  s: "+", l: "Certified Coaches" },
            { n: 96,   s: "%", l: "Satisfaction Rate" },
            { n: 34,   s: "",  l: "Club Pathways" },
          ].map((stat, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="px-8 py-10 text-center group hover:bg-[#c8ff00] hover:text-black transition-all duration-300">
                <div className="font-black leading-none mb-2 transition-colors" style={{ fontSize: "clamp(2.5rem,5vw,4.5rem)" }}>
                  <Counter end={stat.n} suffix={stat.s} />
                </div>
                <div className="mono text-[0.68rem] tracking-[0.2em] uppercase text-white/40 group-hover:text-black/50 transition-colors">{stat.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PLATFORM ── */}
      <section id="platform" className="bg-white py-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b-2 border-black pb-8">
            <Reveal>
              <div>
                <p className="mono text-xs tracking-[0.25em] uppercase text-[#c8ff00] bg-black inline-block px-3 py-1 mb-4">Core Platform</p>
                <h2 className="font-black leading-none tracking-tighter uppercase" style={{ fontSize: "clamp(2.5rem,6vw,6rem)" }}>
                  THE COMPLETE<br />
                  <span className="text-stroke">SYSTEM.</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-black/50 font-semibold max-w-xs leading-relaxed text-sm">
                Every tool an academy needs to run at elite level — bookings, payments, comms, and coaching — unified in one platform.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-l-2 border-t-2 border-black">
            {[
              { num: "01", title: "Booking\nManagement", desc: "Real-time scheduling, waitlists, automated confirmations, and coach assignments." },
              { num: "02", title: "Video\nLibrary", desc: "Training drills, match analysis, and personalised coaching reels for social or private use." },
              { num: "03", title: "Payments &\nSubscriptions", desc: "One-off or rolling plans with discount codes, auto-renewal, and instant invoicing." },
              { num: "04", title: "Digital\nConsent Forms", desc: "GDPR e-signatures for parental consent, medical records, and image rights." },
              { num: "05", title: "Automated\nReminders", desc: "SMS and email nudges for sessions, payments, and news with zero admin overhead." },
              { num: "06", title: "Coach\nDashboard", desc: "Attendance, skill notes, session planning, and player development tracking — all in one view." },
            ].map((f, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="border-r-2 border-b-2 border-black p-8 group hover:bg-black hover:text-white transition-all duration-300 relative overflow-hidden">
                  <span className="absolute top-4 right-5 font-black text-5xl text-black/[0.5] group-hover:text-white/5 leading-none select-none transition-colors">
                    {f.num}
                  </span>
                  <div className="w-8 h-1 bg-[#c8ff00] mb-6" />
                  <h3 className="font-black text-xl uppercase leading-tight mb-3 whitespace-pre-line">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-black/50 group-hover:text-white/50 transition-colors">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLAYER PROFILE ── */}
      <section id="players" className="bg-black py-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <p className="mono text-xs tracking-[0.25em] uppercase bg-[#c8ff00] text-black inline-block px-3 py-1 mb-6">Player Development</p>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: headline + features */}
            <div>
              <Reveal delay={60}>
                <h2 className="font-black leading-none tracking-tighter text-white uppercase mb-8" style={{ fontSize: "clamp(2.8rem,6vw,7rem)" }}>
                  BUILD YOUR<br />
                  <span className="text-stroke-white">LEGACY.</span>
                </h2>
              </Reveal>
              <div className="space-y-0 border-t border-white/10">
                {[
                  { t: "Coach Feedback & Ratings", d: "Detailed post-session feedback with scores across every technical and physical attribute." },
                  { t: "Video Analysis & Reels", d: "Annotated match footage with auto-cut highlight reels ready for Instagram and TikTok." },
                  { t: "Progress Badges", d: "Milestone badges and a visual timeline tracking every step from first session to elite." },
                  { t: "Nutrition & Fitness", d: "Age-appropriate guidance on recovery, sleep, and match-day nutrition per player profile." },
                ].map((item, i) => (
                  <Reveal key={i} delay={100 + i * 60}>
                    <div className="flex items-start gap-5 py-6 border-b border-white/10 group cursor-default">
                      <span className="mono text-[#c8ff00] text-xs mt-1 min-w-[24px]">0{i + 1}</span>
                      <div>
                        <h4 className="font-black text-white text-sm uppercase tracking-wide mb-1 group-hover:text-[#c8ff00] transition-colors">{item.t}</h4>
                        <p className="text-white/35 text-sm leading-relaxed font-semibold">{item.d}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right: brutalist player card */}
            <Reveal delay={120} from="right">
              <div className="border-2 border-white/20 overflow-hidden">
                {/* Card header */}
                <div className="bg-[#c8ff00] p-6 flex justify-between items-start">
                  <div>
                    <div className="mono text-black/50 text-xs tracking-[0.2em] uppercase mb-1">Player Profile</div>
                    <div className="font-black text-black text-2xl uppercase tracking-tight leading-none">James Moradi</div>
                    <div className="mono text-black/50 text-xs tracking-[0.2em] uppercase mt-1">Midfielder · U17 · #14</div>
                  </div>
                  <div className="bg-black text-[#c8ff00] font-black text-4xl w-16 h-16 flex items-center justify-center">
                    JM
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-3 divide-x divide-y divide-white/10 border-b border-white/10">
                  {[
                    { l: "Sessions", v: "48" },
                    { l: "Goals",    v: "12" },
                    { l: "Assists",  v: "19" },
                  ].map((s) => (
                    <div key={s.l} className="px-5 py-4 text-center">
                      <div className="font-black text-white text-2xl">{s.v}</div>
                      <div className="mono text-white/30 text-[0.6rem] tracking-[0.15em] uppercase">{s.l}</div>
                    </div>
                  ))}
                </div>

                {/* Skill bars */}
                <div className="bg-white p-6 space-y-4">
                  <SkillBar label="Dribbling" value={87} delay={0} />
                  <SkillBar label="Passing"   value={92} delay={100} />
                  <SkillBar label="Fitness"   value={79} delay={200} />
                  <SkillBar label="Finishing" value={74} delay={300} />
                </div>

                {/* Badges */}
                <div className="bg-black p-5 flex flex-wrap gap-2">
                  {["Top Passer", "30-Day Streak", "Scout Ready", "Most Improved"].map((b) => (
                    <span key={b} className="mono text-[0.62rem] tracking-[0.12em] uppercase border border-[#c8ff00] text-[#c8ff00] px-3 py-1.5 font-bold">{b}</span>
                  ))}
                </div>

                {/* CTA */}
                <button className="w-full bg-[#c8ff00] text-black font-black text-xs tracking-[0.2em] uppercase py-4 border-t-2 border-black hover:bg-black hover:text-[#c8ff00] transition-all">
                  VIEW FULL PROFILE →
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECOND MARQUEE ── */}
      <MarqueeStrip items={["Scouting CVs", "Match Highlights", "Parent Portal", "Digital Consent", "Referral Tracking", "Merch Store", "Event Calendar", "Club Pathways"]} />

      {/* ── PATHWAYS ── */}
      <section id="pathways" className="bg-white py-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 border-2 border-black">
            {/* Left large */}
            <div className="lg:col-span-3 p-12 md:p-16 border-b-2 lg:border-b-0 lg:border-r-2 border-black">
              <Reveal>
                <p className="mono text-xs tracking-[0.25em] uppercase bg-black text-[#c8ff00] inline-block px-3 py-1 mb-8">Club Pathways</p>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="font-black leading-none tracking-tighter uppercase mb-8" style={{ fontSize: "clamp(2.5rem,5vw,5.5rem)" }}>
                  YOUR TICKET<br />
                  <span className="text-stroke">TO THE TOP.</span>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="text-black/50 font-semibold leading-relaxed max-w-md mb-10">
                  Every player builds a scout-ready profile with verified stats, coach endorsements, highlight reels, and a downloadable professional CV.
                </p>
              </Reveal>
              <div className="space-y-5">
                {[
                  { icon: "◈", t: "Scouting-Ready Profile Pages", d: "Public URL with verified stats, coach notes & highlight reel." },
                  { icon: "◈", t: "Downloadable Player CV", d: "One-click PDF with full history formatted for professional clubs." },
                  { icon: "◈", t: "Match Highlights Gallery", d: "Curated club-facing video showcase updated after every game." },
                  { icon: "◈", t: "Player Spotlights", d: "Featured players promoted to our network of 34+ partner clubs." },
                ].map((item, i) => (
                  <Reveal key={i} delay={160 + i * 55}>
                    <div className="flex gap-4 items-start group hover:bg-black hover:text-white p-4 -mx-4 transition-all">
                      <span className="text-[#c8ff00] bg-black group-hover:bg-[#c8ff00] group-hover:text-black w-7 h-7 flex items-center justify-center font-black text-xs flex-shrink-0 mt-0.5 transition-all">{item.icon}</span>
                      <div>
                        <h4 className="font-black text-sm uppercase tracking-wide mb-0.5">{item.t}</h4>
                        <p className="text-sm text-black/45 group-hover:text-white/45 font-semibold transition-colors">{item.d}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right stacked */}
            <div className="lg:col-span-2 flex flex-col divide-y-2 divide-black">
              <Reveal>
                <div className="bg-black text-white p-10 flex-1">
                  <p className="mono text-[#c8ff00] text-xs tracking-[0.2em] uppercase mb-4">Showcase</p>
                  <h3 className="font-black text-3xl uppercase leading-tight mb-4">Spotlight Your Best Players</h3>
                  <p className="text-white/40 text-sm font-semibold leading-relaxed">
                    Match highlight galleries, testimonials, and a public reputation system that attracts talent and builds credibility.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="bg-[#c8ff00] p-10 flex-1">
                  <p className="mono text-black/50 text-xs tracking-[0.2em] uppercase mb-4">Growth Funnel</p>
                  <h3 className="font-black text-3xl uppercase leading-tight text-black mb-4">Referrals & Discounts</h3>
                  <p className="text-black/55 text-sm font-semibold leading-relaxed mb-6">
                    Bring-a-friend tracking, discount codes for new sign-ups, and automated follow-up sequences for every free trial lead.
                  </p>
                  <button className="bg-black text-[#c8ff00] font-black text-xs tracking-[0.15em] uppercase px-7 py-3 hover:bg-white hover:text-black transition-all border-2 border-black">
                    GET STARTED →
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMUNITY ── */}
      <section id="community" className="bg-black py-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <Reveal>
              <div>
                <p className="mono text-xs tracking-[0.25em] uppercase bg-[#c8ff00] text-black inline-block px-3 py-1 mb-4">Community</p>
                <h2 className="font-black leading-none tracking-tighter text-white uppercase" style={{ fontSize: "clamp(2.5rem,6vw,6rem)" }}>
                  MORE THAN<br /><span className="text-stroke-green">FOOTBALL.</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-white/35 font-semibold text-sm max-w-xs leading-relaxed">
                A living ecosystem for players, parents, coaches, and operations — all talking to each other in one place.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
            {[
              { t: "Parent Portal",         d: "Direct comms between parents and coaches. Session recaps, feedback, and forms in one channel.", accent: "bg-[#c8ff00] text-black" },
              { t: "Internal Messaging",    d: "Role-based threads for ops, coaches, players, and parents. No more scattered WhatsApp groups.", accent: "bg-white text-black" },
              { t: "Events Calendar",       d: "Academy-wide calendar with auto phone-sync, RSVP, and smart reminders for trials and matches.", accent: "bg-black border border-white/10 text-white" },
              { t: "News & Announcements",  d: "Push notifications for results, news, and upcoming events reaching everyone instantly.", accent: "bg-black border border-white/10 text-white" },
              { t: "Merch Store",           d: "Branded gear direct through the platform. Every purchase deepens academy identity and pride.", accent: "bg-white text-black" },
              { t: "Referral Tracking",     d: "Automated bring-a-friend funnel with discount codes and follow-up sequences for every lead.", accent: "bg-[#c8ff00] text-black" },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className={`${c.accent} p-8 group hover:scale-[1.01] transition-transform`}>
                  <div className="mono text-xs tracking-[0.2em] uppercase opacity-40 mb-3">0{i + 1}</div>
                  <h3 className="font-black text-lg uppercase tracking-tight mb-3">{c.t}</h3>
                  <p className="text-sm font-semibold leading-relaxed opacity-50">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIGN UP ── */}
      <section id="signup" className="bg-[#c8ff00] py-28 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <p className="mono text-xs tracking-[0.25em] uppercase text-black/40 mb-4">Join FDA</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="font-black leading-none tracking-tighter text-black uppercase mb-4" style={{ fontSize: "clamp(3rem,8vw,9rem)" }}>
              PICK<br />YOUR ROLE.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-black/50 font-bold text-sm max-w-sm leading-relaxed mb-16">
              Book a free trial session — no commitment, no credit card. Choose how you want to join below.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black border-2 border-black">
            {[
              { label: "I'm a", role: "PLAYER",     desc: "Track development, access coaching videos, and build your scouting profile.", num: "01" },
              { label: "I'm a", role: "PARENT",     desc: "Stay connected to your child's progress, sign forms, and message coaches.", num: "02" },
              { label: "I'm a", role: "COACH",      desc: "Manage sessions, give structured feedback, and build a coaching record.", num: "03" },
              { label: "I'm in", role: "OPS",       desc: "Full oversight of bookings, payments, communications and performance.", num: "04" },
            ].map((r, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="group bg-white hover:bg-black text-black hover:text-white transition-all duration-300 p-8 cursor-pointer flex flex-col h-full min-h-[280px]">
                  <div className="mono text-xs tracking-[0.2em] uppercase text-black/30 group-hover:text-white/30 mb-1 transition-colors">{r.label}</div>
                  <div className="font-black text-4xl uppercase tracking-tighter mb-4 group-hover:text-[#c8ff00] transition-colors">{r.role}</div>
                  <p className="text-sm font-semibold text-black/45 group-hover:text-white/40 leading-relaxed flex-1 transition-colors">{r.desc}</p>
                  <div className="mt-8 font-black text-lg group-hover:text-[#c8ff00] group-hover:translate-x-2 transition-all">→</div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={320}>
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button
                onClick={() => go("signup")}
                className="bg-black text-[#c8ff00] font-black text-sm tracking-[0.15em] uppercase px-12 py-5 hover:bg-white hover:text-black transition-all border-2 border-black"
              >
                BOOK FREE TRIAL SESSION →
              </button>
              <button className="border-2 border-black font-black text-sm tracking-[0.15em] uppercase px-12 py-5 hover:bg-black hover:text-white transition-all">
                LEARN MORE
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-black text-white px-6 md:px-12 pt-16 pb-10 border-t-2 border-[#c8ff00]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-12 pb-12 border-b border-white/10">
            <div>
              <div className="font-black text-3xl tracking-tight mb-4">
                LEVEL<span className="inline-block bg-[#c8ff00] text-black px-1">X</span>
              </div>
              <p className="mono text-white/25 text-xs max-w-[220px] leading-relaxed tracking-wide">
                Developing tomorrow's professionals through world-class digital coaching.
              </p>
            </div>
            <div className="flex flex-wrap gap-14">
              {[
                { h: "Platform", links: ["Booking System", "Video Library", "Payments", "Coach Dashboard"] },
                { h: "Players",  links: ["My Profile", "Skill Ratings", "Club Pathways", "Merch Store"] },
                { h: "Academy",  links: ["About FDA", "Testimonials", "News", "Contact"] },
              ].map((col) => (
                <div key={col.h}>
                  <div className="mono text-[#c8ff00] text-[0.6rem] tracking-[0.25em] uppercase mb-5">{col.h}</div>
                  <ul className="space-y-3">
                    {col.links.map((l) => (
                      <li key={l}>
                        <a href="#" className="text-sm font-bold text-white/40 hover:text-[#c8ff00] transition-colors uppercase tracking-wide">{l}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="mono text-white/20 text-xs tracking-wider">© 2025 LEVELX. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Cookies"].map((l) => (
                <a key={l} href="#" className="mono text-white/15 text-xs tracking-wider hover:text-[#c8ff00] transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}