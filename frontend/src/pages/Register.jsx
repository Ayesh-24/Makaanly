import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { registerAgent } from "../store";
import AuthLayout from "../components/AuthLayout";

const inputCls =
  "w-full rounded-xl border border-sand-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-600";
const labelCls = "mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#8a958d]";

export default function Register({ lang }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", agency: "" });
  const [error, setError] = useState("");

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e) {
    e.preventDefault();
    const res = await registerAgent(form);
    if (res.error === "exists") {
      setError(t(lang, "accountExists"));
      return;
    }
    if (res.error) {
      setError(t(lang, "serverError"));
      return;
    }
    navigate("/add-property");
    window.location.reload();
  }

  return (
    <AuthLayout lang={lang}>
      <div className="rounded-3xl bg-white p-7 text-[#16362a] shadow-soft">
        <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-[#8a958d]">{t(lang, "welcomeBack")}</span>
        <h1 className="mt-2 font-display text-[26px] font-extrabold tracking-tight text-brand-900">{t(lang, "createAccountTitle")}</h1>
        <p className="mt-1 text-[13px] text-[#7c8a7e]">{t(lang, "joinMakaanly")}</p>
        <p className="mt-3 rounded-xl bg-brand-50 px-3 py-2 text-[12.5px] leading-relaxed text-brand-800">{t(lang, "registerNote")}</p>
        {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <form onSubmit={submit} className="mt-5 space-y-4">
          <div>
            <label className={labelCls}>{t(lang, "fullName")}</label>
            <input required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder={t(lang, "fullName")} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>{t(lang, "emailAddress")}</label>
            <input type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>{t(lang, "phone")}</label>
            <input required value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="03xx xxxxxxx" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>{t(lang, "agency")}</label>
            <input value={form.agency} onChange={(e) => set("agency", e.target.value)} placeholder={t(lang, "agency")} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>{t(lang, "password")}</label>
            <input type="password" required minLength={6} value={form.password} onChange={(e) => set("password", e.target.value)} placeholder={t(lang, "password")} className={inputCls} />
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 py-3 text-sm font-bold text-white transition hover:bg-brand-900">
            {t(lang, "createAccount")} →
          </button>
        </form>
        <p className="mt-5 text-center text-[13px] text-[#7c8a7e]">
          {t(lang, "alreadyAgent")}{" "}
          <Link to="/login" className="font-bold text-brand-800">
            {t(lang, "signIn")}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
