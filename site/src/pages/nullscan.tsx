import { Link } from "wouter";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BadgeCheck, Check, ChevronRight, CircleCheck, CloudCog, Gauge, Network, Radio, ScanEye, ShieldCheck, Workflow, Zap } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SecurityContactForm from "@/components/security-contact-form";
import { translate, useLanguage } from "@/lib/i18n";
import { SITE, telHref } from "@/lib/site-config";

const productSpecs = [
  { icon: Gauge, id: "assessment", name: "NullScan Assessment", eyebrow: "QUANTIFIABLE SECURITY", points: ["DCSM 방법론", "0–100점 정량 스코어링", "취약점 우선순위 로드맵", "경영진 보고서 자동 생성"] },
  { icon: ShieldCheck, id: "nullguard", name: "NullGuard AI", eyebrow: "AI DEFENSE & RECOVERY", points: ["Freeze / Thaw 무중단 복구", "행동 기반 AI 이상탐지", "8분 이내 인증서 발급"] },
  { icon: Network, id: "connector", name: "Connector CLI", eyebrow: "LIGHTWEIGHT EDGE SENSOR", points: ["경량 네트워크 엣지 센서", "실시간 트래픽 분석", "이미지 PII F1 91.3%", "20종 공격 벡터"] },
];
const metrics = [
  { value: 99.7, suffix: "%", label: "AI 탐지 정확도", caption: "AI detection accuracy" },
  { value: 8, suffix: "분 이내", label: "인증서 발급 시간", caption: "Response certificate" },
  { value: 20, suffix: "종", label: "AI 공격 시뮬레이션", caption: "Attack simulation coverage" },
  { value: 91.3, suffix: "%", label: "이미지 PII F1 스코어", caption: "Image PII F1 score" },
];
const plans = [
  { name: "STARTER", price: "월 4,870,000원", description: "기본 보안 진단과 위협 감지를 시작하는 팀을 위한 구성", features: ["NullScan Assessment", "기본 위협 탐지", "Connector CLI 5 nodes", "이메일 지원"] },
  { name: "PROFESSIONAL", price: "월 16,680,000원", description: "AI 방어와 복구 자동화를 함께 운영하는 조직에 권장", recommended: true, features: ["NullScan + NullGuard AI", "Freeze / Thaw 복구", "무제한 nodes", "자동 PII 탐지", "자동화된 컴플라이언스 보고서", "전담 컨설턴트"] },
  { name: "ENTERPRISE", price: "별도협의", description: "전용 인프라와 조직 환경에 맞는 구축이 필요한 기업", features: ["온프레미스 / 하이브리드", "전용 인프라 SLA", "24/7 SOC", "SIEM / SOAR 연동"] },
];
// 2026-12-09 포체인스가 실제로 받은 인증만(ISO/IEC 27001 정보보안 · ISO/IEC 27701 개인정보보호) — 다른 표시는 뺐습니다
const certifications = ["ISO/IEC 27001 정보보안 인증", "ISO/IEC 27701 개인정보보호 인증"];
const stages = [
  { title: "Watch", desc: "네트워크와 자산을 지속 관찰", icon: Radio },
  { title: "Detect", desc: "행동 기반 이상 징후 식별", icon: ScanEye },
  { title: "Contain", desc: "확산 전 위협을 격리", icon: Workflow },
  { title: "Recover", desc: "위협 제거 후 시스템 복구", icon: CloudCog },
];

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: reduced ? 0 : .55, delay }}>{children}</motion.div>;
}

function CountMetric({ value, suffix, targetId }: { value: number; suffix: string; targetId: string }) {
  const [count, setCount] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setCount(value);
      return;
    }

    let started = false;
    let animationFrame = 0;
    let startTime = 0;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / 1400, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Number((value * eased).toFixed(1)));
      if (progress < 1) animationFrame = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        animationFrame = requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });
    const element = document.getElementById(targetId);
    if (element) observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [reducedMotion, targetId, value]);

  return <>{Number.isInteger(value) ? Math.round(count) : count.toFixed(1)}<span className="ml-1 text-[.6em] font-semibold text-[#5d7898]">{suffix}</span></>;
}

