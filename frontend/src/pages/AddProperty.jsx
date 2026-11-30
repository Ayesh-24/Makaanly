import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { CATEGORIES, formatPrice, generateDescription } from "../data/properties";
import { addProperty, currentAgent } from "../store";

const inputCls =
  "w-full rounded-xl border border-sand-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-600";
const labelCls = "mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#8a958d]";

const CATEGORY_LABEL = { house: "houses", plot: "plots", shop: "shops", office: "offices" };

export default function AddProperty({ lang }) {
  const navigate = useNavigate();
  const agent = currentAgent();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: "",
    category: "house",
    purpose: "sale",
    price: "",
    area: "",
    areaUnit: "Marla",
    beds: "",
    baths: "",
    location: "",
    description: "",
  });
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [images, setImages] = useState([]);

  if (!agent) {
    return (
      <main className="mx-auto max-w-md px-4 py-12 text-center">
        <p className="text-sm text-[#5b6b60]">{t(lang, "loginRequired")}</p>
        <Link to="/login" className="mt-4 inline-block rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900">
          {t(lang, "signIn")}
        </Link>
      </main>
    );
  }

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function aiDescription() {
    set("description", generateDescription(form));
  }

  // Read phone photos, shrink them (max 1000px, JPEG) so uploads stay small.
  function onPhotos(e) {
    const files = [...e.target.files].slice(0, 5 - images.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          setImages((prev) => [...prev, canvas.toDataURL("image/jpeg", 0.78)].slice(0, 5));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    const res = await addProperty({
      title: form.title,
      category: form.category,
      purpose: form.purpose,
      price: Number(form.price),
      area: Number(form.area),
      areaUnit: form.areaUnit,
      beds: Number(form.beds) || 0,
      baths: Number(form.baths) || 0,
      location: form.location.includes("Pakpattan") ? form.location : `${form.location}, Pakpattan`,
      description: form.description || generateDescription(form),
      images,
    });
    if (res.error) {
      setError(String(res.error).includes("verified") ? t(lang, "onlyVerified") : t(lang, "serverError"));
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <main className="mx-auto max-w-md px-4 py-12 text-center">
        <p className="rounded-xl border border-brand-200 bg-brand-100 px-4 py-3 text-sm text-brand-800">
          {t(lang, "propertyAdded")}
        </p>
        <button
          onClick={() => navigate("/properties")}
          className="mt-4 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900"
        >
          {t(lang, "allProperties")}
        </button>
      </main>
    );
  }

  const steps = [
    { n: "01", title: t(lang, "step1Title"), sub: t(lang, "step1Sub") },
    { n: "02", title: t(lang, "step2Title"), sub: t(lang, "step2Sub") },
    { n: "03", title: t(lang, "step3Title"), sub: t(lang, "step3Sub") },
  ];
  const stepTitles = [t(lang, "tellAboutProperty"), t(lang, "step2Title"), t(lang, "step3Title")];

  const trustItems = [
    {
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#e58a0a" strokeWidth="2">
          <path d="M12 3 5 5.5v5c0 4.6 3 7.9 7 9.5 4-1.6 7-4.9 7-9.5v-5Z" />
          <path d="m9 11.5 2 2 4-4.5" />
        </svg>
      ),
      text: t(lang, "trustMarketplace"),
    },
    {
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#e58a0a" strokeWidth="2.4" strokeLinecap="round">
          <path d="m4.5 12.5 5 5 10-11" />
        </svg>
      ),
      text: t(lang, "noHiddenFees"),
    },
    {
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#e58a0a" strokeWidth="2.2">
          <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
          <circle cx="12" cy="10" r="2.6" />
        </svg>
      ),
      text: t(lang, "builtForPakpattan"),
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-white px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.13em] text-brand-800">
            <span className="h-1.5 w-1.5 rounded-full bg-sand-600" />
            {t(lang, "forVerifiedAgents")}
          </span>
          <h1 className="mt-4 font-display text-[36px] font-extrabold leading-[1.02] tracking-tight text-brand-900 sm:text-[48px]">
            {t(lang, "putPropertyA")}
            <br />
            <span className="font-serif font-semibold italic tracking-normal">{t(lang, "putPropertyB")}</span>
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6c776f]">{t(lang, "putPropertySub")}</p>
        </div>
        <ul className="space-y-2.5 text-sm font-medium text-[#33463b]">
          {trustItems.map((item, i) => (
            <li key={i} className="flex items-center gap-2.5">
              {item.icon}
              {item.text}
            </li>
          ))}
        </ul>
      </div>

      {error && <p className="mt-6 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="mt-8 grid overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-soft lg:grid-cols-[300px_1fr]">
        {/* Green steps panel */}
        <div className="flex flex-col bg-brand-900 p-7 text-white">
          <span className="font-mono text-[10px] font-medium tracking-[0.15em] text-white/55">{t(lang, "listAProperty")}</span>
          <h2 className="mt-3 font-display text-[26px] font-extrabold leading-tight tracking-tight">
            {t(lang, "threeStepsA")}
            <br />
            <span className="text-sand-400">{t(lang, "threeStepsB")}</span>
          </h2>
          <div className="mt-7 flex-1">
            {steps.map((s, i) => {
              const active = step === i + 1;
              const doneStep = step > i + 1;
              return (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => doneStep && setStep(i + 1)}
                  className={`flex w-full items-start gap-3 border-t border-white/12 py-4 text-left ${doneStep ? "cursor-pointer" : "cursor-default"}`}
                >
                  <span className={`font-mono text-[11px] font-medium ${active ? "text-sand-400" : "text-white/45"}`}>{s.n}</span>
                  <span>
                    <b className={`block text-sm ${active ? "text-white" : "text-white/65"}`}>{s.title}</b>
                    <span className="mt-0.5 block text-[11px] text-white/45">{s.sub}</span>
                  </span>
                  {doneStep && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f2bd5a" strokeWidth="2.6" strokeLinecap="round" className="ml-auto mt-0.5">
                      <path d="m4.5 12.5 5 5 10-11" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex items-center gap-2 border-t border-white/12 pt-4 text-[12px] text-white/70">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f2bd5a" strokeWidth="2">
              <path d="M12 3 5 5.5v5c0 4.6 3 7.9 7 9.5 4-1.6 7-4.9 7-9.5v-5Z" />
              <path d="m9 11.5 2 2 4-4.5" />
            </svg>
            {t(lang, "liveRightAway")}
          </div>
        </div>

        {/* Form side */}
        <form onSubmit={submit} className="p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-sand-100 pb-4">
            <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-[#8a958d]">
              {t(lang, "stepWord")} 0{step} {t(lang, "ofWord")} 03
            </span>
            <h3 className="font-display text-lg font-bold tracking-tight text-brand-900">{stepTitles[step - 1]}</h3>
          </div>

          {step === 1 && (
            <div className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{t(lang, "whatListing")}</label>
                  <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {t(lang, CATEGORY_LABEL[c])}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>{t(lang, "listingPurpose")}</label>
                  <select value={form.purpose} onChange={(e) => set("purpose", e.target.value)} className={inputCls}>
                    <option value="sale">{t(lang, "forSale")}</option>
                    <option value="rent">{t(lang, "forRent")}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelCls}>{t(lang, "title")}</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => set("title", e.target.value)}
                  placeholder="e.g. Sunlit family home in Green Town"
                  className={inputCls}
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className={labelCls}>{t(lang, "shortDesc")}</label>
                  <button type="button" onClick={aiDescription} className="text-[12px] font-bold text-sand-600">
                    {t(lang, "generateDesc")}
                  </button>
                </div>
                <textarea
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder={t(lang, "descPlaceholder")}
                  rows={4}
                  className={inputCls}
                />
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={!form.title.trim()}
                  onClick={() => setStep(2)}
                  className="flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {t(lang, "continueBtn")} →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="mt-6 space-y-4">
              <div>
                <label className={labelCls}>{t(lang, "address")}</label>
                <input required value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Al Fareed Garden" className={inputCls} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{t(lang, "price")}</label>
                  <input type="number" required value={form.price} onChange={(e) => set("price", e.target.value)} placeholder="8500000" className={inputCls} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelCls}>{t(lang, "area")}</label>
                    <input type="number" required value={form.area} onChange={(e) => set("area", e.target.value)} placeholder="5" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>{t(lang, "areaUnit")}</label>
                    <select value={form.areaUnit} onChange={(e) => set("areaUnit", e.target.value)} className={inputCls}>
                      <option>Marla</option>
                      <option>Kanal</option>
                      <option>Sq Ft</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelCls}>{t(lang, "bedrooms")}</label>
                  <input type="number" value={form.beds} onChange={(e) => set("beds", e.target.value)} placeholder="3" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>{t(lang, "bathrooms")}</label>
                  <input type="number" value={form.baths} onChange={(e) => set("baths", e.target.value)} placeholder="2" className={inputCls} />
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <button type="button" onClick={() => setStep(1)} className="rounded-xl border border-sand-200 bg-white px-5 py-3 text-sm font-bold text-brand-800">
                  ← {t(lang, "backBtn")}
                </button>
                <button
                  type="button"
                  disabled={!form.location.trim() || !form.price || !form.area}
                  onClick={() => setStep(3)}
                  className="flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {t(lang, "continueBtn")} →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="mt-6 space-y-4">
              <div>
                <label className={labelCls}>{t(lang, "addPhotos")}</label>
                <label className="flex cursor-pointer items-center justify-center rounded-xl border border-dashed border-sand-300 bg-sand-50 px-3 py-5 text-sm font-semibold text-brand-800">
                  📷 {t(lang, "addPhotosHint")}
                  <input type="file" accept="image/*" multiple onChange={onPhotos} className="hidden" />
                </label>
                {images.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {images.map((src, i) => (
                      <div key={i} className="relative h-16 w-20 overflow-hidden rounded-lg">
                        <img src={src} alt="" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setImages(images.filter((_, j) => j !== i))}
                          className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-[11px] font-bold text-white"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-sand-200 bg-sand-50 p-4">
                <span className={labelCls}>{t(lang, "reviewListing")}</span>
                <b className="block font-display text-[15px] font-bold text-brand-900">{form.title}</b>
                <span className="mt-1 block text-[13px] text-[#5b6b60]">
                  {t(lang, CATEGORY_LABEL[form.category])} · {form.purpose === "rent" ? t(lang, "forRent") : t(lang, "forSale")} ·{" "}
                  {formatPrice(Number(form.price) || 0, form.purpose)}
                </span>
                <span className="mt-0.5 block text-[13px] text-[#5b6b60]">
                  {form.location}, Pakpattan · {form.area} {form.areaUnit}
                  {form.beds ? ` · ${form.beds} ${t(lang, "beds")}` : ""}
                  {form.baths ? ` · ${form.baths} ${t(lang, "baths")}` : ""}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button type="button" onClick={() => setStep(2)} className="rounded-xl border border-sand-200 bg-white px-5 py-3 text-sm font-bold text-brand-800">
                  ← {t(lang, "backBtn")}
                </button>
                <button className="flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-900">
                  {t(lang, "submitProperty")} →
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
