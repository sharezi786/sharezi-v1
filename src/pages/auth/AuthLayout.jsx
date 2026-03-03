const MapPinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const pills = [
  {
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/>
        <path d="M8 17h4l3-9h2"/><path d="M5 14l2-7h4l2 3"/>
      </svg>
    ),
    color: "bg-white/10",
    title: "Campus Rides",
    desc: "Share rides, split costs",
  },
  {
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
      </svg>
    ),
    color: "bg-[#3DBDA8]/20",
    title: "Food Sharing",
    desc: "Order together, save money",
  },
  {
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
    color: "bg-white/10",
    title: "Verified Students Only",
    desc: "Safe, trusted community",
  },
];

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex">

      {/* ── Brand panel — desktop only ── */}
      <aside className="hidden lg:flex flex-col justify-between w-[420px] shrink-0
        bg-gradient-to-br from-[#2D3748] via-[#3a4a5c] to-[#2D3748]
        px-10 py-12 relative overflow-hidden">

        {/* Decorative blobs */}
        <div className="absolute top-[-80px] right-[-80px] w-64 h-64 rounded-full bg-[#F07B3A]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-60px] w-48 h-48 rounded-full bg-[#3DBDA8]/10 blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5A54A] to-[#F07B3A] flex items-center justify-center shadow-lg">
              <MapPinIcon />
            </div>
            <span className="text-white text-xl font-bold font-display tracking-tight" >Sharezi</span>
          </div>

          <h1 className="text-white text-4xl font-bold font-display leading-tight mb-4">
            Campus life,<br />
            <span className="text-[#F07B3A]">connected.</span>
          </h1>
          <p className="text-white/50 text-sm leading-relaxed">
            Rides to class. Food from a friend.<br />
            Everything your campus needs, in one place.
          </p>
        </div>

        {/* Feature pills */}
        <div className="relative z-10 flex flex-col gap-3">
          {pills.map((p) => (
            <div key={p.title} className="flex items-center gap-3 bg-white/5 border border-white/8 rounded-xl px-4 py-3">
              <div className={`w-8 h-8 rounded-lg ${p.color} flex items-center justify-center text-white shrink-0`}>
                {p.icon}
              </div>
              <div>
                <div className="text-white text-sm font-semibold">{p.title}</div>
                <div className="text-white/40 text-xs">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* ── Form area ── */}
      <main className="flex-1 flex items-center justify-center bg-[#F4F6F8] px-4 py-10">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-[#E2E8F0] p-8">

          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2.5 mb-7">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F5A54A] to-[#F07B3A] flex items-center justify-center">
              <MapPinIcon />
            </div>
            <div>
              <div className="text-[#2D3748] text-base font-bold font-display">Sharezi</div>
              <div className="text-[#8A95A3] text-[10px]">Connecting People and Places</div>
            </div>
          </div>
          {children}
        </div>
      </main>

    </div>
  );
}
export default AuthLayout;