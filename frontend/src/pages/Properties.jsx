import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { t } from "../i18n";
import { SAMPLE_PROPERTIES, CATEGORIES } from "../data/properties";
import { fetchProperties } from "../store";
import PropertyCard from "../components/PropertyCard";

const CATEGORY_LABEL = { house: "houses", plot: "plots", shop: "shops", office: "offices" };

export default function Properties({ lang }) {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get("location") || "");
  const [barCategory, setBarCategory] = useState(params.get("category") || "all");
  const [barPurpose, setBarPurpose] = useState(params.get("purpose") || "all");
  const [purposes, setPurposes] = useState(() => {
    const p = params.get("purpose");
    return p ? [p] : [];
  });
  const [categories, setCategories] = useState(() => {
    const c = params.get("category");
    return c ? [c] : [];
  });
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);

  const [apiProps, setApiProps] = useState([]);
  useEffect(() => {
    fetchProperties().then(setApiProps);
  }, []);
  const all = [...apiProps, ...SAMPLE_PROPERTIES];

  function toggle(list, setList, value) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function clearAll() {
    setPurposes([]);
    setCategories([]);
    setVerifiedOnly(false);
    setMaxPrice("");
    setQuery("");
    setBarCategory("all");
    setBarPurpose("all");
  }

  function applySearchBar() {
    setCategories(barCategory === "all" ? [] : [barCategory]);
    setPurposes(barPurpose === "all" ? [] : [barPurpose]);
  }

  const countFor = (fn) => all.filter(fn).length;

  let filtered = all.filter((p) => {
    if (categories.length && !categories.includes(p.category)) return false;
    if (purposes.length && !purposes.includes(p.purpose)) return false;
    if (verifiedOnly && !p.verified) return false;
    if (maxPrice && Number(p.price) > Number(maxPrice)) return false;
    if (query && !(p.title + " " + p.location).toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });
  if (sort === "low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "high") filtered = [...filtered].sort((a, b) => b.price - a.price);

  const checkRow = (checked, label, count, onChange) => (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-[#33463b]">
      <span
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition ${
          checked ? "border-brand-700 bg-brand-700 text-white" : "border-sand-300 bg-white"
        }`}
      >
        {checked && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
            <path d="m4.5 12.5 5 5 10-11" />
          </svg>
        )}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span className="flex-1">{label}</span>
      <span className="text-[11px] text-[#9aa79e]">{count}</span>
    </label>
  );

  const fieldLabel = "mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#8a958d]";

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-[#73827a]">
        {t(lang, "searchEyebrow")}
      </span>
      <h1 className="mt-2 font-display text-[34px] font-extrabold leading-[1.02] tracking-tight text-brand-900 sm:text-[42px]">
        {t(lang, "findNextPlace")}
      </h1>
      <p className="mt-2 text-sm text-[#6c776f]">
        {t(lang, "showing")}{" "}
        <b className="text-brand-800">
          {filtered.length} {t(lang, "verifiedAround").split(" ")[0]} {t(lang, "verifiedAround").split(" ")[1]}
        </b>{" "}
        {t(lang, "verifiedAround").split(" ").slice(2).join(" ")}
      </p>

      {/* Search bar */}
      <div className="mt-6 flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card lg:flex-row lg:items-stretch">
        <div className="flex flex-1 items-center gap-2.5 border-b border-sand-100 px-4 py-3 lg:border-b-0 lg:border-r">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f5b3b" strokeWidth="2.2" className="shrink-0">
            <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.6" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(lang, "allPakpattan")}
            className="w-full bg-transparent text-sm font-semibold text-brand-900 outline-none placeholder:text-[#8a958d]"
          />
        </div>
        <div className="flex flex-1 items-center gap-2.5 border-b border-sand-100 px-4 py-3 lg:border-b-0 lg:border-r">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f5b3b" strokeWidth="2.2" className="shrink-0">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <select
            value={barCategory}
            onChange={(e) => setBarCategory(e.target.value)}
            className="w-full appearance-none bg-transparent text-sm font-semibold text-brand-900 outline-none"
          >
            <option value="all">{t(lang, "anyProperty")}</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {t(lang, CATEGORY_LABEL[c])}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-1 items-center gap-2.5 px-4 py-3">
          <span className="h-2 w-2 shrink-0 rounded-full bg-sand-600" />
          <select
            value={barPurpose}
            onChange={(e) => setBarPurpose(e.target.value)}
            className="w-full appearance-none bg-transparent text-sm font-semibold text-brand-900 outline-none"
          >
            <option value="all">
              {t(lang, "forSale")} / {t(lang, "forRent")}
            </option>
            <option value="sale">{t(lang, "forSale")}</option>
            <option value="rent">{t(lang, "forRent")}</option>
          </select>
        </div>
        <button
          onClick={applySearchBar}
          className="m-2 flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-8 py-3 text-sm font-bold text-white transition hover:bg-brand-900"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          {t(lang, "search")}
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[230px_1fr]">
        {/* Sidebar filters */}
        <aside className={showFilters ? "" : "hidden lg:block"}>
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-[17px] font-bold tracking-tight text-brand-900">{t(lang, "refineSearch")}</h2>
            <button onClick={clearAll} className="text-[12px] font-semibold text-sand-600 hover:text-sand-700">
              {t(lang, "clearAll")}
            </button>
          </div>

          <div className="mt-5">
            <span className={fieldLabel}>{t(lang, "listingType")}</span>
            {checkRow(purposes.includes("sale"), t(lang, "forSale"), countFor((p) => p.purpose === "sale"), () =>
              toggle(purposes, setPurposes, "sale")
            )}
            {checkRow(purposes.includes("rent"), t(lang, "forRent"), countFor((p) => p.purpose === "rent"), () =>
              toggle(purposes, setPurposes, "rent")
            )}
          </div>

          <div className="mt-5 border-t border-sand-100 pt-5">
            <span className={fieldLabel}>{t(lang, "propertyCategory")}</span>
            {CATEGORIES.map((c) =>
              checkRow(categories.includes(c), t(lang, CATEGORY_LABEL[c]), countFor((p) => p.category === c), () =>
                toggle(categories, setCategories, c)
              )
            )}
          </div>

          <div className="mt-5 border-t border-sand-100 pt-5">
            <span className={fieldLabel}>{t(lang, "maxPrice")}</span>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="10000000"
              className="w-full rounded-xl border border-sand-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-600"
            />
          </div>

          <button
            onClick={() => setVerifiedOnly((v) => !v)}
            className={`mt-6 flex w-full items-start gap-2.5 rounded-2xl p-3.5 text-left transition ${
              verifiedOnly ? "bg-brand-700 text-white" : "bg-[#e9f4e9] text-brand-900"
            }`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0">
              <path d="M12 3 5 5.5v5c0 4.6 3 7.9 7 9.5 4-1.6 7-4.9 7-9.5v-5Z" />
              <path d="m9 11.5 2 2 4-4.5" />
            </svg>
            <span>
              <b className="block text-[13px]">{t(lang, "onlyVerifiedAgents")}</b>
              <span className={`mt-0.5 block text-[11px] ${verifiedOnly ? "text-white/75" : "text-[#6c776f]"}`}>
                {t(lang, "onlyVerifiedSub")}
              </span>
            </span>
          </button>
        </aside>

        {/* Results */}
        <section>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-3">
              <span className="text-[13px] text-[#6c776f]">
                {filtered.length} {t(lang, "results")}
              </span>
              <button
                onClick={() => setShowFilters((v) => !v)}
                className="flex items-center gap-1.5 rounded-lg bg-[#e9f4e9] px-3 py-1.5 text-[12px] font-bold text-brand-800 lg:hidden"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h13M20 18h0" />
                  <circle cx="16" cy="6" r="2" />
                  <circle cx="10" cy="12" r="2" />
                  <circle cx="18" cy="18" r="2" />
                </svg>
                {t(lang, "filters")}
              </button>
            </span>
            <label className="flex items-center gap-1.5 text-[13px] text-[#6c776f]">
              {t(lang, "sortBy")}:
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-transparent font-bold text-brand-800 outline-none"
              >
                <option value="recommended">{t(lang, "sortRecommended")}</option>
                <option value="low">{t(lang, "sortLowHigh")}</option>
                <option value="high">{t(lang, "sortHighLow")}</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <p className="mt-10 text-center text-sm text-[#7c8a7e]">{t(lang, "noResults")}</p>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {filtered.map((p) => (
                <PropertyCard key={p.id} p={p} lang={lang} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
