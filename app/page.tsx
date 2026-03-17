"use client"
import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface FeatureCard {
  num: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
}

interface PlayerStat {
  label: string;
  value: number;
}

interface CommunityCard {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

interface SignupRole {
  type: string;
  title: string;
  desc: string;
}

// ─── Icon Components ──────────────────────────────────────────────────────────
const CalendarIcon = () => (
  <svg className="w-9 h-9 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const VideoIcon = () => (
  <svg className="w-9 h-9 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" />
  </svg>
);
const CardIcon = () => (
  <svg className="w-9 h-9 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);
const DocIcon = () => (
  <svg className="w-9 h-9 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);
const PhoneIcon = () => (
  <svg className="w-9 h-9 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.59a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const UsersIcon = () => (
  <svg className="w-9 h-9 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const ChatIcon = () => (
  <svg className="w-8 h-8 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);
const PulseIcon = () => (
  <svg className="w-8 h-8 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
const CartIcon = () => (
  <svg className="w-8 h-8 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);
const MegaphoneIcon = () => (
  <svg className="w-8 h-8 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path d="M3 11l19-9-9 19-2-8-8-2z" />
  </svg>
);
const CalSmIcon = () => (
  <svg className="w-8 h-8 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const ParentIcon = () => (
  <svg className="w-8 h-8 text-[#e3ad26]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[#e3ad26] text-[0.68rem] tracking-[0.26em] uppercase font-normal mb-4">
      <span className="block w-6 h-px bg-[#e3ad26]" />
      {children}
    </p>
  );
}

function SkillBar({ label, value }: { label: string; value: number }) {
  const { ref, inView } = useInView(0.3);
  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between text-[0.72rem] tracking-wider uppercase mb-2">
        <span className="text-white/40">{label}</span>
        <span className="text-[#e3ad26] font-medium">{value}</span>
      </div>
      <div className="h-[3px] bg-white/[0.08] relative overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-[#e3ad26] transition-all duration-[1200ms] ease-out"
          style={{ width: inView ? `${value}%` : "0%" }}
        />
      </div>
    </div>
  );
}

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const features: FeatureCard[] = [
  { num: "01", icon: <CalendarIcon />, title: "Booking Management", desc: "Real-time session scheduling with automated confirmations, waitlists, and coach assignments. Players book in seconds." },
  { num: "02", icon: <VideoIcon />, title: "Training Video Library", desc: "Curated drills, technique breakdowns, and personalised reels — ready to share as social content or private coaching notes." },
  { num: "03", icon: <CardIcon />, title: "Payments & Subscriptions", desc: "One-off session payments or rolling monthly plans with discount codes, automatic renewals, and invoicing." },
  { num: "04", icon: <DocIcon />, title: "Digital Parental Consent", desc: "GDPR-compliant e-signatures for consent forms, medical records and image rights — no paperwork required." },
  { num: "05", icon: <PhoneIcon />, title: "Automated Reminders", desc: "SMS and email nudges for upcoming sessions, missed payments, and academy news — zero admin overhead." },
  { num: "06", icon: <UsersIcon />, title: "Coach Dashboard", desc: "Attendance tracking, skill-level notes, and session planning tools — everything coaches need before they step onto the pitch." },
];

const playerStats: PlayerStat[] = [
  { label: "Dribbling", value: 87 },
  { label: "Passing", value: 92 },
  { label: "Fitness", value: 79 },
  { label: "Finishing", value: 74 },
];

const playerFeatures = [
  { title: "Coach Feedback & Skill Ratings", desc: "Detailed written feedback after every session with progress scores across dribbling, passing, fitness, and more." },
  { title: "Video Analysis & Social Reels", desc: "Coaches annotate match footage directly in-app. Highlights cut automatically for Instagram and TikTok." },
  { title: "Progress Badges & Timeline", desc: "Milestone badges reward consistency. A visual timeline shows the complete journey from first session to elite status." },
  { title: "Nutrition & Fitness Modules", desc: "Age-appropriate guidance on recovery, sleep, and match-day nutrition built into every player's profile." },
];

const communityCards: CommunityCard[] = [
  { icon: <ParentIcon />, title: "Parent Portal", desc: "Direct communication between parents and coaches. Session recaps, feedback, and consent management in one place." },
  { icon: <ChatIcon />, title: "Internal Messaging", desc: "Role-based threads for operations, coaches, players, and parents. No more WhatsApp groups — everything stays inside." },
  { icon: <CalSmIcon />, title: "Events Calendar", desc: "Academy-wide calendar for trials, tournaments, and open days with auto-sync to phone calendars and RSVP flows." },
  { icon: <MegaphoneIcon />, title: "News & Announcements", desc: "Push notifications for match results, academy news, and upcoming events. Keep the whole community informed." },
  { icon: <CartIcon />, title: "Merch Store", desc: "Branded academy gear available directly through the platform. Every purchase reinforces identity and team pride." },
  { icon: <PulseIcon />, title: "Referral & Growth", desc: "Bring-a-friend referral tracking, discount codes for new sign-ups, and an automated follow-up funnel for trial leads." },
];

const signupRoles: SignupRole[] = [
  { type: "I am a", title: "Player", desc: "Track your development, access coaching videos, and build your scouting profile." },
  { type: "I am a", title: "Parent", desc: "Stay connected to your child's progress, sign forms, and message coaches directly." },
  { type: "I am a", title: "Coach", desc: "Manage sessions, give structured feedback, and build a professional coaching record." },
  { type: "I am in", title: "Operations", desc: "Full oversight of bookings, payments, communications, and academy performance metrics." },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function FootballAcademy() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="bg-[#0b0b0b] text-white font-sans overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');
        .bebas { font-family: 'Bebas Neue', sans-serif; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-14 py-6 bg-gradient-to-b from-[#0b0b0b]/90 to-transparent">
        <div className="bebas text-xl tracking-widest">
          LEVEL<span className="text-[#e3ad26]">X·</span>
        </div>
        <ul className="hidden md:flex gap-10">
          {["platform", "player", "pathways", "community"].map((s) => (
            <li key={s}>
              <button onClick={() => scrollTo(s)} className="text-[0.72rem] tracking-[0.16em] uppercase text-white/50 hover:text-[#e3ad26] transition-colors">
                {s}
              </button>
            </li>
          ))}
        </ul>
        <button
          onClick={() => scrollTo("signup")}
          className="hidden md:block bg-[#e3ad26] text-[#0b0b0b] px-6 py-2.5 text-[0.72rem] tracking-[0.14em] uppercase font-medium hover:opacity-85 transition-opacity"
        >
          Book Free Trial
        </button>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white/70">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            {menuOpen ? <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
        {menuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#0b0b0b]/95 px-8 py-6 flex flex-col gap-4 md:hidden border-t border-white/[0.06]">
            {["platform", "player", "pathways", "community", "signup"].map((s) => (
              <button key={s} onClick={() => scrollTo(s)} className="text-left text-[0.78rem] tracking-[0.16em] uppercase text-white/60 hover:text-[#e3ad26]">
                {s === "signup" ? "Book Free Trial" : s}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[700px] flex flex-col justify-end px-8 md:px-14 pb-20 overflow-hidden">
        {/* Fallback bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b0b0b] via-[#1a1200] to-[#0b0b0b]" />
        {/* Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover brightness-[0.38] saturate-90 z-[1]"
          autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1600&q=80"
        >
          {/* <source src="/your-video.mp4" type="video/mp4" /> */}
        </video>
        {/* Overlays */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#0b0b0b]/95 via-transparent to-transparent" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#0b0b0b]/40 to-transparent" />
        {/* Gold accent line */}
        <div className="absolute left-8 md:left-14 top-0 bottom-0 w-[3px] z-[3] bg-gradient-to-b from-transparent via-[#e3ad26]/70 to-transparent" />

        <div className="relative z-[4] max-w-2xl">
          <p
            className="flex items-center gap-3 text-[#e3ad26] text-[0.68rem] tracking-[0.26em] uppercase mb-5"
            style={{ animation: "fadeUp 0.7s 0.2s both" }}
          >
            <span className="block w-7 h-px bg-[#e3ad26]" />
            Football Digital Academy
          </p>
          <h1
            className="bebas leading-[0.92] tracking-[0.02em] text-white mb-6"
            style={{ fontSize: "clamp(4rem, 9vw, 8.5rem)", animation: "fadeUp 0.8s 0.35s both" }}
          >
            Elevate<br />
            <span className="text-[#e3ad26]">Your Game.</span>
          </h1>
          <p
            className="text-white/50 font-light leading-relaxed max-w-md mb-10"
            style={{ animation: "fadeUp 0.7s 0.5s both" }}
          >
            The complete digital platform for players, parents, and coaches — from your first touch to your first professional contract.
          </p>
          <div className="flex gap-4 flex-wrap" style={{ animation: "fadeUp 0.7s 0.65s both" }}>
            <button
              onClick={() => scrollTo("signup")}
              className="bg-[#e3ad26] text-[#0b0b0b] px-9 py-4 text-[0.8rem] tracking-[0.14em] uppercase font-medium hover:opacity-85 hover:-translate-y-0.5 transition-all"
            >
              Book Free Trial
            </button>
            <button
              onClick={() => scrollTo("platform")}
              className="border border-white/25 text-white px-9 py-4 text-[0.8rem] tracking-[0.14em] uppercase font-light hover:border-[#e3ad26] hover:text-[#e3ad26] transition-all"
            >
              Explore Platform
            </button>
          </div>
        </div>

        <span className="hidden md:flex absolute bottom-9 right-14 z-[4] items-center gap-3 text-[0.62rem] tracking-[0.22em] uppercase text-white/30" style={{ writingMode: "vertical-rl" }}>
          Scroll
          <span className="block w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </span>

        <style>{`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(32px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* ── STATS STRIP ── */}
      <div className="bg-[#e3ad26] grid grid-cols-2 md:grid-cols-4">
        {[
          { n: "2,400+", l: "Active Players" },
          { n: "180+",   l: "Certified Coaches" },
          { n: "96%",    l: "Parent Satisfaction" },
          { n: "34",     l: "Club Pathways" },
        ].map((s, i) => (
          <div key={i} className="px-8 md:px-10 py-8 border-r border-[#0b0b0b]/15 last:border-r-0">
            <div className="bebas text-[2.8rem] text-[#0b0b0b] leading-none mb-1">{s.n}</div>
            <div className="text-[0.7rem] tracking-[0.14em] uppercase text-[#0b0b0b]/55 font-medium">{s.l}</div>
          </div>
        ))}
      </div>

      {/* ── PLATFORM ── */}
      <section id="platform" className="bg-[#0f0f0f] px-8 md:px-14 py-28">
        <FadeUp><SectionLabel>Core Platform</SectionLabel></FadeUp>
        <FadeUp delay={80}>
          <h2 className="bebas text-white leading-[0.95] tracking-[0.02em] mb-5" style={{ fontSize: "clamp(2.4rem,5vw,4.5rem)" }}>
            Everything A <span className="text-[#e3ad26]">Modern Academy</span> Needs
          </h2>
        </FadeUp>
        <FadeUp delay={140}>
          <p className="text-white/45 font-light leading-relaxed max-w-md mb-16">
            Seamlessly manage bookings, payments, training libraries, and communications — all in one place.
          </p>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 border border-white/[0.06]">
          {features.map((f, i) => (
            <FadeUp key={i} delay={i * 60}>
              <div className="group relative p-12 border-r border-b border-white/[0.06] hover:bg-[#e3ad26]/[0.04] transition-colors overflow-hidden">
                <span className="bebas absolute top-8 right-9 text-[4.5rem] text-white/[0.035] leading-none select-none">{f.num}</span>
                <div className="mb-6">{f.icon}</div>
                <h3 className="bebas text-[1.5rem] tracking-[0.04em] mb-3">{f.title}</h3>
                <p className="text-[0.86rem] font-light leading-relaxed text-white/40">{f.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── PLAYER PROFILE ── */}
      <section id="player" className="bg-[#0b0b0b] px-8 md:px-14 py-28">
        <FadeUp><SectionLabel>Player Development</SectionLabel></FadeUp>
        <FadeUp delay={80}>
          <h2 className="bebas text-white leading-[0.95] tracking-[0.02em] mb-16" style={{ fontSize: "clamp(2.4rem,5vw,4.5rem)" }}>
            A Profile Built <span className="text-[#e3ad26]">To Impress</span>
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-24 items-center">
          {/* Card */}
          <FadeUp delay={100}>
            <div className="border border-white/[0.07] overflow-hidden">
              <div className="bg-[#e3ad26] px-9 py-7 flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-[#0b0b0b]/25 flex items-center justify-center bebas text-[1.5rem] text-[#0b0b0b]">JM</div>
                <div>
                  <div className="bebas text-[1.6rem] text-[#0b0b0b] leading-none tracking-wide">James Moradi</div>
                  <div className="text-[0.68rem] tracking-[0.15em] uppercase text-[#0b0b0b]/50 mt-0.5">Midfielder · U17</div>
                </div>
              </div>
              <div className="bg-[#111] px-9 py-8">
                {playerStats.map((s) => <SkillBar key={s.label} {...s} />)}
                <div className="flex gap-2 flex-wrap mt-7 pt-6 border-t border-white/[0.07]">
                  {["Top Passer", "30-Day Streak", "Scout Ready"].map((b) => (
                    <span key={b} className="px-3 py-1.5 border border-[#e3ad26]/30 bg-[#e3ad26]/10 text-[#e3ad26] text-[0.68rem] tracking-[0.1em] uppercase">{b}</span>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
          {/* Feature list */}
          <ul className="flex flex-col gap-0">
            {playerFeatures.map((f, i) => (
              <FadeUp key={i} delay={i * 70}>
                <li className="flex gap-5 pb-7 mb-7 border-b border-white/[0.06] last:border-b-0 last:pb-0 last:mb-0">
                  <span className="bebas text-[#e3ad26] text-[1.4rem] leading-none mt-0.5 min-w-[28px]">0{i + 1}</span>
                  <div>
                    <h4 className="text-[0.95rem] font-medium mb-2">{f.title}</h4>
                    <p className="text-[0.84rem] font-light leading-relaxed text-white/40">{f.desc}</p>
                  </div>
                </li>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* ── PATHWAYS ── */}
      <div id="pathways" className="grid grid-cols-1 md:grid-cols-2">
        <div className="bg-[#0d0d0d] px-10 md:px-20 py-24 flex flex-col justify-center">
          <FadeUp><SectionLabel>Club Pathways</SectionLabel></FadeUp>
          <FadeUp delay={80}>
            <h2 className="bebas text-white leading-[0.95] tracking-[0.02em] mb-5" style={{ fontSize: "clamp(2.2rem,4vw,4rem)" }}>
              Scout-Ready <span className="text-[#e3ad26]">From Day One</span>
            </h2>
          </FadeUp>
          <FadeUp delay={140}>
            <p className="text-white/45 font-light leading-relaxed max-w-sm mb-10">
              Every player builds a professional profile with downloadable CVs, verified stats, and video highlights — the complete package scouts expect.
            </p>
          </FadeUp>
          {[
            { title: "Scouting-Ready Profile Pages", desc: "Shareable public URL with verified academy stats, coach endorsements, and highlight reel." },
            { title: "Downloadable Player CV", desc: "One-click PDF export with full statistical history, coach notes, and contact details formatted for clubs." },
          ].map((item, i) => (
            <FadeUp key={i} delay={200 + i * 60}>
              <div className="flex gap-4 mb-7 pb-7 border-b border-white/[0.06] last:border-b-0">
                <span className="text-[#e3ad26] text-xl mt-0.5">→</span>
                <div>
                  <h4 className="text-[0.93rem] font-medium mb-1.5">{item.title}</h4>
                  <p className="text-[0.83rem] font-light leading-relaxed text-white/40">{item.desc}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        <div className="bg-[#e3ad26] px-10 md:px-20 py-24 flex flex-col justify-center">
          <p className="flex items-center gap-3 text-[#0b0b0b] text-[0.68rem] tracking-[0.26em] uppercase mb-4">
            <span className="block w-6 h-px bg-[#0b0b0b]" />Showcase & Reputation
          </p>
          <h2 className="bebas text-[#0b0b0b] leading-[0.95] tracking-[0.02em] mb-5" style={{ fontSize: "clamp(2.2rem,4vw,4rem)" }}>
            Spotlighting <span className="underline decoration-[#0b0b0b]/20">Talent</span>
          </h2>
          <p className="text-[#0b0b0b]/60 font-light leading-relaxed max-w-sm mb-10">
            Match highlight galleries, public player spotlights, and real testimonials that build the academy's reputation and attract elite prospects.
          </p>
          <button className="self-start bg-[#0b0b0b] text-[#e3ad26] px-9 py-4 text-[0.78rem] tracking-[0.14em] uppercase font-medium hover:opacity-85 transition-opacity">
            See Our Players
          </button>
        </div>
      </div>

      {/* ── COMMUNITY ── */}
      <section id="community" className="bg-[#0b0b0b] px-8 md:px-14 py-28">
        <FadeUp><SectionLabel>Community Layer</SectionLabel></FadeUp>
        <FadeUp delay={80}>
          <h2 className="bebas text-white leading-[0.95] tracking-[0.02em] mb-5" style={{ fontSize: "clamp(2.4rem,5vw,4.5rem)" }}>
            More Than <span className="text-[#e3ad26]">Training</span>
          </h2>
        </FadeUp>
        <FadeUp delay={140}>
          <p className="text-white/45 font-light leading-relaxed max-w-md mb-16">
            A living ecosystem connecting players, parents, coaches, and operations staff in real time.
          </p>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-white/[0.06]">
          {communityCards.map((c, i) => (
            <FadeUp key={i} delay={i * 55}>
              <div className="bg-[#0b0b0b] p-12 hover:bg-[#111] transition-colors">
                <div className="mb-5">{c.icon}</div>
                <h3 className="bebas text-[1.35rem] tracking-[0.04em] mb-3">{c.title}</h3>
                <p className="text-[0.85rem] font-light leading-relaxed text-white/40">{c.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── SIGN UP ── */}
      <section id="signup" className="bg-[#0b0b0b] px-8 md:px-14 py-28 flex flex-col items-center text-center">
        <FadeUp>
          <p className="flex items-center justify-center gap-3 text-[#e3ad26] text-[0.68rem] tracking-[0.26em] uppercase mb-4">
            Join FDA
          </p>
        </FadeUp>
        <FadeUp delay={80}>
          <h2 className="bebas text-white leading-[0.95] tracking-[0.02em] max-w-3xl mx-auto mb-4" style={{ fontSize: "clamp(2.4rem,5vw,4.5rem)" }}>
            Ready To <span className="text-[#e3ad26]">Get Started?</span>
          </h2>
        </FadeUp>
        <FadeUp delay={140}>
          <p className="text-white/45 font-light leading-relaxed max-w-md mb-16">
            Book a free trial session — no commitment required. Choose your role below.
          </p>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] w-full mb-12">
          {signupRoles.map((r, i) => (
            <FadeUp key={i} delay={i * 60}>
              <div className="group bg-[#0b0b0b] hover:bg-[#111] transition-colors p-10 flex flex-col items-start text-left cursor-pointer">
                <span className="text-[0.65rem] tracking-[0.22em] uppercase text-[#e3ad26] mb-4">{r.type}</span>
                <h3 className="bebas text-[1.8rem] tracking-[0.04em] mb-3">{r.title}</h3>
                <p className="text-[0.83rem] font-light leading-relaxed text-white/40 flex-1 mb-6">{r.desc}</p>
                <span className="text-[#e3ad26] text-xl group-hover:translate-x-1.5 transition-transform">→</span>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={300}>
          <button className="bg-[#e3ad26] text-[#0b0b0b] px-12 py-5 text-[0.85rem] tracking-[0.14em] uppercase font-medium hover:opacity-85 transition-opacity">
            Book Your Free Trial Session
          </button>
        </FadeUp>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#080808] border-t border-white/[0.05] px-8 md:px-14 pt-16 pb-10">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div>
            <div className="bebas text-[1.6rem] tracking-widest mb-3">LEVELX<span className="text-[#e3ad26]">·</span></div>
            <p className="text-[0.82rem] font-light text-white/30 max-w-[240px] leading-relaxed">
              Developing tomorrow's professionals through world-class digital coaching infrastructure.
            </p>
          </div>
          <div className="flex flex-wrap gap-16">
            {[
              { heading: "Platform", links: ["Booking System", "Video Library", "Payments", "Coach Dashboard"] },
              { heading: "Players",  links: ["My Profile", "Skill Ratings", "Club Pathways", "Merch Store"] },
              { heading: "Academy",  links: ["About FDA", "Testimonials", "News", "Contact"] },
            ].map((col) => (
              <div key={col.heading}>
                <h5 className="text-[0.65rem] tracking-[0.22em] uppercase text-white/25 mb-5">{col.heading}</h5>
                <ul className="flex flex-col gap-3">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-[0.84rem] text-white/50 hover:text-[#e3ad26] transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-7 border-t border-white/[0.05]">
          <p className="text-[0.72rem] text-white/20">© 2025 LEVELX. All rights reserved.</p>
          <p className="text-[0.72rem] text-white/15">Privacy · Terms · Cookies</p>
        </div>
      </footer>
    </div>
  );
}