import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { SAMPLE_PROPERTIES, CATEGORIES } from "../data/properties";
import { fetchProperties } from "../store";
import PropertyCard from "../components/PropertyCard";

const CAT_STYLE = {
  house: "linear-gradient(140deg,#14532d,#16a34a)",
  plot: "linear-gradient(140deg,#92400e,#d97706)",
  shop: "linear-gradient(140deg,#0f4c5c,#0891b2)",
  office: "linear-gradient(140deg,#4a2a63,#7c3aed)",
};

const CAT_ICON = {
  house: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
    </svg>
  ),
  plot: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
      <path d="M4 20V8l8-4 8 4v12" />
      <path d="M4 20h16" />
    </svg>
  ),
  shop: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
      <path d="M4 7 5.5 3h13L20 7M4 7h16v13H4zM9 20v-6h6v6" />
    </svg>
  ),
  office: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
      <rect x="5" y="3" width="14" height="18" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
    </svg>
  ),
};

export default function Home({ lang }) {
  const navigate = useNavigate();
  const [category, setCategory] = useState("house");
  const [purpose, setPurpose] = useState("sale");
  const [apiProps, setApiProps] = useState([]);
  useEffect(() => {
    fetchProperties().then(setApiProps);
  }, []);
  const featured = [...apiProps, ...SAMPLE_PROPERTIES].slice(0, 6);

  function search() {
    navigate(`/properties?category=${category}&purpose=${purpose}`);
  }

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-sand-50 px-4 py-12 text-center">
        <span className="inline-block rounded-full border border-brand-200 bg-brand-100 px-3 py-1 text-[11px] font-semibold tracking-widest text-brand-800">
          {t(lang, "heroBadge")}
        </span>
        <h1 className="mx-auto mt-4 max-w-xl text-4xl font-extrabold leading-tight text-brand-900">
          {t(lang, "heroTitleA")} <span className="text-sand-600">{t(lang, "heroTitleB")}</span>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5b6b60]">{t(lang, "heroSub")}</p>

        <div className="mx-auto mt-6 flex max-w-xl flex-col overflow-hidden rounded-2xl border border-sand-300 bg-white shadow-sm sm:flex-row">
          <div className="flex-1 border-b border-sand-100 px-3.5 py-2.5 text-left sm:border-b-0 sm:border-r">
            <small className="block text-[10px] font-bold tracking-wider text-sand-500">{t(lang, "location")}</small>
            <b className="text-[13px] font-semibold text-[#26332a]">{t(lang, "allPakpattan")}</b>
          </div>
          <div className="flex-1 border-b border-sand-100 px-3.5 py-2.5 text-left sm:border-b-0 sm:border-r">
            <small className="block text-[10px] font-bold tracking-wider text-sand-500">{t(lang, "propertyType")}</small>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-transparent text-[13px] font-semibold text-[#26332a] outline-none">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{t(lang, c === "house" ? "houses" : c === "plot" ? "plots" : c === "shop" ? "shops" : "offices")}</option>
              ))}
            </select>
          </div>
          <div className="flex-1 px-3.5 py-2.5 text-left">
            <small className="block text-[10px] font-bold tracking-wider text-sand-500">{t(lang, "rentOrSale")}</small>
            <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className="w-full bg-transparent text-[13px] font-semibold text-[#26332a] outline-none">
              <option value="sale">{t(lang, "forSale")}</option>
              <option value="rent">{t(lang, "forRent")}</option>
            </select>
          </div>
          <button onClick={search} className="bg-sand-600 px-6 py-3 text-sm font-bold text-white">
            {t(lang, "search")}
          </button>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-7">
          {[
            ["500+", "LISTINGS"],
            ["100%", "VERIFIED AGENTS"],
            ["4", "CATEGORIES"],
            ["24/7", "WHATSAPP SUPPORT"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-base font-bold text-brand-900">{n}</div>
              <div className="text-[10.5px] tracking-wider text-[#8a967f]">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-center text-xl font-bold text-brand-900">{t(lang, "explore")}</h2>
        <p className="mx-auto mt-1.5 max-w-md text-center text-[13px] leading-relaxed text-[#5b6b60]">{t(lang, "exploreSub")}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              to={`/properties?category=${c}`}
              className="rounded-2xl p-4 text-center text-white"
              style={{ background: CAT_STYLE[c] }}
            >
              <div className="flex justify-center">{CAT_ICON[c]}</div>
              <b className="mt-1.5 block text-sm">
                {t(lang, c === "house" ? "houses" : c === "plot" ? "plots" : c === "shop" ? "shops" : "offices")}
              </b>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 py-4">
        <h2 className="text-center text-xl font-bold text-brand-900">{t(lang, "featured")}</h2>
        <p className="mx-auto mt-1.5 max-w-md text-center text-[13px] leading-relaxed text-[#5b6b60]">{t(lang, "featuredSub")}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <PropertyCard key={p.id} p={p} lang={lang} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/properties" className="inline-block rounded-full bg-brand-800 px-6 py-2.5 text-sm font-bold text-white">
            {t(lang, "allProperties")} →
          </Link>
        </div>
      </section>

      {/* Why */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-center text-xl font-bold text-brand-900">{t(lang, "why")}</h2>
        <p className="mx-auto mt-1.5 max-w-md text-center text-[13px] leading-relaxed text-[#5b6b60]">{t(lang, "whySub")}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-sand-200 bg-white p-4">
            <h3 className="text-sm font-bold text-brand-900">✓ {t(lang, "verifiedAgent")}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#66756a]">
              Only approved agents can list properties, so every listing is checked before it appears.
            </p>
          </div>
          <div className="rounded-2xl border border-sand-200 bg-white p-4">
            <h3 className="text-sm font-bold text-brand-900">💬 WhatsApp & Call</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#66756a]">
              Contact the agent directly on WhatsApp or phone — no middleman, no waiting.
            </p>
          </div>
          <div className="rounded-2xl border border-sand-200 bg-white p-4">
            <h3 className="text-sm font-bold text-brand-900">🌐 English & اردو</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#66756a]">
              Use Makaanly in English or Urdu, whichever you are comfortable with.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
