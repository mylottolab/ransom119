// 🚨 2026-12-09 랜섬119 긴급 신고 — 감염된 회사가 가장 먼저 보는 화면 (위브앱 가림 서버로 접수)
import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { AlertTriangle, ArrowRight, CheckCircle2, LoaderCircle, PhoneCall, PlugZap, ShieldAlert, Unplug } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { translate, useLanguage } from "@/lib/i18n";
import { LEAD_ERRORS, SITE, submitLead, telHref } from "@/lib/site-config";

const FIRST_STEPS = [
  { icon: Unplug, title: "감염된 PC · 서버를 네트워크에서 떼어 내세요", text: "랜선을 뽑고 와이파이를 끕니다. 다른 PC와 NAS로 번지는 것을 막습니다." },
  { icon: PlugZap, title: "외장 디스크 · 공유 폴더 연결을 끊으세요", text: "아직 멀쩡한 백업과 자료를 지키는 것이 가장 중요합니다." },
  { icon: ShieldAlert, title: "돈을 보내거나 협상하기 전에 먼저 상담하세요", text: "돈을 보내도 파일이 돌아온다는 보장이 없습니다." },
  { icon: AlertTriangle, title: "화면과 협박 안내문을 사진으로 남기세요", text: "바뀐 파일 확장자, 안내문 파일 이름이 원인 확인에 도움이 됩니다." },
];
const SYMPTOMS = ["파일 이름 · 확장자가 바뀜", "파일이 열리지 않음", "돈을 요구하는 안내문", "서버 · NAS 접속 안 됨", "자료를 공개하겠다는 협박", "잘 모르겠음"];
const FOUND = ["방금 (1시간 안)", "오늘", "어제", "며칠 전"];
const BACKUP = ["따로 떼어 둔 백업 있음", "백업 있으나 같이 감염 의심", "백업 없음", "모르겠음"];
const PCS = ["1~10대", "11~50대", "51~200대", "201~1,000대", "1,000대 넘음"];
const STORAGE = ["NAS", "사내 파일 서버", "클라우드 저장소", "각자 PC"];

