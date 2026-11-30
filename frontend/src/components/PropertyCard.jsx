import { useState } from "react";
import { Link } from "react-router-dom";
import { t } from "../i18n";
import { formatPrice } from "../data/properties";
import { isFavorite, toggleFavorite } from "../store";

const CATEGORY_ICONS = {
  house: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.92)" strokeWidth="1.6">
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
  plot: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.92)" strokeWidth="1.6">
      <path d="M4 20V8l8-4 8 4v12" />
      <path d="M4 20h16" />
      <path d="M9 20v-5h6v5" />
    </svg>
  ),
  shop: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.92)" strokeWidth="1.6">
      <path d="M4 7 5.5 3h13L20 7M4 7h16v13H4zM9 20v-6h6v6" />
    </svg>
  ),
  office: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.92)" strokeWidth="1.6">
      <rect x="5" y="3" width="14" height="18" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
    </svg>
  ),
};

const CATEGORY_LABEL = { house: "houses", plot: "plots", shop: "shops", office: "offices" };

export default function PropertyCard({ p, lang }) {
  const [fav, setFav] = useState(() => isFavorite(p.id));

  function onFav(e) {
    e.preventDefault();
    e.stopPropagation();
    setFav(toggleFavorite(p.id));
  }

  const specBits = [];
  if (p.beds > 0) specBits.push(`${p.beds} ${t(lang, "beds").toLowerCase()}`);
  if (p.baths > 0) specBits.push(`${p.baths} ${t(lang, "baths").toLowerCase()}`);
  specBits.push(`${p.area} ${p.areaUnit.toLowerCase()}`);

  return (
    <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative">
        <Link
          to={`/properties/${p.id}`}
          className="relative flex h-44 items-center justify-center overflow-hidden"
          style={{ background: p.gradient || "linear-gradient(150deg,#dce9dc,#a9c6ad)" }}
        >
          {p.images && p.images.length > 0 && (
            <img src={p.images[0]} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
          )}
          {p.verified && (
            <span className="absolute left-3 top-3 z-10 flex items-center gap-1 rounded-full bg-[#eef7ee]/95 px-2.5 py-1 text-[10px] font-bold text-brand-800">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M12 3 5 5.5v5c0 4.6 3 7.9 7 9.5 4-1.6 7-4.9 7-9.5v-5Z" />
                <path d="m9 11.5 2 2 4-4.5" />
              </svg>
              {t(lang, "verifiedListing")}
            </span>
          )}
          {(!p.images || p.images.length === 0) && (CATEGORY_ICONS[p.category] || CATEGORY_ICONS.house)}
        </Link>
        <button
          onClick={onFav}
          aria-label="Save property"
          className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full shadow-card transition ${
            fav ? "bg-[#fff1ec] text-[#d65f47]" : "bg-white text-[#7d8b82] hover:text-[#d65f47]"
          }`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill={fav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4Z" />
          </svg>
        </button>
      </div>

      <div className="p-4">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-[#8b978e]">
          {t(lang, CATEGORY_LABEL[p.category] || "houses")}
        </span>
        <Link
          to={`/properties/${p.id}`}
          className="mt-1 block font-display text-[17px] font-bold leading-snug tracking-tight text-brand-900 hover:text-brand-700"
        >
          {p.title}
        </Link>
        <div className="mt-1 flex items-center gap-1 text-xs text-[#76837b]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#e58a0a" strokeWidth="2.2">
            <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.6" />
          </svg>
          {p.location}
        </div>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="font-display text-[16px] font-extrabold leading-none text-brand-800">
            {formatPrice(p.price, p.purpose)}
          </div>
          <div className="text-[11px] text-[#929c95]">{specBits.join(" · ")}</div>
        </div>
        {p.sample && <div className="mt-2 text-[10.5px] text-[#9a8f6d]">{t(lang, "sampleNote")}</div>}
      </div>
    </div>
  );
}
