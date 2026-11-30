import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { t } from "../i18n";
import { loginAgent } from "../store";
import AuthLayout from "../components/AuthLayout";

const labelCls = "mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#8a958d]";

export default function Login({ lang }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("agent");
  const [showPass, setShowPass] = useState(false);
  const [googleNote, setGoogleNote] = useState(false);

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
    <AuthLayout lang={lang}>
      <div className="rounded-3xl bg-white p-7 text-[#16362a] shadow-soft">
        <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-[#8a958d]">{t(lang, "welcomeBack")}</span>
        <h1 className="mt-2 font-display text-[26px] font-extrabold tracking-tight text-brand-900">{t(lang, "signInTo")}</h1>
        <p className="mt-1 text-[13px] text-[#7c8a7e]">{t(lang, "pickUp")}</p>

        <div className="mt-5 grid grid-cols-2 rounded-xl bg-sand-100 p-1">
          {[
            ["buyer", t(lang, "buyerTenant")],
            ["agent", t(lang, "agentLoginTab")],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-lg py-2 text-[13px] font-bold transition ${
                tab === key ? "bg-white text-brand-800 shadow-card" : "text-[#8a958d]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <form onSubmit={submit} className="mt-5 space-y-4">
          <div>
            <label className={labelCls}>{t(lang, "emailAddress")}</label>
            <div className="flex items-center gap-2.5 rounded-xl border border-sand-200 bg-white px-3.5 py-2.5 transition focus-within:border-brand-600">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8a958d" strokeWidth="2" className="shrink-0">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>{t(lang, "password")}</label>
            <div className="flex items-center gap-2.5 rounded-xl border border-sand-200 bg-white px-3.5 py-2.5 transition focus-within:border-brand-600">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8a958d" strokeWidth="2" className="shrink-0">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              <input
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t(lang, "password")}
                className="w-full bg-transparent text-sm outline-none"
              />
              <button type="button" onClick={() => setShowPass((v) => !v)} aria-label="Show password" className="shrink-0 text-[#8a958d]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-[13px]">
            <label className="flex cursor-pointer items-center gap-2 text-[#5b6b60]">
              <input type="checkbox" className="h-4 w-4 rounded accent-[#0f5b3b]" />
              {t(lang, "rememberMe")}
            </label>
            <a href="https://wa.me/923348470113" target="_blank" rel="noreferrer" className="font-bold text-brand-800">
              {t(lang, "forgotPassword")}
            </a>
          </div>

          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 py-3 text-sm font-bold text-white transition hover:bg-brand-900">
            {t(lang, "signIn")} →
          </button>
        </form>

        <div className="mt-5 flex items-center gap-3 text-[11px] text-[#9aa79e]">
          <span className="h-px flex-1 bg-sand-200" />
          {t(lang, "orContinueWith")}
          <span className="h-px flex-1 bg-sand-200" />
        </div>
        <button
          type="button"
          onClick={() => setGoogleNote(true)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-sand-200 bg-white py-3 text-sm font-bold text-brand-900 transition hover:bg-sand-50"
        >
          <span className="font-display text-[15px] font-extrabold text-[#4285f4]">G</span>
          {t(lang, "continueGoogle")}
        </button>
        {googleNote && <p className="mt-2 text-center text-xs text-[#7c8a7e]">{t(lang, "googleSoon")}</p>}

        <p className="mt-5 text-center text-[13px] text-[#7c8a7e]">
          {t(lang, "newToMakaanly")}{" "}
          <Link to="/register" className="font-bold text-brand-800">
            {t(lang, "createAccount")}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
