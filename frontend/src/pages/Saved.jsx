import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { t } from "../i18n";
import { SAMPLE_PROPERTIES } from "../data/properties";
import { favoriteIds, fetchProperties } from "../store";
import PropertyCard from "../components/PropertyCard";

export default function Saved({ lang }) {
  const [apiProps, setApiProps] = useState([]);
  const [favIds, setFavIds] = useState(() => favoriteIds());

  useEffect(() => {
    fetchProperties().then(setApiProps);
  }, []);

  // Refresh the saved list when the user un-hearts a card on this page.
  useEffect(() => {
    const timer = setInterval(() => setFavIds(favoriteIds()), 800);
    return () => clearInterval(timer);
  }, []);

  const saved = [...apiProps, ...SAMPLE_PROPERTIES].filter((p) => favIds.includes(p.id));

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <span className="text-[10px] font-semibold tracking-[0.13em] text-[#73827a]">{t(lang, "saved")}</span>
      <h1 className="mt-1 font-display text-[28px] font-extrabold tracking-tight text-brand-900">
        {t(lang, "savedProperties")}
      </h1>

      {saved.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-sand-300 bg-white px-4 py-10 text-center">
          <p className="text-sm text-[#7c8a7e]">{t(lang, "noSaved")}</p>
          <Link
            to="/properties"
            className="mt-4 inline-block rounded-xl bg-brand-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900"
          >
            {t(lang, "exploreNav")}
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((p) => (
            <PropertyCard key={p.id} p={p} lang={lang} />
          ))}
        </div>
      )}
    </main>
  );
}