export default function UrgentPage() {
  const { language } = useLanguage();
  const t = (s: string) => translate(language, s);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [err, setErr] = useState("");
  const [no, setNo] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const f = new FormData(e.currentTarget);
    const all = (k: string) => f.getAll(k).map(String);
    const v = (k: string) => String(f.get(k) || "").trim();
    if (!f.get("consent")) { setStatus("error"); setErr(t(LEAD_ERRORS.consent)); return; }
    setStatus("submitting"); setErr("");
    try {
      const r = await submitLead({
        kind: "urgent", topic: "감염 긴급 신고",
        company: v("company"), name: v("name"), phone: v("phone"), email: v("email"),
        symptoms: all("symptoms"), found: v("found"), backup: v("backup"), pcs: v("pcs"), storage: all("storage"),
        message: v("message"), lang: language, consent: true,
      });
      if (!r?.ok) throw new Error(t(LEAD_ERRORS[r?.error || ""] || "접수하지 못했어요. 잠시 뒤 다시 시도해 주세요."));
      setNo(r.no || ""); setStatus("success"); window.scrollTo(0, 0);
    } catch (x) {
      setStatus("error");
      setErr(x instanceof Error && !/^server/.test(x.message) ? x.message : t("접수하지 못했어요. 잠시 뒤 다시 시도해 주세요."));
    }
  }

  const field = "mt-2 h-12 w-full rounded-lg border border-[#d9e2ed] bg-white px-4 text-[15px] text-[#12233d] outline-none transition focus:border-[#d23f2c] focus:ring-4 focus:ring-red-100";
  const label = "block text-[13px] font-semibold text-[#34465f]";
  const chip = "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#d9e2ed] bg-white px-4 text-[13.5px] font-semibold text-[#34465f] has-[:checked]:border-[#d23f2c] has-[:checked]:bg-red-50 has-[:checked]:text-[#a3281a]";

  return (
    <div className="flex min-h-[100dvh] flex-col break-keep bg-[#f6f9fc] text-[#12233d]">
      <Navbar />
      <main className="flex-1 pt-[88px]">
        <section className="bg-[#2a0f0c] text-white">
          <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
            <p className="inline-flex items-center gap-2 rounded-full border border-red-200/25 bg-red-100/10 px-3.5 py-2 text-[11px] font-bold tracking-[.18em] text-[#ffb4a6]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff6b55]" /> {SITE.hotlineName} · {t("긴급 신고")}</p>
            <h1 className="mt-6 text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-tight tracking-[-.04em]">{t("랜섬웨어에 감염됐나요?")}<br /><span className="text-[#ff8a75]">{t("먼저, 번지는 것부터 막으세요.")}</span></h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#f3cfc8]">{t("아래 네 가지를 먼저 해 두시고, 상황을 남겨 주시면 담당자가 바로 전화드립니다.")}</p>
            {SITE.phone && <a href={telHref(SITE.phone)} className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#e0452f] px-6 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#f0563f]" data-testid="link-urgent-call"><PhoneCall className="h-5 w-5" /> {t("지금 전화하기")} {SITE.phone}</a>}
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {FIRST_STEPS.map(({ icon: Icon, title, text }, i) => (
                <div key={title} className="flex gap-4 rounded-xl border border-white/10 bg-white/[.06] p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e0452f]/20 text-[#ff9a86]"><Icon className="h-5 w-5" /></span>
                  <div><p className="font-mono text-[11px] font-bold text-[#ff9a86]">0{i + 1}</p><h2 className="mt-1 text-[15px] font-bold leading-snug">{t(title)}</h2><p className="mt-1.5 text-[13px] leading-6 text-[#e9c3bb]">{t(text)}</p></div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-[#d8aaa1]">{t("공식 신고 창구도 함께 이용하세요: 한국인터넷진흥원(KISA) 118 상담센터 · 보호나라(boho.or.kr)")}</p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          {status === "success" ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-[0_18px_50px_rgba(13,39,74,0.08)]" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight">{t("긴급 신고가 접수되었습니다")}</h2>
              <p className="mt-2 text-sm text-[#55687e]">{t("담당자가 곧 전화드립니다. 그동안 감염된 PC를 네트워크에서 떼어 둔 상태로 기다려 주세요.")}</p>
              {no && <><p className="mt-6 text-xs font-semibold text-[#55687e]">{t("접수번호")}</p><p className="mt-1 font-mono text-3xl font-bold tracking-wider text-[#d23f2c]" data-testid="text-urgent-no">{no}</p><p className="mt-2 text-xs text-[#55687e]">{t("이 번호와 연락처 끝 4자리로 진행 상황을 확인할 수 있습니다.")}</p></>}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href={`/status?no=${encodeURIComponent(no)}`} className="inline-flex items-center gap-2 rounded-lg bg-[#155fc1] px-5 py-3 text-sm font-bold text-white">{t("진행 조회")} <ArrowRight className="h-4 w-4" /></Link>
                {SITE.phone && <a href={telHref(SITE.phone)} className="inline-flex items-center gap-2 rounded-lg border border-[#d9e2ed] px-5 py-3 text-sm font-bold"><PhoneCall className="h-4 w-4" /> {SITE.phone}</a>}
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="rounded-2xl border border-[#dce5ef] bg-white p-5 shadow-[0_18px_50px_rgba(13,39,74,0.08)] sm:p-8" data-testid="form-urgent">
              <h2 className="text-xl font-extrabold tracking-tight text-[#0d2340]">{t("긴급 신고 접수")}</h2>
              <p className="mt-1 text-sm text-[#687a90]">{t("연락처만 정확하면 됩니다. 나머지는 아는 만큼만 적어 주세요.")}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className={label}>{t("회사 · 기관 이름")} *<input className={field} name="company" required autoComplete="organization" /></label>
                <label className={label}>{t("담당자 이름")} *<input className={field} name="name" required autoComplete="name" /></label>
                <label className={label}>{t("연락처")} *<input className={field} name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="010-0000-0000" /></label>
                <label className={label}>{t("이메일")}<input className={field} name="email" type="email" autoComplete="email" /></label>
              </div>
              <fieldset className="mt-6"><legend className={label}>{t("보이는 증상 (여러 개 고르셔도 됩니다)")}</legend>
                <div className="mt-2 flex flex-wrap gap-2">{SYMPTOMS.map((s) => <label key={s} className={chip}><input type="checkbox" name="symptoms" value={s} className="h-4 w-4 accent-[#d23f2c]" />{t(s)}</label>)}</div>
              </fieldset>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <label className={label}>{t("언제 알았나요?")}<select className={field} name="found" defaultValue=""><option value="">{t("선택")}</option>{FOUND.map((x) => <option key={x} value={x}>{t(x)}</option>)}</select></label>
                <label className={label}>{t("백업이 있나요?")}<select className={field} name="backup" defaultValue=""><option value="">{t("선택")}</option>{BACKUP.map((x) => <option key={x} value={x}>{t(x)}</option>)}</select></label>
                <label className={label}>{t("PC 수")}<select className={field} name="pcs" defaultValue=""><option value="">{t("선택")}</option>{PCS.map((x) => <option key={x} value={x}>{t(x)}</option>)}</select></label>
              </div>
              <fieldset className="mt-6"><legend className={label}>{t("자료를 어디에 두나요?")}</legend>
                <div className="mt-2 flex flex-wrap gap-2">{STORAGE.map((s) => <label key={s} className={chip}><input type="checkbox" name="storage" value={s} className="h-4 w-4 accent-[#d23f2c]" />{t(s)}</label>)}</div>
              </fieldset>
              <label className={`${label} mt-6`}>{t("상황 설명 (안내문 내용 · 바뀐 확장자 등)")}<textarea className="mt-2 min-h-28 w-full resize-y rounded-lg border border-[#d9e2ed] bg-white px-4 py-3 text-[15px] outline-none focus:border-[#d23f2c] focus:ring-4 focus:ring-red-100" name="message" maxLength={3000} /></label>
              <p className="mt-4 rounded-lg border-l-4 border-[#c8a649] bg-[#fbf6ec] px-4 py-3 text-[13px] leading-6 text-[#5b4a2a]">{t("감염된 파일은 이 화면에 올리지 마세요. 상황은 전화로 확인합니다.")}</p>
              <label className="mt-5 flex items-start gap-2.5 text-[13px] leading-5 text-[#34465f]">
                <input type="checkbox" name="consent" value="1" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#d23f2c]" />
                <span>{t("개인정보 수집 · 이용에 동의합니다. (회사명 · 담당자 · 연락처 · 이메일 · 상황 설명 / 사고 대응 연락 목적 / 상담 종료 후 1년 보관 / 기술 지원을 위해 포체인스에 필요한 범위에서 제공)")} <Link href="/privacy" className="font-semibold text-[#155fc1] underline underline-offset-2">{t("자세히")}</Link></span>
              </label>
              {status === "error" && <p role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{err}</p>}
              <button type="submit" disabled={status === "submitting"} className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-[#d23f2c] text-base font-bold text-white transition hover:bg-[#b93322] disabled:opacity-70" data-testid="button-urgent-submit">
                {status === "submitting" ? <><LoaderCircle className="h-5 w-5 animate-spin" /> {t("접수 중입니다")}</> : <>{t("긴급 신고 접수")} <ArrowRight className="h-5 w-5" /></>}
              </button>
            </form>
          )}
          <div className="mt-8 rounded-xl border border-[#e8d9b8] bg-[#fffaf0] p-5 text-[13.5px] leading-7 text-[#5b4a2a]">
            <b>{t("솔직하게 말씀드립니다.")}</b> {t("NullScan · ByteDock 은 미리 설치해 둔 환경에서 랜섬웨어를 막고 되돌리는 제품입니다. 설치 전에 이미 암호화된 파일은 랜섬웨어 종류와 남은 백업에 따라 복구가 어려울 수 있으며, 복구를 약속드리지 않습니다. 대신 번지는 것을 막고, 가능한 방법을 함께 찾고, 다음 공격은 막을 수 있게 돕겠습니다.")}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
