import { Link, useLocation } from "react-router-dom";
import { t } from "../i18n";
import { currentAgent } from "../store";

const ICONS = {
  home: (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
  explore: (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  ),
  saved: (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4Z" />
    </svg>
  ),
  profile: (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" />
    </svg>
  ),
};

export default function BottomNav({ lang }) {
  const { pathname } = useLocation();
  const agent = currentAgent();
  const profileTo = agent ? "/my-enquiries" : "/login";

  const items = [
    { to: "/", icon: ICONS.home, label: t(lang, "home"), active: pathname === "/" },
    { to: "/properties", icon: ICONS.explore, label: t(lang, "exploreNav"), active: pathname.startsWith("/properties") },
    { to: "/saved", icon: ICONS.saved, label: t(lang, "saved"), active: pathname === "/saved" },
    {
      to: profileTo,
      icon: ICONS.profile,
      label: t(lang, "profile"),
      active: ["/login", "/register", "/my-enquiries", "/add-property"].includes(pathname),
    },
  ];

  return (
    <nav className="safe-bottom fixed inset-x-2.5 bottom-2.5 z-30 flex rounded-2xl border border-sand-200 bg-white/95 p-1.5 shadow-lift backdrop-blur md:hidden">
      {items.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] ${
            item.active ? "font-bold text-brand-800" : "text-[#94a098]"
          }`}
        >
          {item.icon}
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
