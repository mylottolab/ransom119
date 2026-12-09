import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  CloudOff,
  Database,
  FileLock2,
  Fingerprint,
  GitBranch,
  Landmark,
  LockKeyhole,
  Network,
  ServerCrash,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Factory,
  Scale,
  Cpu,
  UserRound,
  Waypoints,
  Workflow,
  ScanSearch,
  ScrollText,
  KeyRound,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SecurityContactForm from "@/components/security-contact-form";
import { translate, useLanguage } from "@/lib/i18n";

const incidentStats = [
  { value: "82%", label: "국내 기업이 최근 1년간 보안 사고 경험", note: "최근 연도 기준" },
  { value: "약 39억원", label: "사고 1건당 평균 피해액", note: "평균 손실 규모" },
  { value: "2.2개월", label: "사고 이후 평균 복구 기간", note: "업무 정상화까지" },
  { value: "74%", label: "$1m 이상 복구 비용을 지출한 기업", note: "복구 비용 100만 달러 이상" },
];

const principles = [
  {
    title: "Node Structure",
    korean: "중앙 서버를 없애는 구조",
    copy: "사용자가 곧 노드가 됩니다. 한곳에 모인 중앙 서버가 없어 단일 서버 장애나 중앙 관리자 키에 집중되는 취약점을 줄입니다.",
    icon: Network,
    index: "01",
  },
  {
    title: "Ransomware Proof",
    korean: "동시 장악이 어려운 데이터",
    copy: "전체 노드의 51%를 동시에 장악하지 않는 한 파일 변조와 암호화가 불가능하도록 설계된 분산 구조입니다.",
    icon: ShieldCheck,
    index: "02",
  },
  {
    title: "Scalability",
    korean: "조직 규모와 무관한 방어 확장",
    copy: "더미 노드를 추가해 방어력을 높일 수 있습니다. 조직의 규모에 맞춰 분산 네트워크를 확장합니다.",
    icon: Waypoints,
    index: "03",
  },
  {
    title: "Zero-Trust",
    korean: "매번 확인하고, 기록으로 검증",
    copy: "내부 감사자 참여를 필수화하고 투명성 원장으로 무결성을 지속 점검합니다. 역할과 서명에 따라 접근 권한을 확인합니다.",
    icon: Fingerprint,
    index: "04",
  },
];

const accessRoles = [
  { title: "직원 요청자", english: "EMPLOYEE / REQUESTER", action: "파일 접근 요청", icon: UserRound },
  { title: "데이터 소유자", english: "DATA OWNER", action: "1차 승인", icon: FileLock2 },
  { title: "내부 감사자", english: "INTERNAL AUDITOR", action: "필수 디지털 서명", icon: ClipboardCheck },
  { title: "보안 책임자 / 임원", english: "SECURITY OFFICER / EXECUTIVE", action: "긴급 Break-glass 승인", icon: ShieldAlert },
];

const comparison = [
  { category: "암호화 키 관리", centralized: "중앙 관리자 키에 권한 집중", bytedock: "복호화 권한을 네트워크에 분산" },
  { category: "랜섬웨어 대응", centralized: "중앙 서버·키가 공격 표적이 될 수 있음", bytedock: "전체 노드 51% 동시 장악 없이는 파일 변조·암호화 불가" },
  { category: "내부자 정보 유출", centralized: "관리자 권한에 의존", bytedock: "역할별 승인과 내부 감사자 서명 필수" },
  { category: "감사 추적", centralized: "관리자에 의한 기록 변경·삭제 가능성", bytedock: "접근 내역이 블록에 불변 저장" },
  { category: "복구 비용", centralized: "사고 후 복구 비용과 기간 부담", bytedock: "분산 구조로 중앙 서버 장애 표적을 제거" },
];

const industries: { name: string; detail: string; icon: LucideIcon }[] = [
  { name: "금융·보험", detail: "중요 데이터 접근 통제", icon: Landmark },
  { name: "공공·국방", detail: "분리된 환경의 안전한 보관", icon: ShieldCheck },
  { name: "의료·바이오", detail: "민감 연구·진료 데이터 보호", icon: Stethoscope },
  { name: "제조·연구소", detail: "설계·연구 자료의 무결성", icon: Factory },
  { name: "법무·회계", detail: "기밀 문서의 투명한 접근 기록", icon: Scale },
  { name: "IT·플랫폼", detail: "서비스 데이터의 분산 운영", icon: Cpu },
];