export default function NullScan() {
  const { language } = useLanguage();
  return (
    <div className="min-h-[100dvh] overflow-hidden bg-[#f6f9fc] text-[#12233d]">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-[#0b1d34] text-white">
          <div className="absolute inset-0 -z-10 opacity-[.22]" style={{ backgroundImage: "linear-gradient(rgba(104,174,218,.15) 1px, transparent 1px),linear-gradient(90deg,rgba(104,174,218,.15) 1px, transparent 1px)", backgroundSize: "54px 54px" }} />
          <div className="absolute -right-24 top-0 -z-10 h-[620px] w-[620px] rounded-full border border-[#5ec6d1]/20 shadow-[0_0_0_70px_rgba(60,160,186,.035),0_0_0_150px_rgba(60,160,186,.025)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1fr_.88fr]">
            <div>
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="inline-flex items-center gap-2 rounded-full border border-[#76d4d9]/20 bg-[#72d0d5]/[.07] px-4 py-2 text-[11px] font-bold tracking-[.14em] text-[#a4e3e2]" data-testid="text-nullscan-reseller">{translate(language, "4CHAINS INC.")} <span className="text-white/35">/</span> {translate(language, "OFFICIAL RESELLER")}</motion.div>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-[#abc0d4] sm:text-base" data-testid="text-official-reseller-position">{translate(language, "위브앱솔루션은 4chains Inc.의 NullScan 플랫폼을 국내 기업에 제공하는 공식 리셀러(Official Reseller)입니다.")}</p>
              <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .1 }} className="mt-8 text-[clamp(2.7rem,7vw,5rem)] font-extrabold leading-[1.1] tracking-[-.055em]" data-testid="heading-nullscan-hero">{translate(language, "랜섬웨어,")}<br /><span className="text-[#5cc9d1]">{translate(language, "AI가 차단합니다")}</span></motion.h1>
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .2 }} className="mt-6 max-w-xl text-base leading-8 text-[#b7c9dc] sm:text-lg" data-testid="text-nullscan-hero-subhead">{translate(language, "정량적 보안 점수화와 AI 방어로 사이버 위협을 근본 차단합니다.")}</motion.p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#pricing" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2474d0] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#3689e8]" data-testid="link-nullscan-pricing">{translate(language, "요금제 확인")} <ArrowRight className="h-4 w-4" /></a>
                <a href="#nullscan-inquiry" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10" data-testid="link-nullscan-consult">{translate(language, "도입 상담 요청")} <ChevronRight className="h-4 w-4" /></a>
              </div>
              <div className="mt-10 flex flex-wrap gap-2">{certifications.map((cert, i) => <div key={cert} className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[.045] px-3 py-2 text-[10px] font-semibold tracking-wide text-[#d4e2ef] sm:text-[11px]" data-testid={`badge-certification-${i}`}><BadgeCheck className="h-3.5 w-3.5 text-[#70d4cc]" />{translate(language, cert)}</div>)}<span className="self-center text-[10px] text-[#8ea6bd] sm:text-[11px]">{translate(language, "4chains Inc. 보유 인증")}</span></div>
            </div>
            <Reveal className="relative mx-auto w-full max-w-[460px]">
              <div className="rounded-2xl border border-white/10 bg-[#102b49]/90 p-5 shadow-[0_30px_80px_rgba(0,0,0,.2)] backdrop-blur sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="font-mono text-[10px] tracking-[.2em] text-[#83a7c5]">{translate(language, "NULLSCAN / RESPONSE LOOP")}</p><h2 className="mt-2 text-lg font-bold">{translate(language, "위협 대응 사이클")}</h2></div><span className="flex items-center gap-2 rounded-full bg-[#1c665f]/30 px-3 py-1.5 text-[10px] font-bold text-[#95dfd4]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6cd3be]" /> {translate(language, "활성")}</span></div>
                <div className="mt-6 space-y-3">{stages.map((stage, i) => {const Icon=stage.icon;return <div key={stage.title} className="relative flex items-center gap-4 rounded-xl border border-white/[.08] bg-white/[.035] p-4" data-testid={`cycle-stage-${stage.title.toLowerCase()}`}><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1c4a69] text-[#78d6d3]"><Icon className="h-5 w-5" /></div><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><span className="text-sm font-bold">{translate(language, stage.title)}</span><span className="font-mono text-[9px] text-[#7999b5]">0{i+1}</span></div><p className="mt-1 text-xs text-[#98b0c6]">{translate(language, stage.desc)}</p></div>{i < stages.length-1 && <span className="absolute bottom-[-16px] left-[34px] z-10 h-4 border-l border-dashed border-[#72c9ce]/50" />}</div>;})}</div>
                <div className="mt-5 flex items-center gap-2 rounded-lg bg-[#0b2139] px-4 py-3 text-xs text-[#b6cadb]"><Zap className="h-4 w-4 text-[#72d4c5]" /> {translate(language, "감지부터 복구까지 연결된 대응")}</div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-b border-[#dce5ef] bg-white py-7 sm:py-9">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#e5ebf1] px-5 sm:px-8 md:grid-cols-4 md:divide-y-0">{metrics.map((item,i)=><div key={item.label} id={`nullscan-metric-${i}`} className="px-4 py-4 sm:px-6" data-testid={`nullscan-metric-${i}`}><div className="font-mono text-xl font-bold tracking-tight text-[#153455] sm:text-2xl"><CountMetric value={item.value} suffix={translate(language, item.suffix)} targetId={`nullscan-metric-${i}`} /></div><p className="mt-1.5 text-xs font-bold text-[#344c67]">{translate(language, item.label)}</p><p className="mt-1 text-[9px] font-semibold tracking-wide text-[#91a0af]">{translate(language, item.caption)}</p></div>)}</div>
        </section>

        <section className="scroll-mt-24 py-20 sm:py-24" id="products">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-10 max-w-2xl"><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "NULLSCAN PLATFORM")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "진단, 방어, 복구를")}<br className="sm:hidden" /> {translate(language, "연결하는 플랫폼")}</h2><p className="mt-4 text-sm leading-7 text-[#657a91]">{translate(language, "기업의 보안 상태를 정량적으로 파악하고, 위협 탐지와 사고 대응을 지원합니다.")}</p></Reveal>
            <div className="grid gap-4 lg:grid-cols-3">{productSpecs.map((product,i)=>{const Icon=product.icon;return <Reveal key={product.id} delay={i*.08}><article className="h-full rounded-xl border border-[#dce5ef] bg-white p-6 transition hover:-translate-y-1 hover:border-[#a8c7e5] hover:shadow-[0_18px_40px_rgba(30,66,107,.08)] sm:p-7" data-testid={`nullscan-product-${product.id}`}><div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf3fb] text-[#206eb7]"><Icon className="h-5 w-5" /></div><span className="font-mono text-[10px] tracking-[.16em] text-[#8a9bac]">{translate(language, product.eyebrow)}</span></div><h3 className="mt-6 text-lg font-bold text-[#18314e]">{product.name}</h3><ul className="mt-5 space-y-3 border-t border-[#edf1f5] pt-5">{product.points.map(point=><li key={point} className="flex gap-2.5 text-[13px] leading-5 text-[#5e738a]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#288a92]" />{translate(language, point)}</li>)}</ul></article></Reveal>;})}</div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-[#eaf1f8] py-20 sm:py-24" id="response-cycle">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
            <Reveal><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "CONTINUOUS RESPONSE")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "Watch → Detect → Contain → Recover")}</h2><p className="mt-4 text-sm leading-7 text-[#657a91]">{translate(language, "위협을 관찰하고 식별해 통제한 뒤, 안전한 복구로 이어지는 대응 흐름입니다.")}</p></Reveal>
                <div className="grid gap-3 sm:grid-cols-2">{stages.map((stage,i)=>{const Icon=stage.icon;return <Reveal key={stage.title} delay={i*.06}><div className="flex items-center gap-4 rounded-xl border border-[#d5e1ec] bg-white p-5" data-testid={`response-cycle-${stage.title.toLowerCase()}`}><div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#edf5fb] text-[#2172b9]"><Icon className="h-5 w-5" /></div><div><p className="font-mono text-[10px] font-bold tracking-[.15em] text-[#2671c9]">0{i+1} / {translate(language, stage.title).toUpperCase()}</p><p className="mt-1 text-xs text-[#667c93]">{translate(language, stage.desc)}</p></div></div></Reveal>;})}</div>
          </div>
        </section>

        <section className="scroll-mt-24 py-20 sm:py-24" id="pricing">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "PLANS")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "조직에 맞는 도입 방식")}</h2><p className="mt-3 text-sm text-[#657a91]">{translate(language, "필요한 진단과 대응 범위에 맞춰 선택하세요.")}</p></div><p className="text-xs text-[#8493a3]">{translate(language, "요금 및 구성은 도입 조건에 따라 협의될 수 있습니다.")}</p></Reveal>
            <div className="grid items-stretch gap-4 lg:grid-cols-3">{plans.map((plan,i)=><Reveal key={plan.name} delay={i*.07}><article className={`relative flex h-full flex-col rounded-xl border ${plan.recommended?"border-[#3079c7] shadow-[0_18px_48px_rgba(31,100,172,.13)]":"border-[#dce5ef]"} bg-white p-6 sm:p-7`} data-testid={`card-plan-${plan.name.toLowerCase()}`}>{plan.recommended&&<div className="absolute right-5 top-0 -translate-y-1/2 rounded-full bg-[#226fc1] px-3 py-1 text-[10px] font-bold tracking-wide text-white" data-testid="badge-plan-recommended">{translate(language, "추천")}</div>}<p className="font-mono text-xs font-bold tracking-[.17em] text-[#47749f]">{plan.name}</p><h3 className="mt-3 text-[22px] font-extrabold tracking-tight text-[#142e4b]">{translate(language, plan.price)}</h3><p className="mt-3 min-h-10 text-xs leading-5 text-[#74869a]">{translate(language, plan.description)}</p><ul className="mt-6 flex-1 space-y-3 border-t border-[#edf1f5] pt-5">{plan.features.map(feature=><li key={feature} className="flex gap-2.5 text-[13px] leading-5 text-[#526a83]"><CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#328a90]" />{translate(language, feature)}</li>)}</ul><a href="#nullscan-inquiry" className={`mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-lg text-sm font-bold transition ${plan.recommended?"bg-[#1e6fc2] text-white hover:bg-[#155ca5]":"border border-[#cad8e5] text-[#254765] hover:bg-[#f1f6fa]"}`} data-testid={`button-plan-${plan.name.toLowerCase()}`}>{translate(language, "상담 문의")} <ArrowRight className="h-4 w-4" /></a></article></Reveal>)}</div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-[#0c213a] py-20 text-white sm:py-24" id="nullscan-inquiry">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr]">
            <Reveal className="pt-4"><p className="text-[11px] font-bold tracking-[.2em] text-[#79cbd2]">{translate(language, "WEAPP SOLUTION / CUSTOMER SUPPORT")}</p><h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">{translate(language, "NullScan 도입을")}<br />{translate(language, "상담해 보세요")}</h2><p className="mt-5 max-w-md text-sm leading-7 text-[#afc1d2]">{translate(language, "상담 접수와 고객 지원은 위브앱솔루션이 담당합니다. 조직의 환경과 필요한 보안 범위를 알려주세요.")}</p><div className="mt-8 rounded-lg border border-white/10 bg-white/[.04] p-5"><p className="text-[10px] font-bold tracking-[.18em] text-[#80a4bf]">{translate(language, "위브앱솔루션 상담 연락처")}</p>{SITE.email && <p className="mt-2 text-sm font-semibold text-white">{translate(language, "이메일")} <a className="text-[#8dd9da] hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}{SITE.phone && <p className="mt-1 text-sm font-semibold text-white">{translate(language, "전화")} <a className="text-[#8dd9da] hover:text-white" href={telHref(SITE.phone)}>{SITE.phone}</a></p>}<p className="mt-2 text-sm"><Link href="/urgent" className="font-bold text-[#ff9a86] hover:text-white">{translate(language, "지금 감염됐다면 · 긴급 신고")} →</Link></p></div><Link href="/" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#86d2d5] hover:text-white" data-testid="link-was-home">{translate(language, "WAS 통합 대응 서비스")} <ArrowRight className="h-4 w-4" /></Link></Reveal>
            <SecurityContactForm variant="nullscan" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
