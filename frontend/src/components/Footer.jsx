import { t } from "../i18n";

export default function Footer({ lang }) {
  return (
    <footer className="mt-12 border-t border-sand-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-[#8a967f]">
        <span>
          © {new Date().getFullYear()} Makaanly — {t(lang, "footerLine")}
        </span>
        <span>
          {t(lang, "houses")} · {t(lang, "plots")} · {t(lang, "shops")} · {t(lang, "offices")}
        </span>
      </div>
    </footer>
  );
}
