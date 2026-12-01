import logo from "../assets/logo.webp";
import { Link } from "react-router-dom";
import { t } from "../i18n";

export default function Footer({ lang }) {
  return (
    <footer className="mt-12 border-t border-sand-200 bg-sand-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-7 text-xs text-[#8a958e]">
        <div>
          <span className="flex items-center gap-2">
            <img src={logo} alt="Makaanly logo" className="h-7 w-7 rounded-md object-cover" />
            <span className="font-display text-lg font-extrabold tracking-tight text-brand-800">
              <span className="text-sand-600">Makaan</span>ly
            </span>
          </span>
          <p className="mt-2">
            © {new Date().getFullYear()} Makaanly — {t(lang, "footerLine")}
          </p>
        </div>
        <div className="flex gap-5 font-bold text-brand-800">
          <Link to="/properties" className="hover:text-brand-900">{t(lang, "properties")}</Link>
          <Link to="/register" className="hover:text-brand-900">{t(lang, "agents")}</Link>
          <Link to="/add-property" className="hover:text-brand-900">{t(lang, "listProperty")}</Link>
        </div>
        <span>
          {t(lang, "houses")} · {t(lang, "plots")} · {t(lang, "shops")} · {t(lang, "offices")}
        </span>
      </div>
    </footer>
  );
}
