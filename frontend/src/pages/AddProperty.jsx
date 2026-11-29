import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { CATEGORIES, generateDescription } from "../data/properties";
import { addProperty, currentAgent } from "../store";

const GRADIENTS = {
  house: "linear-gradient(150deg,#bbd8c2,#5b8f6e)",
  plot: "linear-gradient(150deg,#f3d9ae,#c98f3d)",
  shop: "linear-gradient(150deg,#a8d3de,#3d7f96)",
  office: "linear-gradient(150deg,#d3c2e8,#7c5ba8)",
};

const inputCls =
  "w-full rounded-lg border border-sand-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-600";
const labelCls = "mb-1 block text-[11px] font-bold tracking-wider text-sand-500";

export default function AddProperty({ lang }) {
  const navigate = useNavigate();
  const agent = currentAgent();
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
        <Link to="/login" className="mt-4 inline-block rounded-lg bg-brand-800 px-5 py-2.5 text-sm font-bold text-white">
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
      setError(
        String(res.error).includes("verified") ? t(lang, "onlyVerified") : t(lang, "serverError")
      );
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
          className="mt-4 rounded-lg bg-brand-800 px-5 py-2.5 text-sm font-bold text-white"
        >
          {t(lang, "allProperties")}
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-extrabold text-brand-900">{t(lang, "addProperty")}</h1>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}
      <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl border border-sand-200 bg-white p-6">
        <div>
          <label className={labelCls}>{t(lang, "title")}</label>
          <input required value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="5 Marla House — Al Fareed Garden" className={inputCls} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>{t(lang, "category")}</label>
            <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t(lang, c === "house" ? "houses" : c === "plot" ? "plots" : c === "shop" ? "shops" : "offices")}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>{t(lang, "purpose")}</label>
            <select value={form.purpose} onChange={(e) => set("purpose", e.target.value)} className={inputCls}>
              <option value="sale">{t(lang, "forSale")}</option>
              <option value="rent">{t(lang, "forRent")}</option>
            </select>
          </div>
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
        <div>
          <label className={labelCls}>{t(lang, "address")}</label>
          <input required value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Al Fareed Garden" className={inputCls} />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className={labelCls}>{t(lang, "description")}</label>
            <button type="button" onClick={aiDescription} className="text-[12px] font-bold text-sand-600">
              {t(lang, "generateDesc")}
            </button>
          </div>
          <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={4} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>{t(lang, "addPhotos")}</label>
          <label className="flex cursor-pointer items-center justify-center rounded-lg border border-dashed border-sand-300 bg-sand-50 px-3 py-4 text-sm font-semibold text-brand-800">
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
        <button className="w-full rounded-lg bg-brand-800 py-2.5 text-sm font-bold text-white">{t(lang, "submitProperty")}</button>
      </form>
    </main>
  );
}
