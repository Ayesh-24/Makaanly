import logo from "../assets/logo-badge.webp";
import { Link } from "react-router-dom";
import { t } from "../i18n";

export default function AuthLayout({ lang, children }) {
  return (
    <div className="min-h-screen bg-brand-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <Link to="/" className="text-sm font-semibold text-white/85 transition hover:text-white">
          ← {t(lang, "backToMakaanly")}
        </Link>
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logo} alt="Makaanly logo" className="h-8 w-8 rounded-lg object-cover" />
          <span className="font-display text-lg font-extrabold tracking-tight"><span className="text-sand-600">Makaan</span>ly</span>
        </Link>
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-6 lg:grid-cols-2 lg:pt-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.13em] text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-sand-600" />
            {t(lang, "nextPlaceStarts")}
          </span>
          <h1 className="mt-5 font-display text-[44px] font-extrabold leading-[1.0] tracking-tight sm:text-[58px]">
            {t(lang, "goodSpaces")}
            <br />
            <span className="text-sand-400">{t(lang, "goodPeople")}</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">{t(lang, "loginSub")}</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-white/85">
            <span className="flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f2bd5a" strokeWidth="2">
                <path d="M12 3 5 5.5v5c0 4.6 3 7.9 7 9.5 4-1.6 7-4.9 7-9.5v-5Z" />
                <path d="m9 11.5 2 2 4-4.5" />
              </svg>
              {t(lang, "verifiedListings")}
            </span>
            <span className="flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f2bd5a" strokeWidth="2">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              {t(lang, "detailsPrivate")}
            </span>
          </div>
          <div className="mt-10 border-l-2 border-sand-400 pl-4">
            <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-white/50">{t(lang, "makaanlyNote")}</span>
            <p className="mt-2 max-w-sm font-display text-[17px] font-bold leading-snug">“{t(lang, "noteQuote")}”</p>
            <p className="mt-1.5 text-[12px] text-white/55">{t(lang, "noteSub")}</p>
          </div>
        </div>

        <div className="w-full max-w-md justify-self-center lg:justify-self-end">{children}</div>
      </div>
    </div>
  );
}
