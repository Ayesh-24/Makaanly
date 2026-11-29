import { Link } from "react-router-dom";
import { t } from "../i18n";
import { formatPrice } from "../data/properties";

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

export default function PropertyCard({ p, lang }) {
  const wa = `https://wa.me/${p.agentPhone}?text=${encodeURIComponent(
    `Assalam o Alaikum, I am interested in your property on Makaanly: ${p.title} (${formatPrice(p.price, p.purpose)})`
  )}`;
  return (
    <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white">
      <Link to={`/properties/${p.id}`} className="relative flex h-32 items-center justify-center overflow-hidden" style={{ background: p.gradient || "linear-gradient(150deg,#bbd8c2,#5b8f6e)" }}>
        {p.images && p.images.length > 0 && (
          <img src={p.images[0]} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <span className={`absolute left-2.5 top-2.5 z-10 rounded-full px-2.5 py-1 text-[10.5px] font-bold text-white ${p.purpose === "rent" ? "bg-brand-800" : "bg-sand-600"}`}>
          {p.purpose === "rent" ? t(lang, "forRent").toUpperCase() : t(lang, "forSale").toUpperCase()}
        </span>
        {p.verified && (
          <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-brand-800">
            ✓ {t(lang, "verifiedAgent")}
          </span>
        )}
        {(!p.images || p.images.length === 0) && (CATEGORY_ICONS[p.category] || CATEGORY_ICONS.house)}
      </Link>
      <div className="p-4">
        <div className="text-base font-extrabold text-brand-900">{formatPrice(p.price, p.purpose)}</div>
        <Link to={`/properties/${p.id}`} className="mt-0.5 block text-sm font-semibold hover:text-brand-800">
          {p.title}
        </Link>
        <div className="text-xs text-[#7c8a7e]">📍 {p.location}</div>
        <div className="mt-2.5 flex gap-3.5 border-t border-sand-100 pt-2.5 text-[11.5px] text-[#5b6b60]">
          {p.beds > 0 && <span>🛏 {p.beds} {t(lang, "beds")}</span>}
          {p.baths > 0 && <span>🛁 {p.baths} {t(lang, "baths")}</span>}
          <span>📐 {p.area} {p.areaUnit}</span>
        </div>
        <div className="mt-3 flex gap-2">
          <a href={wa} target="_blank" rel="noreferrer" className="flex-1 rounded-lg bg-[#22c55e] py-2 text-center text-[12.5px] font-bold text-white">
            {t(lang, "whatsapp")}
          </a>
          <a href={`tel:+${p.agentPhone}`} className="flex-1 rounded-lg border border-brand-200 bg-white py-2 text-center text-[12.5px] font-bold text-brand-800">
            {t(lang, "call")}
          </a>
        </div>
        {p.sample && <div className="mt-2 text-[10.5px] text-[#9a8f6d]">{t(lang, "sampleNote")}</div>}
      </div>
    </div>
  );
}
