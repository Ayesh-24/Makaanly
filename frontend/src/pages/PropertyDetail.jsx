import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { t } from "../i18n";
import { SAMPLE_PROPERTIES, formatPrice } from "../data/properties";
import { fetchProperty, sendEnquiry } from "../store";

export default function PropertyDetail({ lang }) {
  const { id } = useParams();
  const [p, setP] = useState(() => SAMPLE_PROPERTIES.find((x) => x.id === id) || null);
  const [loading, setLoading] = useState(!String(id).startsWith("sample-"));
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    if (String(id).startsWith("sample-")) return;
    fetchProperty(id).then((prop) => {
      setP(prop);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-sm text-[#7c8a7e]">{t(lang, "loading")}</p>
      </main>
    );
  }

  if (!p) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-sm text-[#7c8a7e]">{t(lang, "noResults")}</p>
        <Link to="/properties" className="mt-3 inline-block text-sm font-bold text-brand-800">
          {t(lang, "backToList")}
        </Link>
      </main>
    );
  }

  const wa = `https://wa.me/${p.agentPhone}?text=${encodeURIComponent(
    `Assalam o Alaikum, I am interested in your property on Makaanly: ${p.title} (${formatPrice(p.price, p.purpose)})`
  )}`;

  async function submit(e) {
    e.preventDefault();
    await sendEnquiry({ propertyId: p.id, propertyTitle: p.title, agentPhone: p.agentPhone, name, phone, message });
    setSent(true);
  }

  const inputCls =
    "w-full rounded-lg border border-sand-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-600";

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link to="/properties" className="text-sm font-bold text-brand-800">
        {t(lang, "backToList")}
      </Link>

      <div
        className="relative mt-4 flex h-56 items-center justify-center overflow-hidden rounded-2xl"
        style={{ background: p.gradient || "linear-gradient(150deg,#bbd8c2,#5b8f6e)" }}
      >
        {p.images && p.images.length > 0 && (
          <img src={p.images[imgIdx]} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <span className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-[11px] font-bold text-white ${p.purpose === "rent" ? "bg-brand-800" : "bg-sand-600"}`}>
          {p.purpose === "rent" ? t(lang, "forRent").toUpperCase() : t(lang, "forSale").toUpperCase()}
        </span>
        {p.verified && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-brand-800">
            ✓ {t(lang, "verifiedAgent")}
          </span>
        )}
        {(!p.images || p.images.length === 0) && (
          <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.92)" strokeWidth="1.4">
            <path d="M3 11 12 3l9 8" />
            <path d="M5 10v10h14V10" />
            <path d="M10 20v-6h4v6" />
          </svg>
        )}
      </div>
      {p.images && p.images.length > 1 && (
        <div className="mt-2 flex gap-2">
          {p.images.map((src, i) => (
            <button
              key={i}
              onClick={() => setImgIdx(i)}
              className={`h-14 w-20 overflow-hidden rounded-lg border-2 ${i === imgIdx ? "border-brand-700" : "border-transparent"}`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold text-brand-900">{formatPrice(p.price, p.purpose)}</div>
          <h1 className="mt-1 text-lg font-bold">{p.title}</h1>
          <div className="text-sm text-[#7c8a7e]">📍 {p.location}</div>
        </div>
        <div className="flex gap-4 rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm text-[#5b6b60]">
          {p.beds > 0 && <span>🛏 {p.beds} {t(lang, "beds")}</span>}
          {p.baths > 0 && <span>🛁 {p.baths} {t(lang, "baths")}</span>}
          <span>📐 {p.area} {p.areaUnit}</span>
        </div>
      </div>

      <h2 className="mt-6 text-base font-bold text-brand-900">{t(lang, "description")}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#4b5b50]">{p.description}</p>
      {p.sample && <p className="mt-2 text-[11px] text-[#9a8f6d]">{t(lang, "sampleNote")}</p>}

      <h2 className="mt-8 text-base font-bold text-brand-900">{t(lang, "contactAgent")}</h2>
      <p className="mt-1 text-sm text-[#5b6b60]">
        {p.agentName} {p.verified ? `· ✓ ${t(lang, "verifiedAgent")}` : ""}
      </p>
      <div className="mt-3 flex max-w-md gap-2">
        <a href={wa} target="_blank" rel="noreferrer" className="flex-1 rounded-lg bg-[#22c55e] py-2.5 text-center text-sm font-bold text-white">
          {t(lang, "whatsapp")}
        </a>
        <a href={`tel:+${p.agentPhone}`} className="flex-1 rounded-lg border border-brand-200 bg-white py-2.5 text-center text-sm font-bold text-brand-800">
          {t(lang, "call")}
        </a>
      </div>

      <h2 className="mt-8 text-base font-bold text-brand-900">{t(lang, "sendEnquiry")}</h2>
      {sent ? (
        <p className="mt-3 max-w-md rounded-xl border border-brand-200 bg-brand-100 px-4 py-3 text-sm text-brand-800">
          {t(lang, "enquirySent")}
        </p>
      ) : (
        <form onSubmit={submit} className="mt-3 max-w-md space-y-3">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={t(lang, "yourName")} className={inputCls} />
          <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t(lang, "yourPhone")} className={inputCls} />
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t(lang, "message")} rows={3} className={inputCls} />
          <button className="w-full rounded-lg bg-brand-800 py-2.5 text-sm font-bold text-white">{t(lang, "send")}</button>
        </form>
      )}
    </main>
  );
}
