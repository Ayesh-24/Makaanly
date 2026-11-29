import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { t } from "../i18n";
import { SAMPLE_PROPERTIES, CATEGORIES } from "../data/properties";
import { fetchProperties } from "../store";
import PropertyCard from "../components/PropertyCard";

export default function Properties({ lang }) {
  const [params] = useSearchParams();
  const [category, setCategory] = useState(params.get("category") || "all");
  const [purpose, setPurpose] = useState(params.get("purpose") || "all");
  const [maxPrice, setMaxPrice] = useState("");
  const [query, setQuery] = useState("");

  const [apiProps, setApiProps] = useState([]);
  useEffect(() => {
    fetchProperties().then(setApiProps);
  }, []);
  const all = [...apiProps, ...SAMPLE_PROPERTIES];
  const filtered = all.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (purpose !== "all" && p.purpose !== purpose) return false;
    if (maxPrice && Number(p.price) > Number(maxPrice)) return false;
    if (query && !(p.title + " " + p.location).toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const selectCls =
    "w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600";
  const labelCls = "mb-1 block text-[11px] font-bold tracking-wider text-sand-500";

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-extrabold text-brand-900">{t(lang, "allProperties")}</h1>

      <div className="mt-5 grid gap-3 rounded-2xl border border-sand-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className={labelCls}>{t(lang, "search")}</label>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Al Fareed Garden…" className={selectCls} />
        </div>
        <div>
          <label className={labelCls}>{t(lang, "category")}</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
            <option value="all">{t(lang, "any")}</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {t(lang, c === "house" ? "houses" : c === "plot" ? "plots" : c === "shop" ? "shops" : "offices")}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>{t(lang, "purpose")}</label>
          <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className={selectCls}>
            <option value="all">{t(lang, "any")}</option>
            <option value="sale">{t(lang, "forSale")}</option>
            <option value="rent">{t(lang, "forRent")}</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>{t(lang, "maxPrice")}</label>
          <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="10000000" className={selectCls} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-sm text-[#7c8a7e]">{t(lang, "noResults")}</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PropertyCard key={p.id} p={p} lang={lang} />
          ))}
        </div>
      )}
    </main>
  );
}