const configurations = [
  { name: "Standard", label: "기본형", icon: Blocks, description: "분산 스토리지의 핵심 기능부터 시작하는 구성", features: ["기본 노드 구성", "3개 역할 기반 승인"] },
  { name: "Enterprise", label: "확장형", icon: Network, description: "조직 정책과 접근 체계를 확장하는 구성", features: ["더미 노드 확장", "6개 역할 구성", "SSO 연동"] },
  { name: "On-Premise", label: "독립 구축형", icon: ServerCrash, description: "내부 인프라와 보안 정책에 맞춘 구축", features: ["폐쇄망 구축", "독립 네트워크 배포"] },
];

const adoptionSteps = [
  { title: "사전 진단", english: "ASSESS", copy: "조직의 데이터와 보안 환경을 함께 살펴봅니다.", icon: ScanSearch },
  { title: "PoC 구축", english: "VALIDATE", copy: "실제 운영 조건에 맞춰 적용 가능성을 확인합니다.", icon: Workflow },
  { title: "전사 도입", english: "DEPLOY", copy: "검증한 구성과 권한 흐름을 조직 전체로 확장합니다.", icon: GitBranch },
  { title: "운영·감사", english: "OPERATE", copy: "투명성 원장과 함께 운영 및 감사 체계를 이어갑니다.", icon: ScrollText },
];

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reduced ? 0 : 0.52, delay }}
    >
      {children}
    </motion.div>
  );
}

function NetworkIllustration() {
  const { language } = useLanguage();
  const nodes = [
    { x: "50%", y: "8%", label: "NODE 01", kind: "user" },
    { x: "16%", y: "30%", label: "NODE 02", kind: "user" },
    { x: "82%", y: "30%", label: "NODE 03", kind: "dummy" },
    { x: "26%", y: "72%", label: "NODE 04", kind: "user" },
    { x: "74%", y: "72%", label: "NODE 05", kind: "dummy" },
    { x: "50%", y: "92%", label: "NODE 06", kind: "user" },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]" aria-label={translate(language, "파일 조각이 여러 사용자 노드에 분산 저장되는 구조")}>
      <div className="absolute inset-[12%] rounded-full border border-[#8be0df]/15" />
      <div className="absolute inset-[24%] rounded-full border border-dashed border-[#8be0df]/20" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 440 440" fill="none" aria-hidden="true">
        <path d="M220 56 78 150 115 325 220 396 325 325 362 150 220 56Z" stroke="rgba(105,208,213,.28)" strokeWidth="1.5" />
        <path d="M78 150 325 325M362 150 115 325M78 150 362 150M115 325 325 325M220 56 220 396" stroke="rgba(105,208,213,.18)" strokeWidth="1" strokeDasharray="4 7" />
        <circle cx="220" cy="220" r="65" fill="#112f4b" stroke="rgba(120,216,217,.4)" />
      </svg>
      <div className="absolute left-1/2 top-1/2 z-10 flex h-[112px] w-[112px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#83d9d8]/30 bg-[#102c47] text-center shadow-[0_0_0_12px_rgba(100,207,210,.045)]">
        <Database className="h-6 w-6 text-[#8be0df]" />
        <span className="mt-2 font-mono text-[9px] font-bold tracking-[.14em] text-white/85">{translate(language, "FILE SHARDS")}</span>
        <span className="mt-1 text-[9px] text-[#8fb2c6]">{translate(language, "암호화 분산")}</span>
      </div>
      {nodes.map((node, index) => (
        <div
          key={node.label}
          className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
          style={{ left: node.x, top: node.y }}
        >
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${node.kind === "dummy" ? "border-dashed border-[#8ac9da]/50 bg-[#1b3a53]" : "border-[#74cfce]/35 bg-[#153a53]"} text-[#a6e4df] shadow-[0_8px_24px_rgba(0,0,0,.18)]`}>
            {node.kind === "dummy" ? <Blocks className="h-[18px] w-[18px]" /> : <UserRound className="h-[18px] w-[18px]" />}
          </div>
          <span className="rounded bg-[#0b2037]/80 px-1.5 py-0.5 font-mono text-[8px] tracking-wide text-[#9bb7c9]">{node.label}</span>
        </div>
      ))}
      <div className="absolute bottom-[18%] left-1/2 z-10 -translate-x-1/2 rounded-full border border-[#8be0df]/15 bg-[#0d2741] px-3 py-1.5 font-mono text-[8px] tracking-[.13em] text-[#8dd7d8]">{translate(language, "NO CENTRAL SERVER")}</div>
      <div className="absolute right-[3%] top-[9%] flex items-center gap-1.5 rounded-full border border-[#70d5c9]/20 bg-[#0e3c48]/60 px-2.5 py-1.5 text-[9px] font-semibold text-[#91e0d5]"><span className="h-1.5 w-1.5 rounded-full bg-[#83d9c9]" /> {translate(language, "NETWORK ACTIVE")}</div>
      {nodes.map((node, i) => <span key={`${node.label}-dot`} className="absolute h-1 w-1 animate-pulse rounded-full bg-[#83d9d8]" style={{ left: node.x, top: node.y, animationDelay: `${i * 180}ms` }} aria-hidden="true" />)}
    </div>
  );
}

