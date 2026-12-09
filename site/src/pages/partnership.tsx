import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Handshake, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

export default function Partnership() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-white text-foreground">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <div className="bg-[#f4f7fc] border-b border-gray-200 py-14">
          <div className="container max-w-7xl mx-auto px-6">
            <p className="text-blue-600 font-bold tracking-[0.2em] uppercase mb-3 text-[12px]">PARTNERSHIP</p>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-3">파트너십</h1>
            <p className="text-gray-600 font-medium">보안 기술 파트너십과 기업 협력 문의를 안내합니다.</p>
          </div>
        </div>
        <section className="container mx-auto grid max-w-5xl gap-8 px-6 py-20 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-8">
            <Handshake className="h-7 w-7 text-blue-700" />
            <h2 className="mt-5 text-xl font-bold text-[#102744]">보안 파트너십</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">사이버보안 기술, 사고 대응 및 기업 보안 서비스 협력을 환영합니다.</p>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-8">
            <ShieldCheck className="h-7 w-7 text-teal-700" />
            <h2 className="mt-5 text-xl font-bold text-[#102744]">기업 도입 상담</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">조직의 보안 환경과 필요한 대응 범위를 알려주시면 담당자가 안내드립니다.</p>
            <Link href="/contact" className="mt-5 inline-flex text-sm font-bold text-blue-700 hover:text-blue-900">문의하기 →</Link>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  );
}
