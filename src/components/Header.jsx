// ============================================================
// ProDash — Header Component
// ============================================================
// COURSE NOTE:
//   • Theme toggle button is a UI placeholder only.
//     We will wire the isDarkMode logic in Section 1 using Zustand.
//   • Cart badge is hardcoded to "0" here.
//     We will derive this from our cartStore in Section 2.
// ============================================================

// ─── Icons ───────────────────────────────────────────────────
const IconSearch = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const IconSun = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);
const IconBell = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const IconCartHeader = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

// ─── Reusable icon button ─────────────────────────────────────
function IconBtn({ children, label, notificationColor, count }) {
  return (
    <button
      title={label}
      className="relative w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-700 transition-all"
    >
      {children}
      {count !== undefined && (
        <span
          className={`absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-[9px] font-bold flex items-center justify-center border-2 border-white ${notificationColor ?? "bg-indigo-600"}`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

// ─── Component ───────────────────────────────────────────────
export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center gap-4 px-6 flex-shrink-0">

      {/* Search bar */}
      <div className="flex items-center gap-2 flex-1 max-w-xs h-9 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-400 text-sm hover:border-slate-300 transition-colors cursor-text">
        <IconSearch />
        <span>Search products, orders…</span>
      </div>

      {/* Right-side actions */}
      <div className="flex items-center gap-1.5 ml-auto">

        {/* Theme toggle — placeholder (wired in Section 1) */}
        <IconBtn label="Toggle theme (Section 1)">
          <IconSun />
        </IconBtn>

        {/* Notifications */}
        <IconBtn label="Notifications" notificationColor="bg-rose-400" count={2}>
          <IconBell />
        </IconBtn>

        {/* Divider */}
        <div className="w-px h-6 bg-slate-200 mx-1" />

        {/* Cart — badge hardcoded to 0 (dynamic in Section 2) */}
        <IconBtn label="Cart (Section 2)" count={0}>
          <IconCartHeader />
        </IconBtn>

        {/* User avatar */}
        <button className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-400 flex items-center justify-center text-white font-bold text-xs ml-1 border-2 border-indigo-100 hover:border-indigo-300 transition-colors">
          AJ
        </button>
      </div>
    </header>
  );
}
