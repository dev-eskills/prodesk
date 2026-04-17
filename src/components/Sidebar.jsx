// ============================================================
// ProDash — Sidebar Component
// ============================================================
// COURSE NOTE:
//   activeNav state lives in App.jsx for now (local useState).
//   In Section 1 we will migrate UI state into a Zustand store.
// ============================================================

import { useState } from "react";

// ─── Icons ───────────────────────────────────────────────────
const IconDashboard = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);
const IconBox = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);
const IconCart = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);
const IconTasks = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
);
const IconSettings = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
const IconLogout = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

// ─── Nav items config ─────────────────────────────────────────
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard",      Icon: IconDashboard },
  { id: "products",  label: "Products",        Icon: IconBox,   badge: "24" },
  { id: "cart",      label: "Cart",            Icon: IconCart },
  { id: "orders",    label: "Orders & Tasks",  Icon: IconTasks, badge: "3"  },
];

// ─── Component ───────────────────────────────────────────────
export default function Sidebar({ activeNav, setActiveNav, isLightTheme = true }) {
  return (
    <aside className={`w-60 flex flex-col flex-shrink-0 border-r relative overflow-hidden transition-colors duration-300 ${
      isLightTheme ? "bg-white border-slate-200" : "bg-slate-900 border-white/5"
    }`}>

      {/* Ambient glow */}
      <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />

      {/* Logo */}
      <div className={`flex items-center gap-3 px-5 py-5 border-b ${isLightTheme ? "border-slate-100" : "border-white/5"}`}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          P
        </div>
        <div>
          <div className={`${isLightTheme ? "text-slate-900" : "text-white"} font-bold text-base leading-none mb-1`} style={{ fontFamily: "Sora, sans-serif" }}>
            ProDash
          </div>
          <span className="text-[10px] font-semibold text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded tracking-wide uppercase">
            PRO
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 pt-5">
        <p className={`text-[10px] font-semibold uppercase tracking-widest px-2 mb-2 ${isLightTheme ? "text-slate-400" : "text-slate-500"}`}>
          Main Menu
        </p>

        {NAV_ITEMS.map(({ id, label, Icon, badge }) => (
          <button
            key={id}
            onClick={() => setActiveNav(id)}
            className={`
              w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg mb-0.5 text-left text-sm font-medium transition-all
              relative
              ${activeNav === id
                ? (isLightTheme ? "bg-indigo-50 text-indigo-600" : "bg-indigo-500/15 text-white")
                : (isLightTheme ? "text-slate-500 hover:bg-slate-50 hover:text-slate-900" : "text-slate-400 hover:bg-white/5 hover:text-white")
              }
            `}
          >
            {/* Active indicator */}
            {activeNav === id && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-3/5 bg-indigo-400 rounded-r" />
            )}
            <Icon />
            <span className="flex-1">{label}</span>
            {badge && (
              <span className="text-[10px] font-semibold bg-indigo-600 text-white px-1.5 py-0.5 rounded-full">
                {badge}
              </span>
            )}
          </button>
        ))}

        {/* Divider */}
        <div className={`my-3 border-t ${isLightTheme ? "border-slate-100" : "border-white/5"}`} />

        <p className={`text-[10px] font-semibold uppercase tracking-widest px-2 mb-2 ${isLightTheme ? "text-slate-400" : "text-slate-500"}`}>
          Settings
        </p>
        <button className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
          isLightTheme ? "text-slate-500 hover:bg-slate-50 hover:text-slate-900" : "text-slate-400 hover:bg-white/5 hover:text-white"
        }`}>
          <IconSettings />
          Preferences
        </button>
      </nav>

      {/* User Profile + Logout */}
      <div className={`p-3 border-t ${isLightTheme ? "border-slate-100" : "border-white/5"}`}>
        <div className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
          isLightTheme ? "bg-slate-50 hover:bg-slate-100" : "bg-white/[0.04] hover:bg-white/[0.07]"
        }`}>
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-400 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
            AJ
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-semibold truncate ${isLightTheme ? "text-slate-900" : "text-white"}`}>Alex Johnson</p>
            <p className="text-slate-500 text-xs truncate">Admin</p>
          </div>
          {/* Logout icon */}
          <button className={`transition-colors ${isLightTheme ? "text-slate-400 hover:text-rose-500" : "text-slate-600 hover:text-rose-400"}`}>
            <IconLogout />
          </button>
        </div>
      </div>

    </aside>
  );
}
