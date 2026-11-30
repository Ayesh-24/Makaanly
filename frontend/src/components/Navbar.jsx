import logo from "../assets/logo.webp";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { currentAgent, logoutAgent } from "../store";

export default function Navbar({ lang, onLang }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const agent = currentAgent();

  function logout() {
    logoutAgent();
    navigate("/");
    window.location.reload();
  }

  const navLink = (to) =>
    `border-b-2 pb-1 transition ${
      pathname === to
        ? "border-sand-600 font-semibold text-brand-800"
        : "border-transparent text-[#728079] hover:text-brand-800"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-sand-200/70 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <img src={logo} alt="Makaanly logo" className="h-9 w-9 rounded-lg object-cover" />
          <span className="font-display text-[22px] font-extrabold tracking-tight text-brand-800">
            <span className="text-sand-600">M</span>akaanly
          </span>
        </Link>

        <nav className="hidden flex-1 items-center gap-6 text-sm md:flex">
          <Link to="/" className={navLink("/")}>{t(lang, "home")}</Link>
          <Link to="/properties" className={navLink("/properties")}>{t(lang, "properties")}</Link>
          <Link to="/register" className={navLink("/register")}>{t(lang, "agents")}</Link>
          <a href="/#about" className="border-b-2 border-transparent pb-1 text-[#728079] transition hover:text-brand-800">
            {t(lang, "about")}
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => onLang(lang === "en" ? "ur" : "en")}
            className="hidden rounded-full border border-sand-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-900 sm:block"
          >
            {lang === "en" ? "EN | اردو" : "اردو | EN"}
          </button>
          {agent ? (
            <>
              <Link
                to="/my-enquiries"
                className="hidden rounded-full border border-sand-200 bg-white px-3.5 py-2 text-[13px] font-bold text-brand-800 sm:block"
              >
                {t(lang, "myEnquiries")}
              </Link>
              <Link
                to="/add-property"
                className="rounded-full bg-brand-800 px-4 py-2 text-[13px] font-bold text-white shadow-card transition hover:bg-brand-900"
              >
                {t(lang, "addProperty")}
              </Link>
              <button
                onClick={logout}
                className="hidden rounded-full border border-sand-200 bg-white px-3.5 py-2 text-[13px] font-bold text-[#4b5b50] sm:block"
              >
                {t(lang, "logout")}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden rounded-full border border-sand-200 bg-white px-3.5 py-2 text-[13px] font-bold text-brand-800 sm:block"
              >
                {t(lang, "login")}
              </Link>
              <Link
                to="/add-property"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-800 px-4 py-2 text-[13px] font-bold text-white shadow-card transition hover:bg-brand-900"
              >
                {t(lang, "listProperty")} <span aria-hidden>→</span>
              </Link>
            </>
          )}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            className="rounded-lg p-2 text-brand-800 md:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-sand-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1 text-sm font-semibold text-brand-900">
            <Link to="/" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-brand-50">{t(lang, "home")}</Link>
            <Link to="/properties" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-brand-50">{t(lang, "properties")}</Link>
            <Link to="/saved" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-brand-50">{t(lang, "savedProperties")}</Link>
            {agent ? (
              <>
                <Link to="/add-property" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-brand-50">{t(lang, "addProperty")}</Link>
                <Link to="/my-enquiries" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-brand-50">{t(lang, "myEnquiries")}</Link>
                <button onClick={logout} className="rounded-lg px-2 py-2 text-left hover:bg-brand-50">{t(lang, "logout")}</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-brand-50">{t(lang, "login")}</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-brand-50">{t(lang, "register")}</Link>
              </>
            )}
            <button
              onClick={() => onLang(lang === "en" ? "ur" : "en")}
              className="rounded-lg px-2 py-2 text-left hover:bg-brand-50"
            >
              {lang === "en" ? "اردو میں دیکھیں" : "View in English"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
