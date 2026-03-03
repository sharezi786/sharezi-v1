/**
 * LandingPage.jsx — Public landing page. Tailwind. useRef scroll.
 */
import { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";

// ── Icons ─────────────────────────────────────────────────
const MapPin  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
const Menu    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>;
const X       = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const Bike    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M8 17h4l3-9h2"/><path d="M5 14l2-7h4l2 3"/></svg>;
const Leaf    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>;
const Shield  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>;
const ChevD   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;
const Arrow   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>;
const Users   = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const Star    = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="#F07B3A" stroke="#F07B3A" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;

const NAV_LINKS = ["how-it-works", "features", "faq"];

// ── Header ────────────────────────────────────────────────
function Header({ scrollTo, onCta }) {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  if (typeof window !== "undefined") {
    window.onscroll = () => setScrolled(window.scrollY > 20);
  }

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur shadow-sm border-b border-[#E2E8F0]" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F5A54A] to-[#F07B3A] flex items-center justify-center text-white">
            <MapPin />
          </div>
          <span className="font-display font-bold text-[#2D3748] text-lg">Sharezi</span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(id => (
            <button key={id} onClick={() => scrollTo(id)}
              className="text-sm font-medium text-[#4A5568] hover:text-[#F07B3A] capitalize transition-colors">
              {id.replace("-", " ")}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" className="text-sm font-semibold text-[#4A5568] hover:text-[#F07B3A] transition-colors">Sign In</Link>
          <button onClick={onCta} className="h-9 px-5 bg-gradient-to-r from-[#F5A54A] to-[#F07B3A] text-white text-sm font-bold rounded-xl hover:opacity-90 transition-opacity shadow-[0_4px_12px_rgba(240,123,58,0.3)]">
            Get Started
          </button>
        </div>

        <button className="md:hidden text-[#2D3748]" onClick={() => setOpen(v => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#E2E8F0] px-4 py-5 flex flex-col gap-4">
          {NAV_LINKS.map(id => (
            <button key={id} onClick={() => { scrollTo(id); setOpen(false); }}
              className="text-sm font-medium text-[#4A5568] text-left capitalize">
              {id.replace("-", " ")}
            </button>
          ))}
          <hr className="border-[#E2E8F0]" />
          <Link to="/login" className="text-sm font-semibold text-[#4A5568]" onClick={() => setOpen(false)}>Sign In</Link>
          <button onClick={() => { onCta(); setOpen(false); }}
            className="h-10 bg-gradient-to-r from-[#F5A54A] to-[#F07B3A] text-white text-sm font-bold rounded-xl">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
}

// ── Hero ──────────────────────────────────────────────────
function Hero({ scrollTo, onCta }) {
  return (
    <section className="pt-32 pb-20 px-4 text-center relative overflow-hidden bg-gradient-to-b from-[#F4F6F8] to-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-64 h-64 rounded-full bg-[#F07B3A]/8 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#3DBDA8]/8 blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#F07B3A]/10 border border-[#F07B3A]/20 text-[#F07B3A] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <Shield /> Campus-only · Verified students
        </div>

        <h1 className="font-display font-bold text-4xl md:text-6xl text-[#2D3748] leading-tight mb-5">
          Share rides.<br />
          <span className="text-[#F07B3A]">Share food.</span><br />
          Save more.
        </h1>
        <p className="text-[#4A5568] text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
          The campus platform built for students. Split ride costs with classmates,
          share food orders, and save money every day.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <button onClick={onCta}
            className="h-12 px-8 bg-gradient-to-r from-[#F5A54A] to-[#F07B3A] text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-[0_6px_20px_rgba(240,123,58,0.35)] flex items-center justify-center gap-2">
            Get Started Free <Arrow />
          </button>
          <button onClick={() => scrollTo("how-it-works")}
            className="h-12 px-8 bg-white border border-[#E2E8F0] text-[#2D3748] font-semibold rounded-xl hover:border-[#F07B3A] hover:text-[#F07B3A] transition-colors">
            See How It Works
          </button>
        </div>

        {/* Trust strip */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#8A95A3]">
          {["2,000+ students", "Free to join", "Verified only", "Campus-safe"].map(t => (
            <div key={t} className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#3DBDA8]" />
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ──────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { n: "01", icon: <Users />, title: "Sign up as a student", desc: "Create your account with your university email. Verification keeps the community safe." },
    { n: "02", icon: <Shield />, title: "Get verified", desc: "Upload your student ID. Our team reviews within 48 hours and unlocks full access." },
    { n: "03", icon: <Bike />,  title: "Start sharing", desc: "Find rides, share food orders, and save money with your campus community." },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F07B3A] mb-2">Simple process</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#2D3748]">How it works</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map(({ n, icon, title, desc }) => (
            <div key={n} className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F4F6F8] hover:shadow-md transition-shadow">
              <div className="text-5xl font-display font-bold text-[#E2E8F0] mb-3">{n}</div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F5A54A] to-[#F07B3A] text-white flex items-center justify-center mb-4 -mt-2">
                {icon}
              </div>
              <h3 className="font-display font-bold text-lg text-[#2D3748] mb-2">{title}</h3>
              <p className="text-sm text-[#4A5568] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Features ──────────────────────────────────────────────
function Features() {
  const features = [
    {
      icon: <Bike />, color: "from-[#F5A54A] to-[#F07B3A]", shadow: "rgba(240,123,58,0.25)",
      title: "Campus Rides", tag: "Ride Sharing",
      points: ["Find rides going your direction", "Split costs with classmates", "Real-time ride tracking", "Driver ratings system"],
    },
    {
      icon: <Leaf />, color: "from-[#3DBDA8] to-[#2A9E8C]", shadow: "rgba(61,189,168,0.25)",
      title: "Food Sharing", tag: "Food Orders",
      points: ["Group orders, lower delivery fees", "Share from campus canteen", "Reduce food waste together", "Dietary preferences matched"],
    },
  ];

  return (
    <section className="py-20 px-4 bg-[#F4F6F8]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F07B3A] mb-2">What we offer</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#2D3748]">Built for campus life</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map(({ icon, color, shadow, title, tag, points }) => (
            <div key={title} className="bg-white rounded-2xl p-7 border border-[#E2E8F0] hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} text-white flex items-center justify-center mb-5`}
                style={{ boxShadow: `0 6px 16px ${shadow}` }}>
                {icon}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-display font-bold text-xl text-[#2D3748]">{title}</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A95A3] border border-[#E2E8F0] px-2 py-0.5 rounded-full">{tag}</span>
              </div>
              <ul className="flex flex-col gap-2.5 mt-4">
                {points.map(p => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-[#4A5568]">
                    <div className="w-4 h-4 rounded-full bg-[#F4F6F8] flex items-center justify-center text-[#3DBDA8] shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    </div>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FAQ ───────────────────────────────────────────────────
const FAQS = [
  { q: "Is Sharezi free to use?", a: "Yes, Sharezi is completely free for all verified students. We never charge a platform fee." },
  { q: "How does student verification work?", a: "Sign up with your university email, upload your student ID, and we verify you within 48 hours. Once verified, you get full access." },
  { q: "Which universities are supported?", a: "We are expanding to universities across India. Sign up and we will notify you when your campus is live." },
  { q: "Is it safe to share rides with strangers?", a: "All users are verified students from your campus. You can also see driver ratings and reviews before booking." },
  { q: "Can I use Sharezi for food only?", a: "Absolutely. Rides and food are independent features — use whichever suits you." },
  { q: "What if my verification is rejected?", a: "We will email you the reason. Common fixes include uploading a clearer photo or ensuring your ID is not expired. You can resubmit anytime." },
];

function Faq() {
  const [open, setOpen] = useState(null);
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F07B3A] mb-2">Common questions</p>
          <h2 className="font-display font-bold text-3xl text-[#2D3748]">FAQ</h2>
        </div>
        <div className="flex flex-col gap-2">
          {FAQS.map((f, i) => (
            <div key={i} className="border border-[#E2E8F0] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#2D3748] hover:bg-[#F4F6F8] transition-colors"
              >
                {f.q}
                <span className={`text-[#8A95A3] transition-transform duration-200 shrink-0 ml-3 ${open === i ? "rotate-180" : ""}`}>
                  <ChevD />
                </span>
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-sm text-[#4A5568] leading-relaxed border-t border-[#E2E8F0] pt-3">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA Banner ────────────────────────────────────────────
function CtaBanner({ onCta }) {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#2D3748] to-[#3a4a5c]">
      <div className="max-w-2xl mx-auto text-center">
        <div className="flex justify-center gap-1 mb-5">
          {[...Array(5)].map((_, i) => <Star key={i} />)}
        </div>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
          Join thousands of students already saving
        </h2>
        <p className="text-white/50 text-sm mb-8">
          Free. Verified. Campus-safe. Start saving today.
        </p>
        <button onClick={onCta}
          className="h-12 px-10 bg-gradient-to-r from-[#F5A54A] to-[#F07B3A] text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-[0_6px_24px_rgba(240,123,58,0.4)] inline-flex items-center gap-2">
          Get Started Free <Arrow />
        </button>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────
function Footer({ scrollTo }) {
  return (
    <footer className="bg-[#2D3748] px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#F5A54A] to-[#F07B3A] flex items-center justify-center">
                <MapPin />
              </div>
              <span className="font-display font-bold text-white">Sharezi</span>
            </div>
            <p className="text-white/40 text-xs leading-relaxed">Campus life, connected.</p>
          </div>
          {[
            { title: "Product",  links: [["How it works", () => scrollTo("how-it-works")], ["Features", () => scrollTo("features")], ["FAQ", () => scrollTo("faq")]] },
            { title: "Account",  links: [["Sign In", null, "/login"], ["Sign Up", null, "/signup"]] },
            { title: "Legal",    links: [["Privacy Policy", null, "#"], ["Terms of Use", null, "#"]] },
          ].map(({ title, links }) => (
            <div key={title}>
              <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-4">{title}</p>
              <ul className="flex flex-col gap-2.5">
                {links.map(([label, fn, href]) => (
                  <li key={label}>
                    {fn ? (
                      <button onClick={fn} className="text-white/40 text-xs hover:text-white transition-colors">{label}</button>
                    ) : (
                      <Link to={href} className="text-white/40 text-xs hover:text-white transition-colors">{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/8 pt-6 text-center text-white/25 text-xs">
          {new Date().getFullYear()} Sharezi. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

// ── Page ──────────────────────────────────────────────────
export default function LandingPage() {
  const navigate    = useNavigate();
  const sectionRefs = useRef({});

  function scrollTo(id) {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
  }

  function setRef(id) {
    return el => { if (el) sectionRefs.current[id] = el; };
  }

  return (
    <div className="min-h-screen">
      <Header scrollTo={scrollTo} onCta={() => navigate("/signup")} />
      <main>
        <Hero scrollTo={scrollTo} onCta={() => navigate("/signup")} />
        <div ref={setRef("how-it-works")}><HowItWorks /></div>
        <div ref={setRef("features")}><Features /></div>
        <div ref={setRef("faq")}><Faq /></div>
        <CtaBanner onCta={() => navigate("/signup")} />
      </main>
      <Footer scrollTo={scrollTo} />
    </div>
  );
}