export default function ByteDock() {
  const { language } = useLanguage();
  return (
    <div className="min-h-[100dvh] overflow-hidden bg-[#f6f9fc] text-[#12233d]">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-[#0b1d34] text-white">
          <div className="absolute inset-0 -z-10 opacity-[.2]" style={{ backgroundImage: "linear-gradient(rgba(104,174,218,.14) 1px, transparent 1px),linear-gradient(90deg,rgba(104,174,218,.14) 1px, transparent 1px)", backgroundSize: "54px 54px" }} />
          <div className="absolute -right-40 top-8 -z-10 h-[680px] w-[680px] rounded-full border border-[#5ec6d1]/15 shadow-[0_0_0_75px_rgba(60,160,186,.035),0_0_0_160px_rgba(60,160,186,.025)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-16 pt-28 sm:px-8 md:pb-24 md:pt-36 lg:grid-cols-[1fr_.9fr]">
            <div className="relative z-10">
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="inline-flex items-center gap-2 rounded-full border border-[#76d4d9]/20 bg-[#72d0d5]/[.07] px-4 py-2 text-[11px] font-bold tracking-[.1em] text-[#a4e3e2]" data-testid="text-bytedock-attribution">
                <Blocks className="h-3.5 w-3.5" /> {translate(language, "4Chains Inc. 공식 기술 파트너")}
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.08 }} className="mt-7 text-[clamp(3.5rem,9vw,6.8rem)] font-extrabold leading-[.96] tracking-[-.065em]" data-testid="heading-bytedock-hero">
                Byte<span className="text-[#5cc9d1]">Dock</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.16 }} className="mt-7 max-w-2xl text-[clamp(1.2rem,3vw,1.75rem)] font-bold leading-[1.55] tracking-[-.035em] text-[#edf5fb]" data-testid="text-bytedock-subtitle">
                {translate(language, "랜섬웨어가 무력화되는 공간")}<br className="hidden sm:block" /> — {translate(language, "분산형 Zero-Trust 보안 스토리지")}
              </motion.p>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#a9bfd1] sm:text-base">{translate(language, "파일을 조각내어 사용자 노드에 분산하고, 복호화 권한은 네트워크에 나눕니다. 중앙 서버를 노릴 이유가 없는 저장 구조.")}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#bytedock-inquiry" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#2474d0] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#3689e8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be0df]" data-testid="link-bytedock-consult">{translate(language, "ByteDock 도입 상담 신청")} <ArrowRight className="h-4 w-4" /></a>
                <a href="#how-it-works" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8be0df]" data-testid="link-bytedock-how-it-works">{translate(language, "분산 구조 살펴보기")} <ArrowDown className="h-4 w-4" /></a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] font-semibold tracking-wide text-[#9eb6c9]">
                <span className="inline-flex items-center gap-2"><LockKeyhole className="h-4 w-4 text-[#79d4d6]" /> {translate(language, "Zero-Trust 승인 체계")}</span>
                <span className="hidden h-4 border-l border-white/15 sm:block" />
                <span className="inline-flex items-center gap-2"><Blocks className="h-4 w-4 text-[#79d4d6]" /> {translate(language, "분산 노드 스토리지")}</span>
                <span className="hidden h-4 border-l border-white/15 sm:block" />
                <span className="inline-flex items-center gap-2"><ScrollText className="h-4 w-4 text-[#79d4d6]" /> {translate(language, "불변 투명성 원장")}</span>
              </div>
            </div>
            <Reveal className="relative mx-auto w-full max-w-[500px]">
              <NetworkIllustration />
            </Reveal>
          </div>
          <div className="border-t border-white/[.08] bg-[#08192d]/70">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-[10px] leading-5 text-[#8198ad] sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <span>{translate(language, "분산형 보안 스토리지 · 파일 조각을 사용자 노드에 분산 저장")}</span>
              <a href="#bytedock-inquiry" className="inline-flex w-fit items-center gap-1.5 font-semibold text-[#9ddbdc] hover:text-white">{translate(language, "위브앱솔루션에 문의하기")} <ArrowUpRight className="h-3 w-3" /></a>
            </div>
          </div>
        </section>

        <section className="border-b border-[#dce5ef] bg-white py-7 sm:py-9" aria-labelledby="incident-heading">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="text-[10px] font-extrabold tracking-[.18em] text-[#2671c9]">{translate(language, "THE COST OF CENTRALIZATION")}</p><h2 id="incident-heading" className="mt-1.5 text-sm font-bold text-[#193552] sm:text-base">{translate(language, "보안 사고가 남기는 비용")}</h2></div>
              <p className="text-[10px] text-[#8899aa]">{translate(language, "포티넷 「2026 사이버 보안 기술 격차 보고서」")}</p>
            </div>
            <div className="grid grid-cols-2 divide-x divide-y divide-[#e5ebf1] md:grid-cols-4 md:divide-y-0">
              {incidentStats.map((stat, i) => (
                <div key={stat.value} className="px-4 py-4 sm:px-6" data-testid={`bytedock-stat-${i}`}>
                  <div className="font-mono text-[clamp(1.2rem,3vw,1.7rem)] font-bold tracking-tight text-[#153455]">{stat.value}</div>
                  <p className="mt-1.5 min-h-9 text-xs font-bold leading-5 text-[#344c67]">{translate(language, stat.label)}</p>
                  <p className="mt-1 text-[9px] font-semibold tracking-wide text-[#91a0af]">{translate(language, stat.note)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 py-20 sm:py-24" id="how-it-works">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[.84fr_1.16fr]">
            <Reveal>
              <p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "A DIFFERENT STORAGE MODEL")}</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-.045em] text-[#102744] sm:text-4xl">{translate(language, "중앙에 쌓지 않고,")}<br /><span className="text-[#287ea0]">{translate(language, "네트워크에 나눕니다.")}</span></h2>
              <p className="mt-5 text-sm leading-7 text-[#657a91]">{translate(language, "중앙 집중형 저장소는 관리자 키와 서버 한곳에 권한과 데이터가 모입니다. 서버 장애나 관리자 키 탈취가 발생하면 그 지점이 공격 표적이 됩니다.")}</p>
              <div className="mt-6 space-y-3">
                <div className="flex gap-3 rounded-xl border border-[#e2e9f0] bg-white p-4">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff1e9] text-[#c26a42]"><ServerCrash className="h-4 w-4" /></div>
                  <div><p className="text-sm font-bold text-[#18314e]">{translate(language, "중앙 집중형 저장소")}</p><p className="mt-1 text-xs leading-5 text-[#728399]">{translate(language, "단일 관리자 키와 서버 장애라는 집중 위험")}</p></div>
                </div>
                <div className="flex gap-3 rounded-xl border border-[#cfe5e8] bg-[#f0f8f8] p-4">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d9f0ef] text-[#247b80]"><Network className="h-4 w-4" /></div>
                  <div><p className="text-sm font-bold text-[#18314e]">{translate(language, "ByteDock 분산 저장소")}</p><p className="mt-1 text-xs leading-5 text-[#607a8d]">{translate(language, "파일을 암호화된 조각으로 나누어 사용자 노드에 분산")}</p></div>
                </div>
              </div>
              <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-[#60758a]"><CircleHelp className="mt-1 h-4 w-4 shrink-0 text-[#338896]" /> {translate(language, "복호화 권한도 네트워크에 분산되어 중앙 서버를 단일 표적으로 삼을 수 없습니다.")}</p>
            </Reveal>
            <Reveal delay={0.1} className="relative overflow-hidden rounded-2xl bg-[#0b1d34] px-3 py-4 sm:px-8 sm:py-6">
              <div className="absolute inset-0 opacity-[.16]" style={{ backgroundImage: "radial-gradient(#70cdd0 0.65px, transparent 0.65px)", backgroundSize: "18px 18px" }} />
              <div className="relative z-10 mb-2 flex items-center justify-between px-3">
                <div><p className="font-mono text-[9px] tracking-[.18em] text-[#7fa4bd]">{translate(language, "BYTEDOCK / DISTRIBUTED NETWORK")}</p><p className="mt-1 text-sm font-bold text-white">{translate(language, "한 파일, 여러 노드")}</p></div>
                <span className="rounded-full border border-[#71d4c9]/20 bg-[#2a7d76]/20 px-2.5 py-1 font-mono text-[8px] tracking-wider text-[#9ce5d9]">{translate(language, "DECENTRALIZED")}</span>
              </div>
              <NetworkIllustration />
              <div className="relative z-10 mx-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                {[["01", "암호화"], ["02", "조각 분할"], ["03", "노드 분산"]].map(([num, label]) => <div key={num}><span className="font-mono text-[9px] text-[#73d4d4]">{num}</span><p className="mt-1 text-[10px] font-semibold text-[#b4c9d9]">{translate(language, label)}</p></div>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="scroll-mt-20 bg-[#eaf1f8] py-20 sm:py-24" id="principles">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-10 max-w-2xl"><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "FOUR DESIGN PRINCIPLES")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "저장 방식부터")}<br className="sm:hidden" /> {translate(language, "신뢰의 조건까지")}</h2><p className="mt-4 text-sm leading-7 text-[#657a91]">{translate(language, "노드 분산, 역할 분리, 감사 기록을 하나의 저장 경험으로 연결합니다.")}</p></Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {principles.map((item, i) => {
                const Icon = item.icon;
                return <Reveal key={item.title} delay={i * 0.06}><article className="group flex h-full gap-5 rounded-xl border border-[#d7e2ec] bg-white p-5 transition hover:-translate-y-1 hover:border-[#9bc9d0] hover:shadow-[0_18px_40px_rgba(30,66,107,.08)] sm:p-7" data-testid={`bytedock-principle-${item.index}`}>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf3fb] text-[#206eb7] transition group-hover:bg-[#def1f0] group-hover:text-[#207c80]"><Icon className="h-5 w-5" /></div>
                  <div className="min-w-0"><div className="flex flex-wrap items-baseline gap-x-2 gap-y-1"><span className="font-mono text-[10px] tracking-[.14em] text-[#91a0af]">{item.index}</span><h3 className="font-mono text-sm font-bold text-[#2671a3]">{translate(language, item.title)}</h3></div><h4 className="mt-2 text-base font-bold text-[#18314e]">{translate(language, item.korean)}</h4><p className="mt-2 text-[13px] leading-6 text-[#657a91]">{translate(language, item.copy)}</p></div>
                </article></Reveal>;
              })}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 py-20 sm:py-24" id="access-flow">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-10 max-w-3xl"><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "ROLE-BASED ACCESS")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "파일을 여는 권한도")}<br className="sm:hidden" /> {translate(language, "네트워크로 나눕니다.")}</h2><p className="mt-4 text-sm leading-7 text-[#657a91]">{translate(language, "요청에서 승인까지 역할별 흐름을 거칩니다. 긴급 상황에도 내부 감사자 서명은 필수입니다.")}</p></Reveal>
            <div className="grid gap-3 md:grid-cols-4">
              {accessRoles.map((role, i) => {
                const Icon = role.icon;
                return <Reveal key={role.title} delay={i * 0.06} className="relative">
                  <article className="relative h-full rounded-xl border border-[#dce5ef] bg-white p-5 sm:p-6" data-testid={`bytedock-role-${i}`}>
                    <div className="flex items-center justify-between"><span className="font-mono text-[10px] font-bold tracking-[.15em] text-[#2671c9]">0{i + 1} / {translate(language, role.action === "필수 디지털 서명" ? "REQUIRED" : "ROLE")}</span><Icon className="h-5 w-5 text-[#398c99]" /></div>
                    <p className="mt-5 font-mono text-[9px] tracking-[.12em] text-[#8a9bac]">{translate(language, role.english)}</p>
                    <h3 className="mt-1 text-lg font-bold text-[#18314e]">{translate(language, role.title)}</h3>
                    <p className="mt-2 text-xs font-semibold text-[#267b88]">{translate(language, role.action)}</p>
                    {i < accessRoles.length - 1 && <span className="absolute -right-[15px] top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[#dce5ef] bg-[#f6f9fc] p-1 text-[#6f91a6] md:block"><ChevronRight className="h-4 w-4" /></span>}
                  </article>
                </Reveal>;
              })}
            </div>
            <Reveal className="mt-5">
              <div className="flex flex-col items-start gap-4 rounded-xl border border-[#d7e6ea] bg-[#edf7f6] p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d8efeb] text-[#247d7b]"><KeyRound className="h-5 w-5" /></div>
                <div><p className="text-[10px] font-extrabold tracking-[.17em] text-[#2e8b87]">{translate(language, "MANDATORY AUDITOR SIGNATURE")}</p><p className="mt-1 text-base font-extrabold leading-7 text-[#143a4a] sm:text-lg">{translate(language, "내부 감사자의 디지털 서명이 없으면 관리자 단독으로도 파일을 열 수 없다")}</p><p className="mt-1 text-xs leading-5 text-[#5d788a]">{translate(language, "내부 감사자 서명 없이는 복호화가 수학적으로 불가능합니다.")}</p></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="scroll-mt-20 bg-[#0c213a] py-20 text-white sm:py-24" id="transparency-ledger">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
            <Reveal>
                <p className="text-[11px] font-bold tracking-[.2em] text-[#79cbd2]">{translate(language, "TRANSPARENCY LEDGER")}</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-.04em] sm:text-4xl">{translate(language, "접근은 기록되고,")}<br /><span className="text-[#7ad5d4]">{translate(language, "기록은 지워지지 않습니다.")}</span></h2>
              <p className="mt-5 text-sm leading-7 text-[#afc1d2]">{translate(language, "모든 접근 내역을 블록에 불변 저장합니다. 관리자도 기록을 삭제할 수 없어, 투명성 원장은 감사 증거로 활용됩니다.")}</p>
              <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1b465c] text-[#81d8d2]"><ScrollText className="h-5 w-5" /></div>
                <div><p className="text-sm font-bold">{translate(language, "변경할 수 없는 접근 이력")}</p><p className="mt-1 text-xs text-[#8fa9be]">{translate(language, "관리자도 삭제 불가 · 감사 증거로 활용")}</p></div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/10 bg-[#102b49] p-5 shadow-[0_30px_80px_rgba(0,0,0,.2)] sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="font-mono text-[10px] tracking-[.2em] text-[#83a7c5]">{translate(language, "LEDGER / ACCESS RECORDS")}</p><h3 className="mt-2 text-lg font-bold">{translate(language, "투명성 원장")}</h3></div><span className="inline-flex items-center gap-1.5 rounded-full bg-[#1c665f]/30 px-3 py-1.5 text-[10px] font-bold text-[#95dfd4]"><span className="h-1.5 w-1.5 rounded-full bg-[#6cd3be]" /> {translate(language, "IMMUTABLE")}</span></div>
                <div className="mt-5 space-y-3">
                  {[
                    { id: "BLOCK 01842", action: "자료 복호화 승인", role: "내부 감사자 서명 확인", time: "10:42:08" },
                    { id: "BLOCK 01841", action: "파일 접근 요청", role: "데이터 소유자 1차 승인", time: "10:41:52" },
                    { id: "BLOCK 01840", action: "접근 요청 등록", role: "직원 요청자", time: "10:41:36" },
                  ].map((record, i) => <div key={record.id} className="flex flex-col gap-3 rounded-lg border border-white/[.08] bg-white/[.035] p-4 sm:flex-row sm:items-center"><div className="flex min-w-0 flex-1 items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1c4a69] text-[#78d6d3]"><Blocks className="h-4 w-4" /></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-x-2"><span className="font-mono text-[9px] tracking-[.12em] text-[#7999b5]">{record.id}</span><span className="text-[10px] text-[#7dd7d1]">{translate(language, "HASH VERIFIED")}</span></div><p className="mt-1 text-xs font-bold text-[#e4edf4]">{translate(language, record.action)}</p><p className="mt-1 text-[10px] text-[#91a9bd]">{translate(language, record.role)}</p></div></div><div className="flex items-center justify-between border-t border-white/[.07] pt-2 sm:block sm:border-0 sm:pt-0 sm:text-right"><span className="font-mono text-[10px] text-[#7999b5]">{record.time}</span><p className="mt-0 text-[9px] text-[#5e819c] sm:mt-1">{translate(language, i === 0 ? "이전 블록 연결" : "기록 체인 연결")}</p></div></div>)}
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#0b2139] px-4 py-3 text-xs text-[#b6cadb]"><ShieldCheck className="h-4 w-4 text-[#72d4c5]" /> {translate(language, "접근 기록은 블록에 불변 저장되어 삭제할 수 없습니다.")}</div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="scroll-mt-20 py-20 sm:py-24" id="comparison">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-9"><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "CENTRALIZED VS DISTRIBUTED")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "저장 구조가 달라지면,")}<br className="sm:hidden" /> {translate(language, "보안의 전제도 달라집니다.")}</h2></Reveal>
            <Reveal>
              <div className="overflow-hidden rounded-xl border border-[#dce5ef] bg-white shadow-[0_16px_44px_rgba(23,57,91,.06)]">
                <div className="grid grid-cols-[.8fr_1fr_1fr] border-b border-[#dce5ef] bg-[#edf3f8] text-[11px] font-bold text-[#34516c] sm:text-sm"><div className="p-3 sm:p-5">{translate(language, "비교 항목")}</div><div className="border-l border-[#dce5ef] p-3 sm:p-5">{translate(language, "중앙 집중형 저장소")}</div><div className="border-l border-[#dce5ef] bg-[#e6f3f2] p-3 sm:p-5 text-[#1d6d76]">ByteDock</div></div>
                {comparison.map((row, i) => <div key={row.category} className={`grid grid-cols-[.8fr_1fr_1fr] text-[10px] leading-5 sm:text-[13px] sm:leading-6 ${i < comparison.length - 1 ? "border-b border-[#e8edf2]" : ""}`} data-testid={`comparison-row-${i}`}><div className="p-3 font-bold text-[#344c67] sm:p-5">{translate(language, row.category)}</div><div className="border-l border-[#e8edf2] p-3 text-[#75869a] sm:p-5">{translate(language, row.centralized)}</div><div className="border-l border-[#e8edf2] bg-[#f5faf9] p-3 font-semibold text-[#316973] sm:p-5"><span className="inline-flex items-start gap-1.5"><Check className="mt-1 h-3 w-3 shrink-0 text-[#328a90] sm:h-4 sm:w-4" />{translate(language, row.bytedock)}</span></div></div>)}
              </div>
            </Reveal>
            <p className="mt-3 text-[10px] leading-5 text-[#8998a8]">{translate(language, "비교는 각 저장 방식의 구조적 차이를 설명합니다. 세부 적용 방식은 도입 환경에 따라 협의합니다.")}</p>
          </div>
        </section>

        <section className="scroll-mt-20 bg-[#eaf1f8] py-20 sm:py-24" id="industries">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "BUILT FOR SENSITIVE DATA")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "중요한 데이터가 있는 곳에")}</h2></div><p className="max-w-md text-sm leading-6 text-[#657a91]">{translate(language, "민감 정보와 기밀 자료를 다루는 조직을 위한 분산형 저장 방식.")}</p></Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{industries.map((item, i) => {const Icon = item.icon; return <Reveal key={item.name} delay={i * 0.04}><article className="flex items-center gap-4 rounded-xl border border-[#d7e2ec] bg-white p-5 transition hover:border-[#a8c7e5] hover:shadow-[0_12px_28px_rgba(30,66,107,.07)]"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf3fb] text-[#206eb7]"><Icon className="h-5 w-5" /></div><div><h3 className="text-sm font-bold text-[#18314e]">{translate(language, item.name)}</h3><p className="mt-1 text-xs text-[#718399]">{translate(language, item.detail)}</p></div></article></Reveal>;})}</div>
          </div>
        </section>

        <section className="scroll-mt-20 py-20 sm:py-24" id="configurations">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-9 max-w-2xl"><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "DEPLOYMENT OPTIONS")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "조직의 환경에 맞춰 선택하세요.")}</h2><p className="mt-4 text-sm leading-7 text-[#657a91]">{translate(language, "기본 노드 구성부터 폐쇄망 설치까지, 필요한 운영 범위에 맞춰 도입 방식을 협의합니다.")}</p></Reveal>
            <div className="grid items-stretch gap-4 lg:grid-cols-3">
              {configurations.map((config, i) => {
                const Icon = config.icon;
                return <Reveal key={config.name} delay={i * 0.06}><article className={`relative flex h-full flex-col rounded-xl border ${i === 1 ? "border-[#3079c7] shadow-[0_18px_48px_rgba(31,100,172,.11)]" : "border-[#dce5ef]"} bg-white p-6 sm:p-7`} data-testid={`bytedock-config-${config.name.toLowerCase()}`}>
                  {i === 1 && <div className="absolute right-5 top-0 -translate-y-1/2 rounded-full bg-[#226fc1] px-3 py-1 text-[9px] font-bold tracking-wide text-white">{translate(language, "확장 구성")}</div>}
                  <div className="flex items-center justify-between"><span className="font-mono text-xs font-bold tracking-[.17em] text-[#47749f]">{config.name.toUpperCase()}</span><Icon className="h-5 w-5 text-[#328a90]" /></div>
                  <h3 className="mt-3 text-[22px] font-extrabold tracking-tight text-[#142e4b]">{translate(language, config.label)}</h3>
                  <p className="mt-3 min-h-10 text-xs leading-5 text-[#74869a]">{translate(language, config.description)}</p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-[#edf1f5] pt-5">{config.features.map(feature => <li key={feature} className="flex gap-2.5 text-[13px] leading-5 text-[#526a83]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#328a90]" />{translate(language, feature)}</li>)}</ul>
                  <a href="#bytedock-inquiry" className={`mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-lg text-sm font-bold transition ${i === 1 ? "bg-[#1e6fc2] text-white hover:bg-[#155ca5]" : "border border-[#cad8e5] text-[#254765] hover:bg-[#f1f6fa]"}`} data-testid={`link-bytedock-config-${config.name.toLowerCase()}`}>{translate(language, "도입 방식 상담")} <ArrowRight className="h-4 w-4" /></a>
                </article></Reveal>;
              })}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 bg-[#eaf1f8] py-20 sm:py-24" id="adoption">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mb-10 max-w-2xl"><p className="text-[11px] font-extrabold tracking-[.2em] text-[#2671c9]">{translate(language, "ADOPTION JOURNEY")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#102744] sm:text-4xl">{translate(language, "도입은 작게 확인하고,")}<br className="sm:hidden" /> {translate(language, "단계적으로 확장합니다.")}</h2><p className="mt-4 text-sm leading-7 text-[#657a91]">{translate(language, "사전 진단부터 운영·감사까지, 조직의 환경과 도입 범위에 맞춰 진행합니다.")}</p></Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {adoptionSteps.map((step, i) => {const Icon = step.icon; return <Reveal key={step.title} delay={i * .06}><article className="relative h-full rounded-xl border border-[#d5e1ec] bg-white p-5 sm:p-6" data-testid={`bytedock-adoption-step-${i}`}><div className="flex items-center justify-between"><span className="font-mono text-[10px] font-bold tracking-[.16em] text-[#2671c9]">0{i + 1}</span><Icon className="h-5 w-5 text-[#398c99]" /></div><p className="mt-5 font-mono text-[9px] tracking-[.15em] text-[#8a9bac]">{translate(language, step.english)}</p><h3 className="mt-1 text-lg font-bold text-[#18314e]">{translate(language, step.title)}</h3><p className="mt-2 text-xs leading-5 text-[#718399]">{translate(language, step.copy)}</p>{i < adoptionSteps.length - 1 && <span className="absolute -right-[15px] top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[#dce5ef] bg-[#f6f9fc] p-1 text-[#6f91a6] lg:block"><ChevronRight className="h-4 w-4" /></span>}</article></Reveal>;})}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 bg-[#0c213a] py-20 text-white sm:py-24" id="bytedock-inquiry">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr]">
            <Reveal className="pt-4">
              <p className="text-[11px] font-bold tracking-[.2em] text-[#79cbd2]">WEAPP SOLUTION / BYTEDOCK</p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">{translate(language, "ByteDock 도입을")}<br />{translate(language, "상담해 보세요")}</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-[#afc1d2]">{translate(language, "상담 접수와 고객 지원은 위브앱솔루션이 담당합니다. 현재 데이터 환경과 필요한 구축 범위를 알려주세요.")}</p>
              <div className="mt-8 rounded-lg border border-white/10 bg-white/[.04] p-5">
                <p className="text-[10px] font-bold tracking-[.18em] text-[#80a4bf]">{translate(language, "상담 접수 및 고객 지원")}</p>
                <p className="mt-2 text-sm font-semibold text-white">{translate(language, "위브앱솔루션 전담 상담")}</p>
                <p className="mt-1 text-xs leading-5 text-[#9fb5c7]">{translate(language, "문의는 WeApp Solution에서 접수하고 응대합니다.")}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#86d2d5]"><CloudOff className="h-4 w-4" /> {translate(language, "조직 환경에 맞춘 구축 상담")}</div>
            </Reveal>
            <Reveal delay={0.08}><SecurityContactForm variant="bytedock" /></Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
