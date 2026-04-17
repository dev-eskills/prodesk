// ============================================================
// ProDash — MainContent Component
// ============================================================
// Contains:
//   • Welcome banner with quick stats
//   • KPI stat cards
//   • Section A — Product grid   (Section 3 of the course)
//   • Section B — Task table     (Section 4 of the course)
// ============================================================

import ProductCard from "./ProductCard";
import TaskRow from "./TaskRow";

// ─── Static data (replaced by Zustand stores in later sections)
const STATS = [
  {
    label: "Total Revenue",
    value: "$84,320",
    change: "+12.4%",
    dir: "up",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    Icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    label: "Active Orders",
    value: "142",
    change: "+5 today",
    dir: "up",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    Icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    label: "Total Customers",
    value: "3,821",
    change: "+8.1%",
    dir: "up",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    Icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: "Conversion Rate",
    value: "3.6%",
    change: "-0.4%",
    dir: "down",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    Icon: () => (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
];

export const PRODUCTS = [
  {
    id: 1,
    emoji: "🎧",
    bgGradient: "linear-gradient(135deg, #ede9fe, #ddd6fe)",
    badge: "NEW",
    category: "Audio",
    name: "AuraSound Pro X1",
    description: "Premium noise-cancelling with 40hr battery life",
    price: "$299",
    oldPrice: "$399",
  },
  {
    id: 2,
    emoji: "⌚",
    bgGradient: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    badge: "SALE",
    category: "Wearables",
    name: "Orbit Watch Series 7",
    description: "Health-first smartwatch with 18-day battery guarantee.",
    price: "$189",
    oldPrice: "$249",
  },
  {
    id: 3,
    emoji: "💻",
    bgGradient: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
    badge: "HOT",
    category: "Computing",
    name: "SlimBook Ultra 14\"",
    description: "M-class chip, 32GB unified memory, featherlight build.",
    price: "$1,249",
    oldPrice: null,
  },
];

export const TASKS = [
  {
    id: 1,
    name: "Q4 Campaign Assets",
    meta: "Marketing · Due Dec 15",
    status: "In Progress",
    priority: "high",
  },
  {
    id: 2,
    name: "Inventory Audit — Nov",
    meta: "Operations · Due Nov 30",
    status: "Pending",
    priority: "mid",
  },
  {
    id: 3,
    name: "Onboard 3 New Vendors",
    meta: "Procurement · Due Nov 22",
    status: "Completed",
    priority: "low",
  },
];

const IconPlus = () => (
  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

// ─── Section Header ───────────────────────────────────────────
function SectionHeader({ title, subtitle, tag, action, isLightTheme = true }) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h2 className={`text-base font-bold ${isLightTheme ? "text-slate-800" : "text-white"}`} style={{ fontFamily: "Sora, sans-serif" }}>
            {title}
          </h2>
          {tag && (
            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${
              isLightTheme 
                ? "text-indigo-600 bg-indigo-50 border-indigo-100" 
                : "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
            }`}>
              {tag}
            </span>
          )}
        </div>
        {subtitle && <p className={`text-sm ${isLightTheme ? "text-slate-400" : "text-slate-500"}`}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────
export default function MainContent({ isLightTheme = true }) {
  return (
    <main className={`flex-1 overflow-y-auto p-7 transition-colors duration-300 ${isLightTheme ? "bg-slate-100" : "bg-slate-950"}`}>

      {/* ── Welcome Banner ── */}
      <div className="relative rounded-2xl p-7 mb-6 overflow-hidden"
           style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)" }}>
        {/* Ambient glows */}
        <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />
        <div className="absolute right-24 -bottom-8 w-36 h-36 rounded-full bg-violet-400/15 blur-2xl pointer-events-none" />

        <h1 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "Sora, sans-serif" }}>
          Good morning, Alex 👋
        </h1>
        <p className="text-sm text-white/50 mb-5">Here's what's happening with your store today.</p>

        <div className="flex gap-4 flex-wrap">
          {[
            { label: "Today's Sales", value: "$4,210" },
            { label: "Pending Orders", value: "17" },
            { label: "Low Stock Items", value: "6" },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/[0.08] border border-white/10 rounded-xl px-5 py-3">
              <p className="text-[11px] font-medium text-white/40 mb-1">{label}</p>
              <p className="text-xl font-bold text-white" style={{ fontFamily: "Sora, sans-serif" }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── KPI Stat Cards ── */}
      <div className="grid grid-cols-4 gap-3.5 mb-7">
        {STATS.map(({ label, value, change, dir, iconBg, iconColor, Icon }) => (
          <div key={label} className={`rounded-2xl border p-5 transition-all ${
            isLightTheme ? "bg-white border-slate-200" : "bg-slate-900 border-slate-800"
          }`}>
            <div className={`flex items-center gap-2 text-xs font-medium mb-3 ${isLightTheme ? "text-slate-500" : "text-slate-400"}`}>
              <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                isLightTheme ? `${iconBg} ${iconColor}` : "bg-white/5 text-white"
              }`}>
                <Icon />
              </span>
              {label}
            </div>
            <p className={`text-2xl font-bold mb-1 ${isLightTheme ? "text-slate-900" : "text-white"}`} style={{ fontFamily: "Sora, sans-serif" }}>
              {value}
            </p>
            <p className={`text-xs font-medium ${dir === "up" ? "text-emerald-600" : "text-rose-400"}`}>
              {dir === "up" ? "↑" : "↓"} {change} <span className={isLightTheme ? "text-slate-400" : "text-slate-500"}>vs last month</span>
            </p>
          </div>
        ))}
      </div>

      {/* ── Section A: Products (Section 3) ── */}
      <SectionHeader
        title="Featured Products"
        subtitle="Add-to-cart functionality wired with Zustand in Section 3"
        tag="Section 3 — Cart Store"
        action={<span className="text-sm text-indigo-500 font-medium cursor-pointer hover:text-indigo-700">View All →</span>}
        isLightTheme={isLightTheme}
      />

      <div className="grid grid-cols-3 gap-4 mb-7">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} isLightTheme={isLightTheme} />
        ))}
      </div>

      {/* ── Section B: Tasks (Section 4) ── */}
      <SectionHeader
        title="Orders & Task Management"
        subtitle="Edit / Delete / Status logic powered by Zustand in Section 4"
        tag="Section 4 — Task Store"
        isLightTheme={isLightTheme}
        action={
          <button className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors">
            <IconPlus /> New Task
          </button>
        }
      />

      <div className={`rounded-2xl border overflow-hidden mb-7 transition-all ${
        isLightTheme ? "bg-white border-slate-200" : "bg-slate-900 border-slate-800"
      }`}>
        <table className="w-full border-collapse">
          <thead>
            <tr className={isLightTheme ? "bg-slate-50 border-b border-slate-100" : "bg-white/5 border-b border-white/5"}>
              <th className={`text-left text-[11px] font-semibold uppercase tracking-wider px-4 py-3 ${isLightTheme ? "text-slate-500" : "text-slate-400"}`}>
                Task / Order
              </th>
              <th className={`text-left text-[11px] font-semibold uppercase tracking-wider px-4 py-3 ${isLightTheme ? "text-slate-500" : "text-slate-400"}`}>
                Status
              </th>
              <th className={`text-left text-[11px] font-semibold uppercase tracking-wider px-4 py-3 ${isLightTheme ? "text-slate-500" : "text-slate-400"}`}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {TASKS.map((task) => (
              <TaskRow key={task.id} task={task} isLightTheme={isLightTheme} />
            ))}
          </tbody>
        </table>
      </div>

    </main>
  );
}
