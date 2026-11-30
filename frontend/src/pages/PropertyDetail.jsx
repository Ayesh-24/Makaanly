import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { t } from "../i18n";
import { SAMPLE_PROPERTIES, formatPrice } from "../data/properties";
import { fetchProperty, isFavorite, sendEnquiry, toggleFavorite } from "../store";

const CATEGORY_LABEL = { house: "houses", plot: "plots", shop: "shops", office: "offices" };

export default function PropertyDetail({ lang }) {
  const { id } = useParams();
  const [p, setP] = useState(() => SAMPLE_PROPERTIES.find((x) => x.id === id) || null);
  const [loading, setLoading] = useState(!String(id).startsWith("sample-"));
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [fav, setFav] = useState(() => isFavorite(id));
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const enquiryRef = useRef(null);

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
  const initials = (p.agentName || "A")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const titleParts = p.title.split(" — ");
  const areaName = (p.location || "").split(",")[0];
  const monthly = p.purpose === "sale" ? Math.round(Number(p.price) / 200 / 1000) : 0;
  const desc = p.description || "";
  const shortDesc = desc.length > 180 && !expanded ? desc.slice(0, 180).trimEnd() + "…" : desc;

  async function submit(e) {
    e.preventDefault();
    await sendEnquiry({ propertyId: p.id, propertyTitle: p.title, agentPhone: p.agentPhone, name, phone, message });
    setSent(true);
  }

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: p.title, url });
        return;
      } catch {
        // fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  const inputCls =
    "w-full rounded-xl border border-sand-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-600";

  const specs = [
    ...(p.beds > 0
      ? [
          {
            icon: (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 18v2M21 18v2M6 10V6h12v4" />
              </svg>
            ),
            value: p.beds,
            label: t(lang, "bedrooms"),
          },
        ]
      : []),
    ...(p.baths > 0
      ? [
          {
            icon: (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2ZM6 12V5a2 2 0 0 1 4 0" />
              </svg>
            ),
            value: p.baths,
            label: t(lang, "bathrooms"),
          },
        ]
      : []),
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 17 17 3l4 4L7 21l-4-4Z" />
          <path d="m8 16 1.5 1.5M11 13l1.5 1.5M14 10l1.5 1.5" />
        </svg>
      ),
      value: `${p.area} ${p.areaUnit}`,
      label: t(lang, "area"),
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 11 12 3l9 8" />
          <path d="M5 10v10h14V10" />
        </svg>
      ),
      value: t(lang, CATEGORY_LABEL[p.category] || "houses"),
      label: t(lang, "category"),
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex items-center justify-between">
        <Link to="/properties" className="text-sm font-bold text-brand-800">
          {t(lang, "backToSearch")}
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={share}
            aria-label={t(lang, "shareWord")}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-sand-200 bg-white text-brand-800 transition hover:bg-brand-50"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="6" cy="12" r="2.5" />
              <circle cx="18" cy="6" r="2.5" />
              <circle cx="18" cy="18" r="2.5" />
              <path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" />
            </svg>
          </button>
          <button
            onClick={() => setFav(toggleFavorite(p.id))}
            aria-label="Save property"
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
              fav
                ? "border-[#f3d9ce] bg-[#fff1ec] text-[#d65f47]"
                : "border-sand-200 bg-white text-brand-800 hover:text-[#d65f47]"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={fav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4Z" />
            </svg>
          </button>
        </div>
      </div>
      {copied && <p className="mt-2 text-right text-xs font-semibold text-brand-700">{t(lang, "linkCopied")}</p>}

      <nav className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#8a968e]">
        <Link to="/properties" className="hover:text-brand-800">
          {t(lang, CATEGORY_LABEL[p.category] || "houses")}
        </Link>
        <span>→</span>
        <span>{areaName}</span>
        <span>→</span>
        <span className="font-semibold text-brand-800">{titleParts[0]}</span>
      </nav>

      <div
        className="relative mt-3 flex h-64 items-center justify-center overflow-hidden rounded-3xl shadow-card sm:h-80"
        style={{ background: p.gradient || "linear-gradient(150deg,#dce9dc,#a9c6ad)" }}
      >
        {p.images && p.images.length > 0 && (
          <img src={p.images[imgIdx]} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        {p.verified && (
          <span className="absolute left-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-[#eef7ee]/95 px-3 py-1.5 text-[11px] font-bold text-brand-800">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M12 3 5 5.5v5c0 4.6 3 7.9 7 9.5 4-1.6 7-4.9 7-9.5v-5Z" />
              <path d="m9 11.5 2 2 4-4.5" />
            </svg>
            {t(lang, "verifiedListing")}
          </span>
        )}
        {p.images && p.images.length > 0 && (
          <span className="absolute right-4 top-4 z-10 rounded-full bg-[#0f1e17]/70 px-3 py-1.5 text-[11px] font-bold text-white">
            {imgIdx + 1} / {p.images.length} {t(lang, "photosWord")}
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

      <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-sand-600">
            {p.purpose === "rent" ? t(lang, "forRent").toUpperCase() : t(lang, "forSale").toUpperCase()}
          </span>
          <h1 className="mt-2 font-serif text-[32px] font-semibold leading-[1.08] tracking-tight text-brand-900 sm:text-[40px]">
            {titleParts[0]}
            {titleParts[1] && (
              <>
                <br />
                <span className="text-sand-600">{titleParts.slice(1).join(" — ")}</span>
              </>
            )}
          </h1>
          <div className="mt-2.5 flex items-center gap-1.5 text-sm text-[#76837b]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e58a0a" strokeWidth="2.2">
              <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            {p.location}
          </div>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3">
            <span className="font-display text-[26px] font-extrabold leading-none tracking-tight text-brand-900">
              {formatPrice(p.price, p.purpose)}
            </span>
            {monthly > 0 && (
              <span className="text-xs text-[#8a968e]">
                {t(lang, "estimatedMonthly")}: PKR {monthly}k
              </span>
            )}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 border-y border-sand-200 py-4 sm:grid-cols-4">
            {specs.map((s, i) => (
              <div key={i} className="flex items-center gap-2.5 text-brand-800">
                {s.icon}
                <span>
                  <b className="block font-display text-[15px] font-bold leading-tight text-brand-900">{s.value}</b>
                  <span className="block text-[11px] text-[#8a968e]">{s.label}</span>
                </span>
              </div>
            ))}
          </div>

          <h2 className="mt-7 font-serif text-[22px] font-semibold tracking-tight text-brand-900">{t(lang, "aboutPlace")}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4b5b50]">{shortDesc}</p>
          {desc.length > 180 && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="mt-2 text-sm font-bold text-brand-800 hover:text-brand-700"
            >
              {expanded ? t(lang, "backBtn") : t(lang, "readFull")} →
            </button>
          )}
          {p.sample && <p className="mt-2 text-[11px] text-[#9a8f6d]">{t(lang, "sampleNote")}</p>}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-sand-200 pt-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-100 text-[12px] font-bold text-brand-800">
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <span className="block font-mono text-[9px] font-medium tracking-[0.13em] text-[#8a968e]">{t(lang, "listedBy")}</span>
              <b className="block truncate text-sm text-[#16362a]">{p.agentName}</b>
            </div>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-xl bg-[#22c55e] px-4 py-2.5 text-[13px] font-bold text-white"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
              </svg>
              {t(lang, "whatsappAgent")}
            </a>
            <a href={`tel:+${p.agentPhone}`} className="rounded-xl border border-sand-200 bg-white px-4 py-2.5 text-[13px] font-bold text-brand-800">
              {t(lang, "call")}
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl bg-brand-900 p-6 text-white shadow-soft">
            <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-white/60">{t(lang, "interestedHome")}</span>
            <h2 className="mt-2.5 font-serif text-[26px] font-semibold leading-tight tracking-tight">{t(lang, "nextStepEasy")}</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-white/70">{t(lang, "nextStepSub")}</p>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-sand-400 px-4 py-3 text-sm font-bold text-brand-900 transition hover:bg-[#f6c97a]"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
              </svg>
              {t(lang, "contactAgent")}
            </a>
            <button
              onClick={() => enquiryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
              className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/35 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              {t(lang, "requestViewing")} →
            </button>
            <div className="mt-5 flex items-start gap-2 border-t border-white/15 pt-4">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f2bd5a" strokeWidth="2" className="mt-0.5 shrink-0">
                <path d="M12 3 5 5.5v5c0 4.6 3 7.9 7 9.5 4-1.6 7-4.9 7-9.5v-5Z" />
                <path d="m9 11.5 2 2 4-4.5" />
              </svg>
              <span>
                <b className="block text-[13px]">{t(lang, "safeOn")}</b>
                <span className="mt-0.5 block text-[11px] text-white/60">{t(lang, "safeSub")}</span>
              </span>
            </div>
          </div>

          <div ref={enquiryRef}>
            <h2 className="font-display text-base font-bold text-brand-900">{t(lang, "sendEnquiry")}</h2>
            {sent ? (
              <p className="mt-3 rounded-xl border border-brand-200 bg-brand-100 px-4 py-3 text-sm text-brand-800">
                {t(lang, "enquirySent")}
              </p>
            ) : (
              <form onSubmit={submit} className="mt-3 space-y-3 rounded-2xl border border-sand-200 bg-white p-4 shadow-card">
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={t(lang, "yourName")} className={inputCls} />
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t(lang, "yourPhone")} className={inputCls} />
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t(lang, "message")} rows={3} className={inputCls} />
                <button className="w-full rounded-xl bg-brand-700 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900">
                  {t(lang, "send")}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
