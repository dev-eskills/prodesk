// ============================================================
// ProDash — App.jsx  (Root Component)
// ============================================================
// ARCHITECTURE OVERVIEW:
//
//   App
//   ├── Sidebar      (navigation, logo, user card)
//   ├── Header       (search, theme toggle, cart icon, avatar)
//   └── MainContent
//       ├── Welcome Banner
//       ├── KPI Stats Grid
//       ├── ProductCard × 3   ← Section 3: connect cartStore
//       └── TaskRow × 3       ← Section 4: connect taskStore
//
// STATE MANAGEMENT ROADMAP:
//   Section 1 → uiStore       (theme, sidebar collapsed)
//   Section 2 → cartStore     (items, total, addItem, removeItem)
//   Section 3 → productStore  (product list, filters)
//   Section 4 → taskStore     (tasks, CRUD actions)
// ============================================================

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import { useThemeStore } from "./store/useThemeStore";

export default function App() {
  // TODO (Section 1): Migrate activeNav to Zustand uiStore
  const [activeNav, setActiveNav] = useState("dashboard");
  const {theme, toggleTheme} = useThemeStore()

  const isLightTheme = theme==="light"

  return (
    <div className={`flex h-screen overflow-hidden ${isLightTheme ? "bg-slate-100" : "bg-slate-950"} `}>
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} toggleTheme={toggleTheme} isLightTheme={isLightTheme}/>
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header isLightTheme={isLightTheme} toggleTheme={toggleTheme} />
        <MainContent isLightTheme={isLightTheme} />
      </div>
    </div>
  );
}
