import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ArrowRight, BrainCircuit, Eye, LockKeyhole, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "wouter";
import { translate, useLanguage } from "@/lib/i18n";

export default function About() {
  const { language } = useLanguage();
  return (
    <div className="flex flex-col min-h-[100dvh] bg-white text-foreground">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        {/* Page Header */}
        <div className="bg-[#f4f7fc] border-b border-gray-200 py-14">
          <div className="container max-w-7xl mx-auto px-6">
            <p className="text-blue-600 font-bold tracking-[0.2em] uppercase mb-3 text-[12px]">{translate(language, "ABOUT US")}</p>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-3">{translate(language, "위브앱솔루션 소개")}</h1>
            <p className="text-gray-600 font-medium">{translate(language, "랜섬웨어와 사이버 위협에 대응하는 기업 보안 전문 파트너입니다.")}</p>
          </div>
        </div>
        <section className="py-20 md:py-24">
          <div className="container mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_.9fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold tracking-[.2em] text-blue-600">{translate(language, "OUR PURPOSE")}</p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102744] md:text-4xl">
                {translate(language, "공격을 막고, 사고의")}<br className="hidden sm:block" /> {translate(language, "다음 단계까지 책임집니다")}
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600">
                {translate(language, "위브앱솔루션은 AI 기반 사전 방어, 랜섬웨어 사고 대응과 복구, 대응 컨설팅을 연결해 기업이 위협을 통제하고 업무를 회복하도록 지원합니다.")}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500">
                {translate(language, "WAS 대응 서비스와 4chains Inc.의 NullScan 플랫폼 공식 리셀러 역량을 결합해 진단부터 재발 방지까지 일관된 보안 체계를 제공합니다.")}
              </p>
              <Link href="/solutions" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">
                {translate(language, "보안 솔루션 보기")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-2xl border border-[#dce5ef] bg-[#f5f8fc] p-6 sm:p-8">
              {[
                { icon: Eye, title: "탐지", text: "행동 기반 분석으로 위협 징후를 조기에 식별합니다." },
                { icon: LockKeyhole, title: "통제", text: "감염 확산을 억제하고 증거를 보전합니다." },
                { icon: Workflow, title: "복구", text: "서비스 복원과 재발 방지까지 대응을 연결합니다." },
              ].map(({ icon: Icon, title, text }, index) => (
                <div key={title} className={`flex gap-4 py-4 ${index < 2 ? "border-b border-[#dce5ef]" : ""}`}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm"><Icon className="h-5 w-5" /></span>
                  <div><h3 className="font-bold text-[#18314e]">{translate(language, title)}</h3><p className="mt-1 text-sm leading-6 text-gray-600">{translate(language, text)}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="border-y border-[#dce5ef] bg-[#f5f8fc] py-16 md:py-20">
          <div className="container mx-auto max-w-7xl px-6">
            <p className="text-center text-xs font-extrabold tracking-[.2em] text-blue-600">{translate(language, "CORE VALUES")}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: ShieldCheck, title: "신뢰", text: "명확한 근거와 책임 있는 대응" },
                { icon: BrainCircuit, title: "기술", text: "AI 탐지와 보안 진단의 실무 적용" },
                { icon: LockKeyhole, title: "회복력", text: "피해 확산을 줄이고 빠른 복구 지원" },
                { icon: Workflow, title: "연결", text: "기술·컨설팅·운영 대응을 하나의 흐름으로" },
              ].map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-xl border border-[#dce5ef] bg-white p-6">
                  <Icon className="h-6 w-6 text-blue-700" />
                  <h3 className="mt-4 font-bold text-[#18314e]">{translate(language, title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{translate(language, text)}</p>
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
