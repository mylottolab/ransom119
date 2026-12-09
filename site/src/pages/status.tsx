// 🔎 2026-12-09 랜섬119 진행 조회 — 접수번호 + 연락처 끝 4자리 (위브앱 가림 서버 sec_lead_status)
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { translate, useLanguage } from "@/lib/i18n";
import { rpc } from "@/lib/site-config";

const ORDER = ["new", "called", "diag", "quote", "work", "done"] as const;
const STATUS: Record<string, string> = { new: "접수", called: "전화 확인", diag: "진단 · 시범 적용", quote: "견적 · 계약", work: "설치 · 대응 작업", done: "완료", hold: "보류", closed: "종료" };
type Log = { at: string; status: string | null; note: string | null };
type Res = { ok: boolean; no?: string; kind?: string; company?: string; status?: string; logs?: Log[] };

const when = (s: string) => { const d = new Date(s); return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}. ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };

export default function StatusPage() {
  const { language } = useLanguage();
  const t = (s: string) => translate(language, s);
  const initial = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("no") || "" : "";
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<Res | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const no = String(f.get("no") || "").trim().toUpperCase();
    const p4 = String(f.get("p4") || "").replace(/[^0-9]/g, "");
    setErr(""); setRes(null);
    if (!no || p4.length !== 4) { setErr(t("접수번호와 연락처 끝 4자리를 넣어 주세요.")); return; }
    setBusy(true);
    try {
      const r = await rpc<Res>("sec_lead_status", { p_no: no, p_phone4: p4 });
      if (!r?.ok) setErr(t("맞는 신청을 찾지 못했어요. 접수번호와 끝 4자리를 다시 확인해 주세요."));
      else setRes(r);
    } catch { setErr(t("조회하지 못했어요. 잠시 뒤 다시 시도해 주세요.")); }
    setBusy(false);
  }

  const at = res?.status ? ORDER.indexOf(res.status as (typeof ORDER)[number]) : -1;
  const field = "mt-2 h-12 w-full rounded-lg border border-[#d9e2ed] bg-white px-4 font-mono text-[15px] text-[#12233d] outline-none focus:border-[#2474dc] focus:ring-4 focus:ring-blue-100";

  return (
    <div className="flex min-h-[100dvh] flex-col break-keep bg-[#f6f9fc] text-[#12233d]">
      <Navbar />
      <main className="flex-1 pt-[88px]">
        <section className="mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{t("STATUS")}</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744]">{t("신청 진행 조회")}</h1>
          <p className="mt-2 text-sm text-[#647890]">{t("접수번호와 신청할 때 적은 연락처 끝 4자리를 넣어 주세요.")}</p>
          <form onSubmit={onSubmit} className="mt-6 rounded-2xl border border-[#dce5ef] bg-white p-5 shadow-[0_18px_50px_rgba(13,39,74,0.06)] sm:p-7">
            <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
              <label className="block text-[13px] font-semibold text-[#34465f]">{t("접수번호")}<input className={field} name="no" defaultValue={initial} placeholder="S-261209-0001" autoComplete="off" /></label>
              <label className="block text-[13px] font-semibold text-[#34465f]">{t("연락처 끝 4자리")}<input className={field} name="p4" inputMode="numeric" maxLength={4} placeholder="5678" autoFocus={!!initial} /></label>
            </div>
            {err && <p role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{err}</p>}
            <button type="submit" disabled={busy} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#155fc1] text-sm font-bold text-white hover:bg-[#0d4fa9] disabled:opacity-70" data-testid="button-status"><Search className="h-4 w-4" /> {t("조회하기")}</button>
          </form>

          {res && (
            <div className="mt-6 rounded-2xl border border-[#dce5ef] bg-white p-6 sm:p-7" data-testid="status-result">
              <p className="text-[11px] font-bold tracking-[.18em] text-[#2671c9]">{t(res.kind === "urgent" ? "긴급 신고" : "상담 신청")}</p>
              <p className="mt-2 font-mono text-2xl font-bold">{res.no}</p>
              <p className="text-sm text-[#647890]">{res.company}</p>
              <p className="mt-5 text-lg font-extrabold">{t("지금 단계")}: {t(STATUS[res.status || ""] || res.status || "")}</p>
              {at >= 0 && <div className="mt-3 grid grid-cols-6 gap-1">{ORDER.map((s, i) => <div key={s}><div className={`h-1.5 rounded ${i <= at ? "bg-[#1f8a70]" : "bg-[#e3e9f0]"}`} /><p className={`mt-1.5 text-[10.5px] leading-tight ${i === at ? "font-extrabold text-[#12233d]" : "text-[#8a99ab]"}`}>{t(STATUS[s])}</p></div>)}</div>}
              <ol className="mt-6 space-y-4 border-l-2 border-[#e3e9f0] pl-5">
                {(res.logs || []).slice().reverse().map((l, i) => <li key={i} className="relative"><span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-[#1f8a70]" /><p className="font-mono text-[11.5px] text-[#8a99ab]">{when(l.at)}</p><p className="font-bold">{t(l.status ? STATUS[l.status] || l.status : "안내")}</p>{l.note && <p className="text-sm text-[#4b5f76]">{l.note}</p>}</li>)}
              </ol>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
