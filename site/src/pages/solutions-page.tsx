import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ArrowRight, BarChart3, BrainCircuit, FileSearch, Radar, ScanEye, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "wouter";
import { translate, useLanguage } from "@/lib/i18n";

export default function SolutionsPage() {
  const { language } = useLanguage();
  return (
    <div className="flex flex-col min-h-[100dvh] bg-white text-foreground">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        {/* Page Header */}
        <div className="bg-[#f4f7fc] border-b border-gray-200 py-14">
          <div className="container max-w-7xl mx-auto px-6">
            <p className="text-blue-600 font-bold tracking-[0.2em] uppercase mb-3 text-[12px]">{translate(language, "SOLUTIONS")}</p>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-3">{translate(language, "솔루션")}</h1>
            <p className="text-gray-600 font-medium">{translate(language, "AI 방어, 랜섬웨어 대응·복구, 대응 컨설팅과 NullScan 플랫폼을 소개합니다.")}</p>
          </div>
        </div>
        <section className="py-16 md:py-20" id="was-services">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-extrabold tracking-[.2em] text-blue-600">{translate(language, "WAS RESPONSE")}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102744]">{translate(language, "사고 전부터 복구 이후까지")}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600">{translate(language, "위협 식별, 초기 대응, 복구와 사고 후 의사결정에 필요한 서비스를 제공합니다.")}</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {[
                { icon: Radar, title: "해킹 공격 AI 자동 대응", intro: "공격을 감지하면 AI가 자동으로 대응을 시작합니다.", points: ["행동 기반 분석과 이상 징후 탐지", "제로데이 위협을 포함한 실시간 차단", "99.7% 탐지 정확도 · 20종 공격 벡터"] },
                { icon: Workflow, title: "랜섬웨어 초기 대응 및 복구", intro: "감염 초기 확산을 억제하고 안전한 복구를 지원합니다.", points: ["Freeze 격리와 피해 확산 차단", "위협 제거 후 Thaw 무중단 복구", "디지털 포렌식 및 8분 이내 인증서 발급"] },
                { icon: FileSearch, title: "대응 컨설팅", intro: "기술 대응과 함께 사고 이후 필요한 절차를 돕습니다.", points: ["피해 규모 산정과 증거 보전", "협상 전략 및 암호화폐 추적", "규제 신고·보험 청구·소송 지원", "전문 변호사 네트워크 연계"] },
              ].map(({ icon: Icon, title, intro, points }) => (
                <article key={title} className="rounded-xl border border-[#dce5ef] bg-white p-6 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-lg font-bold text-[#18314e]">{translate(language, title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{translate(language, intro)}</p>
                  <ul className="mt-5 space-y-2 border-t border-gray-100 pt-4 text-sm leading-6 text-gray-600">
                    {points.map((point) => <li key={point} className="flex gap-2"><ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-teal-600" />{translate(language, point)}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#edf3f9] py-16 md:py-20" id="nullscan-products">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><p className="text-xs font-extrabold tracking-[.2em] text-blue-600">{translate(language, "NULLSCAN PLATFORM")}</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102744]">{translate(language, "진단·방어·복구를 잇는 플랫폼")}</h2><p className="mt-3 text-sm leading-7 text-gray-600">{translate(language, "4chains Inc.의 NullScan 기술을 기반으로 한 엔터프라이즈 보안 솔루션입니다.")}</p></div>
              <Link href="/nullscan" className="inline-flex w-fit items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">{translate(language, "NullScan 자세히 보기")} <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {[
                { icon: BarChart3, title: "NullScan Assessment", points: ["DCSM 방법론 기반 0–100점 정량 평가", "취약점 우선순위 개선 로드맵", "경영진 보고서 자동 생성"] },
                { icon: BrainCircuit, title: "NullGuard AI", points: ["Freeze / Thaw 무중단 복구", "행동 기반 AI 이상 탐지", "8분 이내 인증서 발급"] },
                { icon: ScanEye, title: "Connector CLI", points: ["경량 네트워크 엣지 센서", "실시간 트래픽 분석", "이미지 PII F1 91.3% · 20종 공격 벡터"] },
              ].map(({ icon: Icon, title, points }) => (
                <article key={title} className="rounded-xl border border-[#d4e0eb] bg-white p-6">
                  <Icon className="h-6 w-6 text-blue-700" />
                  <h3 className="mt-4 font-bold text-[#18314e]">{title}</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-600">{points.map((point) => <li key={point}>• {translate(language, point)}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
