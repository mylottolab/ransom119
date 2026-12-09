import { Link } from "wouter";
import { useLocation } from "wouter";
import logoIcon from "@assets/logo_icon_transparent.png";
import { translate, useLanguage } from "@/lib/i18n";

export default function Footer() {
  const [location] = useLocation();
  const { language } = useLanguage();

  if (location === "/" || location === "/nullscan" || location === "/bytedock") {
    return (
      <footer className="border-t border-white/10 bg-[#071322] px-6 pb-8 pt-14 text-slate-300">
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-3">
            <div>
              <Link href="/" className="flex w-fit items-center gap-3">
                <img src={logoIcon} alt="WeApp Solution" className="h-10 w-10 object-contain" />
                <span className="text-lg font-extrabold tracking-[0.14em] text-white">WAS</span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                {translate(language, "랜섬웨어 사전 방어부터 사고 대응, 대응 컨설팅까지 함께합니다.")}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold tracking-[0.18em] text-slate-500">{translate(language, "보안")}</h2>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <Link href="/" className="transition-colors hover:text-white">{translate(language, "WAS 보안 서비스")}</Link>
                <Link href="/nullscan" className="transition-colors hover:text-white">{translate(language, "NullScan 플랫폼")}</Link>
              <Link href="/bytedock" className="transition-colors hover:text-white">{translate(language, "ByteDock")}</Link>
                <Link href="/about" className="transition-colors hover:text-white">{translate(language, "회사 소개")}</Link>
              </div>
            </div>
            <div>
              <h2 className="text-xs font-bold tracking-[0.18em] text-slate-500">{translate(language, "상담 및 파트너")}</h2>
              <p className="mt-4 text-sm text-slate-400">{translate(language, "랜섬웨어 대응과 보안 도입 상담")}</p>
              <Link
                href="/nullscan#nullscan-inquiry"
                onClick={() => {
                  if (location === "/nullscan") {
                    document.getElementById("nullscan-inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                className="mt-4 inline-flex rounded-lg bg-blue-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-400"
              >
                {translate(language, "상담 신청")}
              </Link>
              <a href="mailto:contact@wapphave.online" className="mt-4 block text-xs text-slate-300 hover:text-white">contact@wapphave.online</a>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>{translate(language, "© 2026 WeApp Solution. All rights reserved.")}</p>
            <div className="flex gap-5">
              <Link href="/privacy" className="transition-colors hover:text-slate-300">{translate(language, "개인정보처리방침")}</Link>
              <Link href="/terms" className="transition-colors hover:text-slate-300">{translate(language, "이용약관")}</Link>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[#f0f4f9] border-t border-gray-200 pt-16 pb-8 px-6 text-[#0a1628]">
      <div className="container max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <img src={logoIcon} alt="WeApp Solution" className="h-12 w-12 object-contain" />
              <span className="font-bold text-xl tracking-tight text-[#0a1628]">{translate(language, "위브앱솔루션")}</span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed max-w-xs font-medium">
              {translate(language, "랜섬웨어와 사이버 위협에 대응하는 기업 보안 파트너입니다.")}
            </p>
            <p className="text-gray-500 text-xs tracking-widest uppercase">
              {translate(language, "Intelligence · Innovation · Impact")}
            </p>
            <a
              href="mailto:contact@wapphave.online"
              className="inline-block text-blue-600 font-medium text-sm hover:underline mt-2"
            >
              contact@wapphave.online
            </a>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-gray-900 text-xs font-bold tracking-[0.2em] uppercase mb-5">{translate(language, "보안 솔루션")}</h4>
            <ul className="space-y-3">
              {["WAS AI 자동 대응", "랜섬웨어 복구", "NullScan Assessment", "NullGuard AI · Connector CLI"].map((product) => (
                <li key={product}>
                  <Link href="/solutions" className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-medium">
                    {translate(language, product)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-gray-900 text-xs font-bold tracking-[0.2em] uppercase mb-5">{translate(language, "회사")}</h4>
            <ul className="space-y-3">
              {[
                { label: "회사 소개", href: "/about" },
                { label: "기술", href: "/about" },
                { label: "ByteDock", href: "/bytedock" },
                { label: "문의", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-medium">
                    {translate(language, item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-gray-900 text-xs font-bold tracking-[0.2em] uppercase mb-5">{translate(language, "파트너")}</h4>
            <Link
              href="/contact"
              className="inline-block px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wider transition-all duration-200 rounded-lg shadow-sm"
            >
              {translate(language, "보안 상담 문의 →")}
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-medium">
          <p>{translate(language, "© 2026 WeApp Solution. All rights reserved.")}</p>
          <div className="flex gap-6 mt-4 md:mt-0 items-center">
            <Link href="/privacy" className="hover:text-gray-800 transition-colors">{translate(language, "개인정보처리방침")}</Link>
            <Link href="/terms" className="hover:text-gray-800 transition-colors">{translate(language, "이용약관")}</Link>
            <Link href="/admin" className="hover:text-gray-800 transition-colors text-gray-400">{translate(language, "관리자")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
