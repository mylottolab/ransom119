import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, BadgeCheck, BarChart3, BrainCircuit, Check, ChevronRight, CircleDot, FileSearch, Fingerprint, Handshake, LifeBuoy, LockKeyhole, Radar, ScanEye, ShieldAlert, ShieldCheck, Siren, Workflow } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SecurityContactForm from "@/components/security-contact-form";
import logoIcon from "@assets/logo_icon_transparent.png";
import { useEffect, useState, type ReactNode } from "react";
import { translate, useLanguage } from "@/lib/i18n";
import { SITE, telHref } from "@/lib/site-config";

const metrics = [
  { value: 99.7, suffix: "%", label: "AI 탐지 정확도", detail: "행동 기반 위협 탐지" },
  { value: 8, suffix: "분 이내", label: "인증서 발급 시간", detail: "사고 대응 증빙 발급" },
  { value: 20, suffix: "종", label: "AI 공격 벡터 커버리지", detail: "다양한 공격 경로 분석" },
  { value: 91.3, suffix: "%", label: "이미지 PII F1 스코어", detail: "이미지 내 민감정보 탐지" },
];

function CountMetric({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (reducedMotion) { setCount(value); return; }
    let frame = 0;
    let start = 0;
    let raf = 0;
    const animate = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Number((value * eased).toFixed(1)));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && frame === 0) { frame = 1; raf = requestAnimationFrame(animate); }
    }, { threshold: 0.5 });
    const element = document.getElementById(`metric-${value}`);
    if (element) observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); };
  }, [reducedMotion, value]);
  const displayed = Number.isInteger(value) ? Math.round(count) : count.toFixed(1);
  return <>{displayed}<span className="ml-1 text-[0.55em] font-semibold text-[#5d7898]">{suffix}</span></>;
}

const serviceCards = [
  { icon: Radar, index: "01", title: "해킹공격 AI 자동 대응", intro: "공격의 징후를 읽고, 확산 전에 대응합니다.", points: ["공격 감지 즉시 AI 자동 대응", "행동 기반 분석으로 알려지지 않은 공격도 실시간 탐지", "AI 탐지 정확도 99.7%", "20종 공격 벡터 대응"], tone: "blue" },
  { icon: Workflow, index: "02", title: "랜섬웨어 초기 자동 대응 및 복구", intro: "Freeze로 격리하고, Thaw로 업무를 되돌립니다.", points: ["감염 초기 Freeze로 즉시 동결해 피해 확산 차단", "위협 제거 후 Thaw로 다운타임 없이 복원", "디지털 포렌식 침해 분석", "8분 이내 인증서 발급"], tone: "teal" },
  { icon: FileSearch, index: "03", title: "대응 컨설팅", intro: "기술 대응 이후 필요한 의사결정까지 함께합니다.", points: ["피해 규모 산정 및 증거 보전", "몸값 요구 대응 방향 검토", "KISA·금융감독원 신고 지원", "사이버보험 청구 자료 준비 지원", "필요 시 법률 전문가 안내"], tone: "navy" },
];

const products = [
  { number: "01", name: "NullScan Assessment", eyebrow: "SECURITY POSTURE", icon: BarChart3, copy: ["DCSM 방법론 기반 보안 진단", "0–100점 정량 평가", "우선순위별 취약점 개선 로드맵", "경영진용 보고서 자동 생성"] },
  { number: "02", name: "NullGuard AI", eyebrow: "AUTONOMOUS DEFENSE", icon: BrainCircuit, copy: ["Freeze / Thaw 다운타임 없는 복구", "행동 기반 AI 이상 징후 탐지", "8분 이내 대응 인증서 발급"] },
  { number: "03", name: "Connector CLI", eyebrow: "EDGE SENSOR", icon: ScanEye, copy: ["경량 네트워크 엣지 센서", "실시간 트래픽 분석", "이미지 PII F1 91.3%", "20종 공격 벡터 분석"] },
];

