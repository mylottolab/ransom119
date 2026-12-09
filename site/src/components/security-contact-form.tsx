import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { translate, useLanguage } from "@/lib/i18n";
import { LEAD_ERRORS, submitLead } from "@/lib/site-config";

const SERVICES = [
  { value: "ai-defense", label: "AI방어솔루션" },
  { value: "ransomware-response", label: "랜섬웨어자동대응" },
  { value: "legal-consulting", label: "대응컨설팅" },
  { value: "integrated-package", label: "통합패키지" },
];

const BYTEDOCK_SERVICES = [
  { value: "standard", label: "Standard 구성" },
  { value: "enterprise", label: "Enterprise 구성" },
  { value: "on-premise", label: "On-Premise 구축" },
  { value: "poc", label: "사전 진단 및 PoC" },
];

type SecurityContactFormProps = {
  variant?: "home" | "nullscan" | "bytedock";
};

export default function SecurityContactForm({ variant = "home" }: SecurityContactFormProps) {
  const { language } = useLanguage();
  const isNullscan = variant === "nullscan";
  const isByteDock = variant === "bytedock";
  const services = isByteDock ? BYTEDOCK_SERVICES : SERVICES;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [leadNo, setLeadNo] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const service = String(data.get("service") || "");
    const selectedService = services.find((item) => item.value === service)?.label || service;
    const products = isByteDock ? ["bytedock"] : isNullscan ? ["nullscan"] : [];
    if (!data.get("consent")) {
      setStatus("error");
      setErrorMessage(translate(language, LEAD_ERRORS.consent));
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      // 2026-12-09 랜섬119: 위브앱 가림 서버로 접수(접수번호 발급) — 통합 관리 「랜섬119」 탭에서 확인
      const result = await submitLead({
        kind: "consult",
        topic: (isByteDock ? "ByteDock · " : isNullscan ? "NullScan · " : "") + selectedService,
        company: String(data.get("companyName") || "").trim(),
        name: String(data.get("name") || "").trim(),
        email: String(data.get("email") || "").trim(),
        phone: String(data.get("phone") || "").trim(),
        products,
        message: String(data.get("message") || "").trim(),
        lang: language,
        consent: true,
      });
      if (!result?.ok) throw new Error(translate(language, LEAD_ERRORS[result?.error || ""] || "문의 접수 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요."));
      setLeadNo(result.no || "");
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error && !/^server/.test(error.message) ? error.message : translate(language, "문의 접수에 실패했습니다. 다시 시도해 주세요."));
    }
  }

  const fieldClass = "mt-2 h-12 w-full rounded-lg border border-[#d9e2ed] bg-white px-4 text-sm text-[#12233d] outline-none transition focus:border-[#2474dc] focus:ring-4 focus:ring-blue-100 placeholder:text-[#9aa9ba]";
  const labelClass = "block text-[13px] font-semibold text-[#34465f]";

  return (
    <div className="rounded-2xl border border-[#dce5ef] bg-white p-5 shadow-[0_18px_50px_rgba(13,39,74,0.08)] sm:p-8" data-testid={`form-security-contact-${variant}`}>
      <div className="mb-7 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf3ff] text-[#1764c0]"><ShieldCheck className="h-5 w-5" /></div>
        <div>
          <h3 className="text-xl font-bold tracking-tight text-[#0d2340]">{translate(language, isByteDock ? "ByteDock 도입 상담 신청" : "보안 상담 문의")}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#687a90]">{translate(language, "상황을 남겨주시면 담당자가 확인 후 연락드리겠습니다.")}</p>
        </div>
      </div>
      {status === "success" ? (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900" data-testid="status-contact-success">
          <CheckCircle2 className="mb-3 h-7 w-7 text-emerald-600" />
          <p className="font-bold">{translate(language, "문의가 접수되었습니다.")}</p>
          <p className="mt-1 text-sm text-emerald-800">{translate(language, "담당자가 내용을 확인한 뒤 연락드리겠습니다.")}</p>
          {leadNo && <div className="mt-4 rounded-lg border border-emerald-200 bg-white px-4 py-3">
            <p className="text-xs font-semibold text-emerald-800">{translate(language, "접수번호")}</p>
            <p className="mt-1 font-mono text-xl font-bold tracking-wider text-[#0d2340]" data-testid="text-lead-no">{leadNo}</p>
            <p className="mt-1 text-xs text-emerald-800">{translate(language, "이 번호와 연락처 끝 4자리로 진행 상황을 확인할 수 있습니다.")}</p>
            <Link href={`/status?no=${encodeURIComponent(leadNo)}`} className="mt-2 inline-flex text-sm font-bold text-[#155fc1] underline underline-offset-4">{translate(language, "진행 조회")}</Link>
          </div>}
          <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-bold underline underline-offset-4" data-testid="button-contact-another">{translate(language, "추가 문의하기")}</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" data-testid={`form-contact-${variant}`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>{translate(language, isNullscan ? "성함" : "담당자명")}<input className={fieldClass} name="name" required autoComplete="name" placeholder={translate(language, "홍길동")} data-testid="input-contact-name" /></label>
            <label className={labelClass}>{translate(language, "회사명")}<input className={fieldClass} name="companyName" required autoComplete="organization" placeholder={translate(language, "회사명을 입력해 주세요")} data-testid="input-contact-company" /></label>
            <label className={labelClass}>{translate(language, "이메일")}<input className={fieldClass} name="email" type="email" required autoComplete="email" placeholder="name@company.com" data-testid="input-contact-email" /></label>
            <label className={labelClass}>{translate(language, "연락처")}<input className={fieldClass} name="phone" type="tel" required autoComplete="tel" placeholder={translate(language, "연락처를 입력해 주세요")} data-testid="input-contact-phone" /></label>
          </div>
          <label className={labelClass}>{translate(language, "관심서비스")}
            <select className={fieldClass} name="service" defaultValue="" required data-testid="select-contact-service">
              <option value="" disabled>{translate(language, "관심 서비스를 선택해 주세요")}</option>
              {services.map((service) => <option key={service.value} value={service.value}>{translate(language, service.label)}</option>)}
            </select>
          </label>
          <label className={labelClass}>{translate(language, "문의내용")}<textarea className="mt-2 min-h-32 w-full resize-y rounded-lg border border-[#d9e2ed] bg-white px-4 py-3 text-sm text-[#12233d] outline-none transition focus:border-[#2474dc] focus:ring-4 focus:ring-blue-100 placeholder:text-[#9aa9ba]" name="message" required minLength={5} placeholder={translate(language, "현재 상황과 필요한 지원을 알려주세요.")} data-testid="textarea-contact-message" /></label>
          <label className="flex items-start gap-2.5 text-[13px] leading-5 text-[#34465f]">
            <input type="checkbox" name="consent" value="1" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#155fc1]" data-testid="checkbox-contact-consent" />
            <span>{translate(language, "개인정보 수집 · 이용에 동의합니다. (회사명 · 담당자 · 연락처 · 이메일 · 문의 내용 / 상담 응대 목적 / 상담 종료 후 1년 보관 / 기술 지원을 위해 포체인스에 필요한 범위에서 제공)")} <Link href="/privacy" className="font-semibold text-[#155fc1] underline underline-offset-2">{translate(language, "자세히")}</Link></span>
          </label>
          {status === "error" && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" data-testid="status-contact-error">{errorMessage}</p>}
          <button type="submit" disabled={status === "submitting"} className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#155fc1] px-5 text-sm font-bold text-white transition hover:bg-[#0d4fa9] disabled:cursor-wait disabled:opacity-70" data-testid="button-contact-submit">
            {status === "submitting" ? <><LoaderCircle className="h-4 w-4 animate-spin" /> {translate(language, "접수 중입니다")}</> : <>{translate(language, isByteDock ? "ByteDock 상담 요청" : "보안 상담 요청")} <ArrowRight className="h-4 w-4" /></>}
          </button>
          <p className="text-center text-xs leading-relaxed text-[#8290a1]">{translate(language, "지금 감염된 상황이라면")} <Link href="/urgent" className="font-bold text-[#d23f2c] underline underline-offset-2">{translate(language, "긴급 신고")}</Link>{translate(language, "로 접수해 주세요.")}</p>
        </form>
      )}
    </div>
  );
}
