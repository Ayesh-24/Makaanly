import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { SAMPLE_PROPERTIES, CATEGORIES, AREAS } from "../data/properties";
import { fetchProperties } from "../store";
import PropertyCard from "../components/PropertyCard";

const CAT_COLOR = {
  house: "#238b5a",
  plot: "#e58a0a",
  shop: "#277c91",
  office: "#7054ae",
};

const CAT_ICON = {
  house: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round">
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
    </svg>
  ),
  plot: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round">
      <path d="M4 20V8l8-4 8 4v12" />
      <path d="M4 20h16" />
    </svg>
  ),
  shop: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round">
      <path d="M4 7 5.5 3h13L20 7M4 7h16v13H4zM9 20v-6h6v6" />
    </svg>
  ),
  office: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="18" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
    </svg>
  ),
};

const PIN = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);
const HOME_ICON = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M3 11 12 3l9 8" />
    <path d="M5 10v10h14V10" />
  </svg>
);
const BUILDING_ICON = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <rect x="5" y="3" width="14" height="18" />
    <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
  </svg>
);
const CHEVRON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#97a39b" strokeWidth="2" strokeLinecap="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const CAT_LABEL = { house: "houses", plot: "plots", shop: "shops", office: "offices" };

export default function Home({ lang }) {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("all");
  const [purpose, setPurpose] = useState("all");
  const [apiProps, setApiProps] = useState([]);
  useEffect(() => {
    fetchProperties().then(setApiProps);
  }, []);
  const featured = [...apiProps, ...SAMPLE_PROPERTIES].slice(0, 6);

  function search() {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (purpose !== "all") params.set("purpose", purpose);
    if (location) params.set("location", location);
    navigate(`/properties${params.toString() ? `?${params}` : ""}`);
  }

  const fieldCls =
    "flex items-center gap-2 rounded-xl border border-sand-200 px-3.5 py-3 text-brand-800 sm:rounded-none sm:border-0 sm:py-2.5";
  const selectCls =
    "w-full appearance-none bg-transparent text-[13.5px] font-semibold text-[#16362a] outline-none";

  return (
    <main>
      {/* Hero — deep green, per app design */}
      <section className="relative overflow-hidden bg-brand-900 pb-24 pt-10 text-white sm:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-60"
          style={{ background: "radial-gradient(circle, rgba(35,139,90,.55) 0%, rgba(35,139,90,0) 70%)" }}
        />
        <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-4 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.13em] text-white/90">
              <span className="h-[7px] w-[7px] rounded-full bg-sand-600" />
              {t(lang, "heroBadge")}
            </span>
            <h1 className="mt-5 font-display text-[46px] font-extrabold leading-[1.0] tracking-tight sm:text-6xl">
              {t(lang, "heroTitleA")}
              <br />
              <span className="text-sand-400">{t(lang, "heroTitleB")}</span>
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">{t(lang, "heroSub")}</p>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex pl-1.5">
                {[
                  ["AS", "#c8dccb"],
                  ["PK", "#f1c787"],
                  ["CL", "#a4c8c6"],
                ].map(([ini, bg]) => (
                  <span
                    key={ini}
                    className="-ml-1.5 grid h-8 w-8 place-items-center rounded-full border-2 border-brand-900 text-[8px] font-bold text-brand-800"
                    style={{ background: bg }}
                  >
                    {ini}
                  </span>
                ))}
              </div>
              <div className="text-xs leading-snug">
                <b className="block text-[13px] font-bold text-white">{t(lang, "listingsCount")}</b>
                <span className="text-white/65">{t(lang, "checkedByAgents")}</span>
              </div>
            </div>
          </div>

          {/* Verse card */}
          <div className="rounded-2xl border border-white/20 bg-white/5 p-5 backdrop-blur-sm">
            <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-[#f2bd5a]">{t(lang, "verseEyebrow")}</span>
            <p dir="rtl" className="mt-3 text-right font-serif text-[22px] leading-relaxed text-white">
              {t(lang, "verseArabic")}
            </p>
            <p className="mt-2 text-[13px] italic leading-relaxed text-white/75">“{t(lang, "verseTranslation")}”</p>
            <p className="mt-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[#f2bd5a]">{t(lang, "verseRef")}</p>
          </div>
        </div>
      </section>

      {/* Search card — overlaps hero */}
      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-3 sm:px-4">
        <div className="rounded-3xl border border-sand-200 bg-white p-4 shadow-soft sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-[#73827a]">
                {t(lang, "yourNextMove")}
              </span>
              <h2 className="mt-1 font-display text-[20px] font-bold tracking-tight text-brand-900 sm:text-[22px]">
                {t(lang, "findFeelsRight")}
              </h2>
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-800">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h13M20 18h0" />
                <circle cx="16" cy="6" r="2" />
                <circle cx="10" cy="12" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
            </span>
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-[1fr_1fr_1fr_auto] sm:gap-0 sm:overflow-hidden sm:rounded-xl sm:border sm:border-sand-200">
            <div className={`${fieldCls} sm:border-r sm:border-sand-200`}>
              <div className="min-w-0 flex-1">
                <small className="mb-0.5 block text-[9.5px] font-semibold uppercase tracking-widest text-[#8a958d]">
                  {t(lang, "location")}
                </small>
                <div className="flex items-center gap-1.5">
                  {PIN}
                  <select value={location} onChange={(e) => setLocation(e.target.value)} className={selectCls}>
                    <option value="">{t(lang, "allPakpattan")}</option>
                    {AREAS.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                  {CHEVRON}
                </div>
              </div>
            </div>
            <div className={`${fieldCls} sm:border-r sm:border-sand-200`}>
              <div className="min-w-0 flex-1">
                <small className="mb-0.5 block text-[9.5px] font-semibold uppercase tracking-widest text-[#8a958d]">
                  {t(lang, "propertyType")}
                </small>
                <div className="flex items-center gap-1.5">
                  {HOME_ICON}
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
                    <option value="all">{t(lang, "anyProperty")}</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{t(lang, CAT_LABEL[c])}</option>
                    ))}
                  </select>
                  {CHEVRON}
                </div>
              </div>
            </div>
            <div className={fieldCls}>
              <div className="min-w-0 flex-1">
                <small className="mb-0.5 block text-[9.5px] font-semibold uppercase tracking-widest text-[#8a958d]">
                  {t(lang, "lookingTo")}
                </small>
                <div className="flex items-center gap-1.5">
                  {BUILDING_ICON}
                  <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className={selectCls}>
                    <option value="all">{t(lang, "any")}</option>
                    <option value="sale">{t(lang, "forSale")}</option>
                    <option value="rent">{t(lang, "forRent")}</option>
                  </select>
                  {CHEVRON}
                </div>
              </div>
            </div>
            <button
              onClick={search}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 py-3.5 text-sm font-bold text-white shadow-card transition hover:bg-brand-900 sm:m-1.5 sm:rounded-lg sm:py-0"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              {t(lang, "searchProperties")}
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto grid max-w-4xl grid-cols-4 gap-2 px-4 py-8 text-center">
        {[
          ["500+", "LISTINGS"],
          ["100%", "VERIFIED AGENTS"],
          ["4", "CATEGORIES"],
          ["24/7", "WHATSAPP SUPPORT"],
        ].map(([n, l]) => (
          <div key={l}>
            <div className="font-display text-lg font-bold text-brand-800 sm:text-xl">{n}</div>
            <div className="mt-0.5 text-[9px] tracking-wider text-[#87918b] sm:text-[10.5px]">{l}</div>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-2">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.13em] text-[#73827a]">{t(lang, "explore")}</span>
            <h2 className="mt-1 font-display text-[26px] font-bold tracking-tight text-brand-900">
              {t(lang, "explore")}
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-[13px] leading-relaxed text-[#6c776f] sm:block">
            {t(lang, "exploreSub")}
          </p>
        </div>
        <div className="no-scrollbar -mx-4 mt-5 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              to={`/properties?category=${c}`}
              className="flex min-h-[104px] min-w-[118px] flex-col justify-between rounded-2xl p-4 text-white transition duration-200 hover:-translate-y-1 hover:shadow-lift sm:min-w-0"
              style={{ background: CAT_COLOR[c] }}
            >
              <span className="grid h-9 w-9 place-items-center rounded-[10px] border border-white/30">
                {CAT_ICON[c]}
              </span>
              <b className="mt-3 text-sm font-bold">{t(lang, CAT_LABEL[c])}</b>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured + trust card */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.13em] text-[#73827a]">{t(lang, "featured")}</span>
            <h2 className="mt-1 font-display text-[26px] font-bold tracking-tight text-brand-900">
              {t(lang, "featured")}
            </h2>
            <p className="mt-1 text-[13px] text-[#6c776f]">{t(lang, "featuredSub")}</p>
          </div>
          <Link to="/properties" className="shrink-0 text-[13px] font-bold text-brand-800 hover:text-brand-900">
            {t(lang, "viewAll")} →
          </Link>
        </div>

        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((p) => (
              <PropertyCard key={p.id} p={p} lang={lang} />
            ))}
          </div>

          <aside className="relative overflow-hidden rounded-2xl bg-brand-900 p-6 text-white">
            <div aria-hidden className="absolute -right-16 -top-14 h-44 w-44 rounded-full border border-sand-600/25" />
            <div aria-hidden className="absolute -right-9 -top-7 h-28 w-28 rounded-full border border-white/10" />
            <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-[#f2bd5a]">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <span className="relative mt-6 block text-[10px] font-semibold tracking-[0.13em] text-[#a3bdac]">
              MAKAANLY TRUST
            </span>
            <h3 className="relative mt-2 font-display text-[26px] font-bold leading-tight tracking-tight">
              {t(lang, "trustTitle")}
            </h3>
            <p className="relative mt-3 text-[13px] leading-relaxed text-[#bdd0c3]">{t(lang, "trustSub")}</p>
            <div className="relative mt-5 space-y-2.5 border-y border-white/10 py-4 text-[12.5px] text-[#e2ede3]">
              {[t(lang, "verifiedAgent"), t(lang, "whatsapp") + " & " + t(lang, "call"), "English & اردو"].map((line) => (
                <span key={line} className="flex items-center gap-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#f2bd5a" strokeWidth="2.4" strokeLinecap="round">
                    <path d="m4 12.5 5 5L20 6.5" />
                  </svg>
                  {line}
                </span>
              ))}
            </div>
            <Link to="/properties" className="relative mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#f4c66e]">
              {t(lang, "allProperties")} →
            </Link>
          </aside>
        </div>
      </section>

      {/* Why */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="font-display text-[26px] font-bold tracking-tight text-brand-900">{t(lang, "why")}</h2>
        <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-[#6c776f]">{t(lang, "whySub")}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
            <h3 className="font-display text-[15px] font-bold text-brand-900">✓ {t(lang, "verifiedAgent")}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#66756a]">
              Only approved agents can list properties, so every listing is checked before it appears.
            </p>
          </div>
          <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
            <h3 className="font-display text-[15px] font-bold text-brand-900">💬 WhatsApp & Call</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#66756a]">
              Contact the agent directly on WhatsApp or phone — no middleman, no waiting.
            </p>
          </div>
          <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
            <h3 className="font-display text-[15px] font-bold text-brand-900">🌐 English & اردو</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#66756a]">
              Use Makaanly in English or Urdu, whichever you are comfortable with.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