const steps = ["탐지&격리", "포렌식분석", "대응컨설팅", "복구&복원", "재발방지"];
const levels = [
  { name: "BRONZE", range: "40–59점", title: "기본 통제 기반", text: "주요 보안 공백을 파악하고 우선 개선 항목을 정리합니다.", color: "border-[#bd8c63]" },
  { name: "SILVER", range: "60–74점", title: "관리 체계 정착", text: "핵심 통제가 운영되며 반복 가능한 대응 절차를 갖춥니다.", color: "border-[#8da4b8]" },
  { name: "GOLD", range: "75–89점", title: "능동적 방어", text: "위협을 지속적으로 점검하고 조직의 대응 역량을 높입니다.", color: "border-[#c8a649]" },
  { name: "PLATINUM", range: "90–100점", title: "회복 탄력성 강화", text: "높은 수준의 통제와 개선 사이클을 안정적으로 유지합니다.", color: "border-[#5c9a9a]" },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reduced ? 0 : 0.55, delay }}>{children}</motion.div>;
}

export default function Home() {
  const { language } = useLanguage();
  return (
    <div className="min-h-[100dvh] overflow-hidden bg-[#f6f9fc] text-[#12233d]">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-[#0a1b32] text-white">
          <div className="absolute inset-0 -z-10 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(106,163,220,.12) 1px, transparent 1px),linear-gradient(90deg,rgba(106,163,220,.12) 1px, transparent 1px)", backgroundSize: "58px 58px" }} />
          <div className="absolute -right-48 top-[-10rem] -z-10 h-[600px] w-[600px] rounded-full border border-cyan-200/10 shadow-[0_0_0_60px_rgba(48,133,191,.04),0_0_0_130px_rgba(48,133,191,.025)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
            <div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-100/[0.07] px-3.5 py-2 text-[11px] font-bold tracking-[.2em] text-[#9dddeb]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#52c9bd]" /> {translate(language, "WAS · 랜섬웨어 전문 대응 기업")}
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .08 }} className="max-w-3xl text-[clamp(2.5rem,6vw,4.6rem)] font-extrabold leading-[1.15] tracking-[-.055em] text-white" data-testid="heading-was-hero">
                {translate(language, "랜섬웨어 공격,")}<br /><span className="text-[#62c9dc]">{translate(language, "탐지부터 대응까지")}</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .18 }} className="mt-6 max-w-[640px] text-base leading-[1.9] text-[#b7c8db] sm:text-lg" data-testid="text-was-hero-subhead">
                {translate(language, "AI 기반 사전 방어부터 사고 발생 시 초기 대응·복구·대응 컨설팅까지, WAS가 랜섬웨어의 모든 단계를 함께합니다.")}
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .32 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#inquiry" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2675d5] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(16,103,205,.28)] transition hover:bg-[#3588e9]" data-testid="link-hero-inquiry">{translate(language, "보안 상담 요청")} <ArrowRight className="h-4 w-4" /></a>
                <Link href="/urgent" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e0452f] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(224,69,47,.3)] transition hover:bg-[#f0563f]" data-testid="link-hero-urgent"><Siren className="h-4 w-4" /> {translate(language, "지금 감염됐어요 · 긴급 신고")}</Link>
                <Link href="/nullscan" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10" data-testid="link-hero-nullscan">{translate(language, "NullScan 플랫폼")} <ChevronRight className="h-4 w-4" /></Link>
              </motion.div>
              <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10"><ShieldCheck className="h-5 w-5 text-[#76d2d0]" /></div>
                <p className="text-xs leading-relaxed text-[#9db0c5]">{translate(language, "사고의 전 과정을 한 흐름으로")}<br /><span className="font-semibold text-white">{translate(language, "방어 · 분석 · 컨설팅 · 복구")}</span></p>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .2 }} className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center">
              <div className="absolute inset-[10%] rounded-full border border-[#7dd5e0]/20" />
              <div className="absolute inset-[20%] rounded-full border border-dashed border-[#7dd5e0]/25" />
              <div className="absolute inset-[31%] rounded-full bg-[#0e3558] shadow-[0_0_90px_rgba(38,160,199,.22)]" />
              <motion.div className="absolute inset-[14%] rounded-full border border-[#71d6dc]/40" animate={{ rotate: 360 }} transition={{ duration: 26, repeat: Infinity, ease: "linear" }} />
              <div className="absolute left-[9%] top-[31%] h-2 w-2 rounded-full bg-[#64ddd1] shadow-[0_0_18px_#64ddd1]" />
              <div className="absolute right-[8%] bottom-[27%] h-2 w-2 rounded-full bg-[#6bb7ef] shadow-[0_0_18px_#6bb7ef]" />
                <img src={logoIcon} alt="WeApp Solution WAS" className="relative z-10 h-40 w-40 object-contain drop-shadow-[0_12px_32px_rgba(0,105,230,.28)] sm:h-52 sm:w-52" />
              <div className="absolute right-0 top-[17%] rounded-lg border border-white/10 bg-[#102a46]/90 px-4 py-3 shadow-xl backdrop-blur"><div className="flex items-center gap-2 text-xs font-bold text-white"><span className="h-1.5 w-1.5 rounded-full bg-[#53d1be]" /> {translate(language, "AI DEFENSE ACTIVE")}</div><p className="mt-1 text-[10px] tracking-wide text-[#92aec8]">{translate(language, "Behavior monitoring")}</p></div>
              <div className="absolute bottom-[12%] left-0 rounded-lg border border-white/10 bg-[#102a46]/90 px-4 py-3 shadow-xl backdrop-blur"><p className="text-[10px] tracking-[.15em] text-[#83a9cb]">{translate(language, "RESPONSE PATH")}</p><p className="mt-1 text-xs font-bold text-white">{translate(language, "Detect · Contain · Recover")}</p></div>
            </motion.div>
          </div>
          <div className="border-t border-white/10 bg-[#0c2039]/80">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 px-5 sm:px-8 md:grid-cols-4 md:divide-y-0">
              {metrics.map((metric) => <div key={metric.label} id={`metric-${metric.value}`} className="px-4 py-6 sm:px-6 md:py-7" data-testid={`metric-${metric.value}`}><div className="font-mono text-[clamp(1.4rem,3vw,2rem)] font-bold tracking-tight text-white"><CountMetric value={metric.value} suffix={translate(language, metric.suffix)} /></div><div className="mt-1.5 text-xs font-bold leading-snug text-[#d7e5f2] sm:text-sm">{translate(language, metric.label)}</div><div className="mt-1 text-[10px] text-[#7f9ab5] sm:text-xs">{translate(language, metric.detail)}</div></div>)}
            </div>
          </div>
        </section>

        <section className="border-b border-[#f1d3cc] bg-[#fff3f0]" aria-label="emergency">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3"><span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e0452f] text-white"><Siren className="h-5 w-5" /></span><div><p className="text-[15px] font-extrabold text-[#8f2414]">{translate(language, "지금 감염됐나요? 먼저 감염된 PC를 네트워크에서 떼어 내세요.")}</p><p className="mt-0.5 text-[13px] text-[#9b4a3e]">{translate(language, "랜선을 뽑고 와이파이를 끈 뒤, 돈을 보내기 전에 먼저 상담하세요.")}</p></div></div>
            <div className="flex shrink-0 flex-wrap gap-2">{SITE.phone && <a href={telHref(SITE.phone)} className="inline-flex items-center gap-2 rounded-lg border border-[#e0452f] px-4 py-2.5 text-sm font-bold text-[#c23a26]">{SITE.phone}</a>}<Link href="/urgent" className="inline-flex items-center gap-2 rounded-lg bg-[#e0452f] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#c93a25]" data-testid="link-strip-urgent">{SITE.hotlineName} {translate(language, "긴급 신고")} <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </section>

        <section className="scroll-mt-24 py-20 sm:py-24" id="services">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-10 max-w-2xl">
              <p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "WAS RESPONSE SERVICES")}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "공격 전부터 사고 이후까지,")}<br className="hidden sm:block" /> {translate(language, "대응의 빈틈을 줄입니다")}</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#647890]">{translate(language, "기술 중심의 즉각적인 대응과 복구, 사고 이후의 대응 컨설팅을 하나의 체계로 연결합니다.")}</p>
            </Reveal>
            <div className="grid gap-4 lg:grid-cols-3">
              {serviceCards.map((item, i) => {
                const Icon = item.icon;
                return <Reveal key={item.index} delay={i * .08}><article className="group h-full rounded-xl border border-[#dce5ef] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#a9c9e9] hover:shadow-[0_18px_40px_rgba(30,66,107,.09)] sm:p-7" data-testid={`card-service-${item.index}`}>
                  <div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf3ff] text-[#1c6cc5]"><Icon className="h-5 w-5" /></span><span className="font-mono text-xs font-bold tracking-widest text-[#a6b5c5]">{item.index}</span></div>
                  <h3 className="mt-6 text-[19px] font-bold tracking-tight text-[#132a46]">{translate(language, item.title)}</h3><p className="mt-2 min-h-[46px] text-sm leading-6 text-[#687d94]">{translate(language, item.intro)}</p>
                  <ul className="mt-5 space-y-3 border-t border-[#edf1f5] pt-5">{item.points.map(point => <li key={point} className="flex gap-2.5 text-[13px] leading-5 text-[#3d536e]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3189a0]" />{translate(language, point)}</li>)}</ul>
                </article></Reveal>;
              })}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 relative overflow-hidden bg-[#eaf1f8] py-20 sm:py-24" id="nullscan-platform">
          <div className="absolute right-[-8rem] top-[-8rem] h-[360px] w-[360px] rounded-full border border-[#80a8d1]/20 shadow-[0_0_0_55px_rgba(60,116,172,.04),0_0_0_110px_rgba(60,116,172,.03)]" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "NULLSCAN PLATFORM")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "NullScan — AI 기반 랜섬웨어 차단 플랫폼")}</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#60758c]">{translate(language, "4chains Inc.의 NullScan 기술을 기반으로 한 기업용 보안 솔루션입니다.")}</p></div>
              <Link href="/nullscan" className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#1767be] hover:text-[#0e4c91]" data-testid="link-nullscan-details">{translate(language, "플랫폼 자세히 보기")} <ArrowRight className="h-4 w-4" /></Link>
            </Reveal>
            <div className="grid gap-4 lg:grid-cols-3">
              {products.map((product, i) => { const Icon = product.icon; return <Reveal key={product.number} delay={i * .08}><article className="h-full rounded-xl border border-[#d4e0eb] bg-white/90 p-6 shadow-[0_8px_28px_rgba(21,59,95,.04)] sm:p-7" data-testid={`card-product-${product.number}`}><div className="flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#edf5fc] text-[#216fbc]"><Icon className="h-5 w-5" /></div><span className="font-mono text-[10px] tracking-[.18em] text-[#879bb0]">{translate(language, product.eyebrow)}</span></div><h3 className="mt-5 text-lg font-bold text-[#132a46]">{product.name}</h3><ul className="mt-4 space-y-3">{product.copy.map(line => <li key={line} className="flex gap-2 text-[13px] leading-5 text-[#60748b]"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#35a0a7]" />{translate(language, line)}</li>)}</ul></article></Reveal>; })}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-[#102a46] py-16 text-white sm:py-20" id="incident-response">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
              <div><p className="text-[11px] font-bold tracking-[.2em] text-[#73c9d3]">{translate(language, "INCIDENT RESPONSE")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{translate(language, "대응은 순서가")}<br />{translate(language, "명확해야 합니다")}</h2><p className="mt-4 max-w-md text-sm leading-7 text-[#a9bbce]">{translate(language, "상황을 통제하고 원인을 확인한 뒤, 복구와 재발 방지까지 단계적으로 진행합니다.")}</p></div>
              <div className="grid gap-2 sm:grid-cols-5">{steps.map((step, i) => <div key={step} className="relative flex items-center gap-3 rounded-lg border border-white/10 bg-white/[.045] p-4 sm:flex-col sm:items-start sm:gap-8 sm:p-4"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#75cbd1]/40 font-mono text-xs font-bold text-[#8ad9d7]">{String(i + 1).padStart(2, "0")}</div><p className="text-sm font-bold">{translate(language, step)}</p>{i < steps.length - 1 && <ArrowRight className="ml-auto h-4 w-4 text-[#7495b1] sm:absolute sm:right-[-11px] sm:top-5 sm:z-10 sm:bg-[#102a46]" />}</div>)}</div>
            </Reveal>
          </div>
        </section>

        <section className="scroll-mt-24 py-20 sm:py-24" id="response-consulting">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
            <Reveal><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "CONSULTING & INCIDENT SUPPORT")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "사고 이후의")}<br />{translate(language, "복잡한 절차도 함께")}</h2><p className="mt-4 text-sm leading-7 text-[#657a91]">{translate(language, "사고 대응 과정에서 필요한 사실관계 정리와 신고 · 보험 청구 준비를 돕습니다.")}</p><div className="mt-8 flex items-center gap-3 rounded-lg border border-[#dbe6f0] bg-white p-4"><LifeBuoy className="h-5 w-5 text-[#2474c9]" /><p className="text-xs leading-5 text-[#60758c]">{translate(language, "기술적 대응과 사고 이후 컨설팅을 하나의 흐름으로 연결해, 상황에 맞는 다음 단계를 함께 검토합니다.")}</p></div></Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {[{icon:FileSearch,title:"피해 규모 산정 및 증거 보전",text:"피해 범위를 정리하고, 대응 과정에서 필요한 증거를 보전합니다."},{icon:Fingerprint,title:"몸값 요구 대응 검토",text:"돈을 보내거나 협상하기 전에 위험과 선택지를 함께 검토하고, 수사기관 신고를 돕습니다."},{icon:ShieldAlert,title:"규제 신고 대응",text:"KISA·개인정보보호법 관련 신고와 금융감독원 보고를 지원합니다."},{icon:BadgeCheck,title:"보험 청구 자료 준비",text:"사이버보험 청구에 필요한 사고 경위 · 피해 자료 정리를 돕습니다."},{icon:Handshake,title:"법률 전문가 안내",text:"법적 검토가 필요하면 변호사 상담을 받으실 수 있도록 안내합니다."}].map((item,i)=>{const Icon=item.icon;return <Reveal key={item.title} delay={i*.05}><article className="flex gap-4 rounded-xl border border-[#dce5ef] bg-white p-5" data-testid={`card-response-consulting-${i}`}><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fb] text-[#246bb3]"><Icon className="h-5 w-5" /></div><div><h3 className="text-sm font-bold text-[#18314e]">{translate(language, item.title)}</h3><p className="mt-2 text-xs leading-5 text-[#6c8096]">{translate(language, item.text)}</p></div></article></Reveal>;})}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 border-y border-[#dde6ef] bg-white py-20 sm:py-24" id="assessment-levels">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-10 max-w-2xl"><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "SECURITY POSTURE")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "점수보다 중요한 건,")}<br className="sm:hidden" /> {translate(language, "다음 행동입니다")}</h2><p className="mt-4 text-sm leading-7 text-[#657a91]">{translate(language, "평가 결과를 조직의 보안 성숙도와 우선 개선 계획으로 연결합니다.")}</p></Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{levels.map((level,i)=><Reveal key={level.name} delay={i*.06}><article className={`h-full rounded-xl border border-[#dce5ef] border-t-[3px] ${level.color} bg-[#f9fbfd] p-5`} data-testid={`card-level-${level.name.toLowerCase()}`}><div className="flex items-center justify-between"><span className="font-mono text-[11px] font-bold tracking-[.14em] text-[#536a82]">{level.name}</span><span className="rounded bg-[#edf2f7] px-2 py-1 font-mono text-xs text-[#546a80]">{translate(language, level.range)}</span></div><h3 className="mt-5 text-base font-bold text-[#18314e]">{translate(language, level.title)}</h3><p className="mt-2 text-xs leading-5 text-[#6d8095]">{translate(language, level.text)}</p></article></Reveal>)}</div>
          </div>
        </section>

        <section className="scroll-mt-24 relative overflow-hidden bg-[#0c213a] py-20 text-white sm:py-24" id="inquiry">
          <div className="absolute -left-24 bottom-[-160px] h-[420px] w-[420px] rounded-full border border-cyan-100/10" />
          <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr]">
            <Reveal className="pt-3"><p className="text-[11px] font-bold tracking-[.2em] text-[#79cbd2]">{translate(language, "TALK TO WAS")}</p><h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">{translate(language, "먼저 상황을")}<br />{translate(language, "함께 살펴보겠습니다")}</h2><p className="mt-5 max-w-md text-sm leading-7 text-[#afc1d2]">{translate(language, "랜섬웨어 대비, 사고 대응 또는 보안 진단에 대해 문의를 남겨주세요. 담당자가 확인 후 안내드립니다.")}</p><div className="mt-8 space-y-4 text-sm text-[#d1dfeb]"><div className="flex items-center gap-3"><CircleDot className="h-4 w-4 text-[#6dc7d2]" /> {translate(language, "문의 내용에 맞는 상담 안내")}</div><div className="flex items-center gap-3"><LockKeyhole className="h-4 w-4 text-[#6dc7d2]" /> {translate(language, "정보는 문의 응대 목적으로 처리")}</div><div className="flex items-center gap-3"><Siren className="h-4 w-4 text-[#6dc7d2]" /> {translate(language, "사고 상황은 문의 내용에 구체적으로 기재")}</div></div><a href="#services" className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#80d1d4] hover:text-white" data-testid="link-services-scroll">{translate(language, "서비스 다시 보기")} <ArrowDownRight className="h-4 w-4" /></a></Reveal>
            <SecurityContactForm variant="home" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
