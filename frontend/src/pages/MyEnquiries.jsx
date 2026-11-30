import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { t } from "../i18n";
import { allEnquiries, currentAgent, fetchMyEnquiries } from "../store";

export default function MyEnquiries({ lang }) {
  const agent = currentAgent();
  const [enquiries, setEnquiries] = useState(() => allEnquiries());

  useEffect(() => {
    if (!agent) return;
    fetchMyEnquiries().then((list) => {
      if (list) setEnquiries([...list, ...allEnquiries()]);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!agent) {
    return (
      <main className="mx-auto max-w-md px-4 py-12 text-center">
        <p className="text-sm text-[#5b6b60]">{t(lang, "loginRequired")}</p>
        <Link to="/login" className="mt-4 inline-block rounded-xl bg-brand-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-900">
          {t(lang, "signIn")}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-[28px] font-extrabold tracking-tight text-brand-900">{t(lang, "myEnquiries")}</h1>
      {enquiries.length === 0 ? (
        <p className="mt-6 text-sm text-[#7c8a7e]">{t(lang, "noEnquiries")}</p>
      ) : (
        <div className="mt-6 space-y-3">
          {enquiries.map((e) => (
            <div key={e.id} className="rounded-2xl border border-sand-200 bg-white p-4 shadow-card">
              <div className="flex flex-wrap justify-between gap-2">
                <b className="font-display text-sm font-bold text-brand-900">{e.propertyTitle}</b>
                <span className="text-[11px] text-[#9a8f6d]">{e.date}</span>
              </div>
              <p className="mt-1 text-[13px] text-[#5b6b60]">
                {e.name} · {e.phone}
              </p>
              {e.message && <p className="mt-1.5 text-sm text-[#4b5b50]">{e.message}</p>}
              <a
                href={`https://wa.me/${(e.phone || "").replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2.5 inline-block rounded-lg bg-[#22c55e] px-3.5 py-1.5 text-[12px] font-bold text-white"
              >
                {t(lang, "whatsapp")}
              </a>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
