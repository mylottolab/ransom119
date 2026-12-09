import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { SITE } from "@/lib/site-config";

// 2026-12-09 랜섬119: 실제 처리 방식(가림 서버 저장 · 포체인스 제공 · GitHub 호스팅 · 1년 보관)에 맞춤
const CONTACT = [SITE.email, SITE.phone].filter(Boolean).join(" · ") || "사이트 상담 신청 양식";

const SECTIONS = [
  {
    title: "제1조 (개인정보처리방침의 목적)",
    body: `위브앱솔루션(이하 "회사")은 「개인정보 보호법」 제30조에 따라 이용자의 개인정보를 보호하고 이와 관련한 고충을 신속하게 처리하기 위하여 다음과 같이 개인정보처리방침을 수립·공개합니다.`,
  },
  {
    title: "제2조 (수집하는 개인정보 항목 및 수집 방법)",
    body: `① 회사는 서비스 제공을 위해 아래와 같은 개인정보를 수집합니다.\n\n[보안 서비스 문의·상담 접수]\n• 필수: 성명, 회사명, 연락처(전화번호), 문의 내용\n• 선택: 이메일 주소, 관심 서비스, 문의 유형\n\n[랜섬웨어 감염 긴급 신고]\n• 필수: 성명, 회사명, 연락처(전화번호)\n• 선택: 이메일 주소, 증상, 발견 시점, 백업 여부, PC 수, 자료 보관 방식, 상황 설명\n• 감염된 파일이나 업무 자료는 웹사이트에서 받지 않습니다.\n\n[서비스 이용 과정에서 자동 수집]\n• IP 주소, 쿠키, 서비스 이용 기록, 접속 환경(브라우저 종류, OS)\n\n② 수집 방법: 웹사이트 내 문의 폼, 이메일, 서비스 이용 중 자동 수집`,
  },
  {
    title: "제3조 (개인정보의 수집·이용 목적)",
    body: `회사는 수집한 개인정보를 다음의 목적에 한하여 이용합니다.\n\n• 보안 서비스 도입·사업·파트너십·투자 문의에 대한 답변 및 상담\n• 랜섬웨어 사고 대응을 위한 연락과 기술 지원 연결\n• 접수번호를 이용한 진행 상황 안내\n• 서비스 계약 체결, 이행, 사후 관리\n• 서비스 이용 현황 분석 및 서비스 품질 개선\n• 법령상 의무 이행\n\n목적이 달성된 후에는 해당 정보를 즉시 파기합니다.`,
  },
  {
    title: "제4조 (개인정보의 보유 및 이용 기간)",
    body: `① 회사는 원칙적으로 개인정보 수집 및 이용 목적이 달성된 후 해당 정보를 지체 없이 파기합니다.\n\n② 다만, 관계 법령에 의해 보존이 필요한 경우 아래와 같이 보관합니다.\n\n• 계약 또는 청약 철회에 관한 기록: 5년 (전자상거래 거래기록 보존 기준)\n• 소비자 불만 또는 분쟁 처리에 관한 기록: 3년 (동일 기준)\n• 서비스 이용 기록, 접속 로그: 3개월 (통신비밀보호법)\n\n③ 문의 · 신고로 수집된 개인정보는 상담이 끝난 날부터 1년간 보관한 뒤 파기하며, 이용자 요청 시 즉시 삭제합니다.`,
  },
  {
    title: "제5조 (개인정보의 제3자 제공)",
    body: `① 회사는 이용자의 개인정보를 원칙적으로 외부에 제공하지 않습니다.\n\n② 다만, 아래의 경우에는 예외로 합니다.\n\n• 이용자가 사전에 동의한 경우\n• 법령의 규정에 의거하거나, 수사 기관의 적법한 요청이 있는 경우\n\n③ 상담 · 신고 접수 시 동의를 받아 아래와 같이 제공합니다.\n\n| 제공받는 자 | 목적 | 항목 | 보유 기간 |\n|---|---|---|---|\n| 주식회사 포체인스 (4chains Inc.) | 보안 진단 · 설치 · 사고 대응 기술 지원 | 회사명, 담당자 성명 · 연락처 · 이메일, 회사 환경 · 상황 설명 | 지원이 끝날 때까지 |`,
  },
  {
    title: "제6조 (개인정보 처리 위탁)",
    body: `① 회사는 서비스 향상을 위해 아래와 같이 개인정보 처리를 위탁하고 있습니다.\n\n| 수탁자 | 위탁 업무 내용 | 보유 기간 |\n|---|---|---|\n| Supabase, Inc. | 문의 · 신고 접수 데이터 보관(데이터베이스 운영) | 위탁 계약 종료 시까지 |\n| GitHub, Inc. | 웹사이트 운영(문의 내용은 저장하지 않음) | 위탁 계약 종료 시까지 |\n\n② 회사는 위탁 계약 체결 시 「개인정보 보호법」에 따라 위탁 업무 수행 목적 외 개인정보 처리 금지, 기술적·관리적 보호 조치, 재위탁 제한 등을 규정하고 감독합니다.`,
  },
  {
    title: "제7조 (이용자의 권리와 행사 방법)",
    body: `① 이용자는 회사에 대해 언제든지 다음과 같은 권리를 행사할 수 있습니다.\n\n• 개인정보 열람 요청\n• 오류 등이 있을 경우 정정 요청\n• 삭제 요청\n• 처리 정지 요청\n\n② 위 권리 행사는 ${CONTACT} 또는 우편으로 신청할 수 있으며, 회사는 지체 없이(원칙 10일 이내) 조치합니다.\n\n③ 만 14세 미만 아동의 개인정보 처리는 법정 대리인의 동의를 받아 처리합니다.`,
  },
  {
    title: "제8조 (개인정보의 파기 절차 및 방법)",
    body: `① 회사는 개인정보 보유 기간 만료, 처리 목적 달성 등 개인정보가 불필요하게 된 때에는 지체 없이 해당 정보를 파기합니다.\n\n② 파기 방법\n\n• 전자적 파일 형태로 저장된 개인정보: 복원 불가능한 방법으로 영구 삭제\n• 종이에 기록·저장된 개인정보: 분쇄기로 분쇄 또는 소각`,
  },
  {
    title: "제9조 (개인정보 보호를 위한 기술적·관리적 대책)",
    body: `회사는 개인정보 보호를 위해 다음과 같은 조치를 취하고 있습니다.\n\n• 개인정보의 암호화: 비밀번호 및 민감 정보는 암호화하여 저장\n• 해킹 등에 대비한 기술적 대책: 보안 프로그램 설치, 주기적 갱신·점검\n• 접근 통제: 개인정보 처리 시스템에 대한 접근 권한 최소화 및 관리\n• 내부 관리 계획 수립·시행\n• 개인정보 취급 직원 최소화 및 교육 실시`,
  },
  {
    title: "제10조 (개인정보 보호책임자)",
    body: `① 회사는 개인정보 처리에 관한 업무를 총괄하고, 개인정보 처리와 관련한 이용자의 불만 처리 및 피해 구제를 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.\n\n• 성명: ${SITE.ceo}\n• 소속/직위: ${SITE.company} 대표\n• 연락처: ${CONTACT}\n\n② 이용자는 서비스 이용 과정에서 발생한 모든 개인정보 보호 관련 문의, 불만, 피해 구제 등에 관한 사항을 개인정보 보호책임자에게 문의하실 수 있습니다. 회사는 이용자의 문의에 지체 없이 답변 및 처리할 것입니다.`,
  },
  {
    title: "제11조 (권익 침해 구제 방법)",
    body: `이용자는 아래의 기관 웹사이트에서 개인정보 침해에 대한 피해 구제와 상담을 신청할 수 있습니다.\n\n• 개인정보분쟁조정위원회: www.kopico.go.kr\n• 개인정보침해신고센터(한국인터넷진흥원): privacy.kisa.or.kr\n• 대검찰청 사이버범죄수사과: www.spo.go.kr\n• 경찰청 사이버안전국: cyberbureau.police.go.kr`,
  },
  {
    title: "제12조 (쿠키 사용)",
    body: `① 회사는 서비스 이용 편의 향상을 위해 쿠키(Cookie)를 사용할 수 있습니다. 쿠키는 웹사이트 서버가 이용자의 브라우저에 전송하는 소량의 정보입니다.\n② 이용자는 브라우저 설정을 통해 쿠키 저장을 거부할 수 있으나, 이 경우 일부 서비스 이용이 제한될 수 있습니다.`,
  },
  {
    title: "부칙",
    body: `이 개인정보처리방침은 2026년 12월 9일부터 시행됩니다.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-white text-foreground">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <div className="bg-[#f4f7fc] border-b border-gray-200 py-16">
          <div className="container max-w-4xl mx-auto px-6">
            <p className="text-blue-600 font-bold tracking-[0.2em] uppercase mb-3 text-[11px]">PRIVACY</p>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-3">개인정보처리방침</h1>
            <p className="text-gray-500 text-sm font-medium">시행일: 2026년 1월 1일 · 버전 1.0</p>
          </div>
        </div>

        <div className="container max-w-4xl mx-auto px-6 py-16">
          {/* Quick nav */}
          <div className="bg-[#f4f7fc] rounded-xl border border-gray-200 p-6 mb-12">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">목차</p>
            <div className="grid sm:grid-cols-2 gap-1">
              {SECTIONS.map((sec, i) => (
                <a key={sec.title} href={`#section-${i}`}
                  className="text-sm text-blue-600 hover:underline font-medium py-0.5">
                  {sec.title}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {SECTIONS.map((sec, i) => (
              <section key={sec.title} id={`section-${i}`}>
                <h2 className="text-base font-bold text-[#0a1628] mb-4 pb-2 border-b border-gray-200">{sec.title}</h2>
                <div className="text-gray-700 text-sm leading-8 whitespace-pre-line">{sec.body}</div>
              </section>
            ))}
          </div>

          <div className="mt-12 p-6 bg-[#f4f7fc] rounded-xl border border-gray-200">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">개인정보 보호책임자 문의</p>
            <p className="text-sm text-gray-700 font-medium">위브앱솔루션 (We Have App Solution)</p>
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
