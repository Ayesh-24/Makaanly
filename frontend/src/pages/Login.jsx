import logo from "../assets/logo.webp";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { loginAgent } from "../store";

const inputCls =
  "w-full rounded-lg border border-sand-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-600";

export default function Login({ lang }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const res = await loginAgent(email, password);
    if (res.error) {
      setError(t(lang, res.error === "failed" ? "serverError" : "invalidLogin"));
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
          <h1 className="text-lg font-extrabold text-brand-900">{t(lang, "agentLogin")}</h1>
        </div>
        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
        <form onSubmit={submit} className="mt-5 space-y-3">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t(lang, "email")} className={inputCls} />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t(lang, "password")} className={inputCls} />
          <button className="w-full rounded-lg bg-brand-800 py-2.5 text-sm font-bold text-white">{t(lang, "signIn")}</button>
        </form>
        <p className="mt-4 text-center text-[13px] text-[#7c8a7e]">
          {t(lang, "newAgent")}{" "}
          <Link to="/register" className="font-bold text-brand-800">{t(lang, "createAccount")}</Link>
        </p>
      </div>
    </main>
  );
}
