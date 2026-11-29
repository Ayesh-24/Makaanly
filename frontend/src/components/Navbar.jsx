import logo from "../assets/logo.webp";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { currentAgent, logoutAgent } from "../store";

export default function Navbar({ lang, onLang }) {
  const navigate = useNavigate();
  const agent = currentAgent();

  function logout() {
    logoutAgent();
    navigate("/");
    window.location.reload();
  }

  return (
    <header className="sticky top-0 z-20 border-b border-sand-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logo} alt="Makaanly logo" className="h-9 w-9 rounded-lg object-cover" />
          <span className="text-xl font-extrabold text-brand-900">
            Makaan<span className="text-sand-600">ly</span>
          </span>
        </Link>
        <nav className="hidden gap-6 text-sm text-[#4b5b50] md:flex">
          <Link to="/" className="hover:text-brand-900">{t(lang, "home")}</Link>
          <Link to="/properties" className="hover:text-brand-900">{t(lang, "properties")}</Link>
          <Link to="/register" className="hover:text-brand-900">{t(lang, "agents")}</Link>
          <a href="/#about" className="hover:text-brand-900">{t(lang, "about")}</a>
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onLang(lang === "en" ? "ur" : "en")}
            className="rounded-full border border-sand-300 bg-white px-3 py-1.5 text-xs text-[#4b5b50]"
          >
            {lang === "en" ? "EN | اردو" : "اردو | EN"}
          </button>
          {agent ? (
            <>
              <Link
                to="/add-property"
                className="rounded-lg bg-brand-800 px-3.5 py-2 text-[13px] font-bold text-white"
              >
                {t(lang, "addProperty")}
              </Link>
              <Link
                to="/my-enquiries"
                className="hidden rounded-lg border border-brand-200 bg-white px-3.5 py-2 text-[13px] font-bold text-brand-800 sm:block"
              >
                {t(lang, "myEnquiries")}
              </Link>
              <button
                onClick={logout}
                className="rounded-lg border border-sand-300 bg-white px-3.5 py-2 text-[13px] font-bold text-[#4b5b50]"
              >
                {t(lang, "logout")}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg border border-brand-200 bg-white px-3.5 py-2 text-[13px] font-bold text-brand-800"
              >
                {t(lang, "login")}
              </Link>
              <Link
                to="/add-property"
                className="rounded-lg bg-brand-800 px-3.5 py-2 text-[13px] font-bold text-white"
              >
                {t(lang, "listProperty")}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
