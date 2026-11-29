import logo from "../assets/logo.webp";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { registerAgent } from "../store";

const inputCls =
  "w-full rounded-lg border border-sand-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-600";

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
    <main className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-2xl border border-sand-200 bg-white p-6">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="Makaanly" className="h-9 w-9 rounded-lg object-cover" />
          <h1 className="text-lg font-extrabold text-brand-900">{t(lang, "agentRegister")}</h1>
        </div>
        <p className="mt-3 text-[12.5px] leading-relaxed text-[#7c8a7e]">{t(lang, "registerNote")}</p>
        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
        <form onSubmit={submit} className="mt-5 space-y-3">
          <input required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder={t(lang, "fullName")} className={inputCls} />
          <input type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} placeholder={t(lang, "email")} className={inputCls} />
          <input required value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder={t(lang, "phone")} className={inputCls} />
          <input value={form.agency} onChange={(e) => set("agency", e.target.value)} placeholder={t(lang, "agency")} className={inputCls} />
          <input type="password" required minLength={6} value={form.password} onChange={(e) => set("password", e.target.value)} placeholder={t(lang, "password")} className={inputCls} />
          <button className="w-full rounded-lg bg-brand-800 py-2.5 text-sm font-bold text-white">{t(lang, "createAccount")}</button>
        </form>
        <p className="mt-4 text-center text-[13px] text-[#7c8a7e]">
          {t(lang, "alreadyAgent")}{" "}
          <Link to="/login" className="font-bold text-brand-800">{t(lang, "signIn")}</Link>
        </p>
      </div>
    </main>
  );
}
