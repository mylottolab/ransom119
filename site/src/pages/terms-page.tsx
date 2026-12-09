import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { SITE } from "@/lib/site-config";

const SECTIONS = [
  {
    title: "제1조 (목적)",
    body: `이 약관은 위브앱솔루션(이하 "회사")이 제공하는 WAS 보안 서비스와 NullScan 플랫폼 관련 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리·의무 및 책임 사항을 규정함을 목적으로 합니다.`,
  },
  {
    title: "제2조 (약관의 효력 및 변경)",
    body: `① 이 약관은 회사 웹사이트(wehaveappsolution.com) 및 서비스 화면에 게시함으로써 효력이 발생합니다.\n② 회사는 관계 법령을 위반하지 않는 범위 내에서 이 약관을 개정할 수 있으며, 변경 시 적용일자 및 변경 사유를 명시하여 서비스 공지사항에 최소 7일 전부터 공지합니다. 다만 이용자에게 불리한 변경의 경우 30일 전부터 공지합니다.\n③ 이용자가 변경된 약관의 적용일 이후에도 서비스를 계속 이용하는 경우 개정 약관에 동의한 것으로 간주합니다.`,
  },
  {
    title: "제3조 (서비스 제공)",
    body: `① 회사가 제공하는 주요 서비스는 다음과 같습니다.\n\n• WAS: AI 기반 사전 방어, 랜섬웨어 초기 대응·복구, 사고 대응 컨설팅\n• NullScan Assessment: 보안 상태 정량 진단과 취약점 개선 우선순위 제공\n• NullGuard AI: 행동 기반 이상 탐지와 Freeze / Thaw 복구 지원\n• Connector CLI: 네트워크 엣지 트래픽 분석과 위협 모니터링\n\n② 서비스는 시스템 점검·업그레이드, 천재지변, 통신 장애 등 불가피한 사유로 일시 중단될 수 있습니다.\n③ 유료 서비스의 세부 이용 조건은 별도의 서비스 계약서 또는 이용 안내에 따릅니다.`,
  },
  {
    title: "제4조 (이용 계약의 성립)",
    body: `① 이용 계약은 이용자가 약관에 동의하고 서비스 이용을 신청한 후, 회사가 이를 승낙함으로써 성립합니다.\n② 회사는 다음 각 호에 해당하는 경우 이용 신청을 승낙하지 않거나 취소할 수 있습니다.\n\n• 실명이 아니거나 타인의 명의를 사용한 경우\n• 허위 정보를 기재하거나 회사가 요구하는 정보를 제공하지 않은 경우\n• 관계 법령 위반 또는 사회 질서·미풍양속을 저해할 목적으로 신청한 경우\n• 기타 회사가 정한 기준에 부합하지 않는 경우`,
  },
  {
    title: "제5조 (이용자의 의무)",
    body: `이용자는 다음 각 호의 행위를 해서는 안 됩니다.\n\n① 회사가 제공하는 서비스 및 데이터를 무단으로 복제, 배포, 상업적으로 이용하는 행위\n② 회사의 지식재산권, 제3자의 저작권·초상권·개인정보 등을 침해하는 행위\n③ 서비스의 정상적인 운영을 방해하거나 회사의 시스템에 무단 접근하는 행위\n④ 허위 정보를 유포하거나 타인을 기만하는 행위\n⑤ 관계 법령, 본 약관 또는 공서양속에 위반하는 행위`,
  },
  {
    title: "제6조 (지식재산권)",
    body: `① WAS 브랜드와 회사가 제작한 웹사이트 콘텐츠 및 자료의 지식재산권은 회사에 귀속됩니다. NullScan 플랫폼과 관련 기술의 권리는 해당 권리자에게 귀속됩니다.\n② 이용자는 서비스에서 얻은 정보를 회사의 사전 서면 동의 없이 복제·가공·판매·배포하거나 제3자에게 제공할 수 없습니다.\n③ 이용자가 서비스 내에 게시한 콘텐츠에 대한 지식재산권은 이용자에게 귀속되며, 회사는 서비스 운영에 필요한 범위 내에서 이를 사용할 수 있습니다.`,
  },
  {
    title: "제7조 (개인정보 보호)",
    body: `회사는 관계 법령 및 회사의 개인정보처리방침에 따라 이용자의 개인정보를 안전하게 관리합니다. 세부 사항은 별도의 개인정보처리방침을 참고하시기 바랍니다.`,
  },
  {
    title: "제8조 (서비스 이용 제한 및 해지)",
    body: `① 회사는 이용자가 이 약관을 위반하거나 서비스의 정상적인 운영을 방해한 경우, 경고·일시 정지·이용 해지 등의 조치를 취할 수 있습니다.\n② 이용자는 언제든지 서비스 이용 계약을 해지할 수 있으며, 해지 신청은 서면 또는 전자우편으로 회사에 통보합니다.\n③ 이용 계약이 해지되는 경우 관계 법령 및 개인정보처리방침에 따라 이용자 정보를 처리합니다.`,
  },
  {
    title: "제9조 (책임의 한계)",
    body: `① 회사는 천재지변, 전쟁, 테러, 사이버 공격, 통신 장애 등 불가항력적 사유로 인한 서비스 제공 불가에 대해 책임을 지지 않습니다.\n② 회사는 이용자의 귀책 사유로 발생한 서비스 이용 장애에 대해 책임을 지지 않습니다.\n③ 보안 서비스의 제공 범위와 결과는 계약 및 별도 서비스 안내에 따릅니다. 이용자는 위험 완화와 대응을 위해 회사가 안내하는 보안 권고를 확인해야 합니다.`,
  },
  {
    title: "제10조 (분쟁 해결)",
    body: `① 회사와 이용자 간 발생한 분쟁은 상호 협의를 통해 우선 해결합니다.\n② 협의가 이루어지지 않는 경우 「소비자기본법」에 따라 소비자분쟁조정위원회 등 관련 기관에 조정을 신청할 수 있습니다.\n③ 이 약관과 관련한 소송은 대한민국 법을 준거법으로 하며, 관할 법원은 회사의 소재지를 관할하는 법원으로 합니다.`,
  },
  {
    title: "부칙",
    body: `이 약관은 2026년 1월 1일부터 시행됩니다.`,
  },
];

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-white text-foreground">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <div className="bg-[#f4f7fc] border-b border-gray-200 py-16">
          <div className="container max-w-4xl mx-auto px-6">
            <p className="text-blue-600 font-bold tracking-[0.2em] uppercase mb-3 text-[11px]">TERMS</p>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-3">이용약관</h1>
            <p className="text-gray-500 text-sm font-medium">시행일: 2026년 1월 1일</p>
          </div>
        </div>

        <div className="container max-w-4xl mx-auto px-6 py-16">
          <div className="prose max-w-none">
            {SECTIONS.map((sec) => (
              <section key={sec.title} className="mb-10">
                <h2 className="text-base font-bold text-[#0a1628] mb-4 pb-2 border-b border-gray-200">{sec.title}</h2>
                <div className="text-gray-700 text-sm leading-8 whitespace-pre-line">{sec.body}</div>
              </section>
            ))}
          </div>

          <div className="mt-12 p-6 bg-[#f4f7fc] rounded-xl border border-gray-200">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">문의처</p>
            <p className="text-sm text-gray-700 font-medium">위브앱솔루션 (We Have App Solution)</p>
            <p className="text-sm text-gray-500 mt-1">서울 강남구 테헤란로 000, 15층</p>
            <a href={SITE.email ? `mailto:${SITE.email}` : "/contact"} className="text-sm text-blue-600 hover:underline font-medium">
              {SITE.email || "문의하기"}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
