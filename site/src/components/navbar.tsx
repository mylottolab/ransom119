import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, Siren, X } from "lucide-react";
import logoIcon from "@assets/logo_icon_transparent.png";
import { languageLabels, translate, useLanguage, type Language } from "@/lib/i18n";

const NAV_LINKS = [
  { label: "WAS", href: "/" },
  { label: "NullScan", href: "/nullscan" },
  { label: "ByteDock", href: "/bytedock" },
  { label: "회사", href: "/about" },
];

export default function Navbar() {
  const [location] = useLocation();
  const { language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDarkPage = location === "/" || location === "/nullscan" || location === "/bytedock";
  const urgentBtn = (extra = "") => (
    <Link href="/urgent" data-testid="link-nav-urgent" className={cn("inline-flex items-center gap-1.5 rounded-lg bg-[#e0452f] px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#c93a25]", extra)}>
      <Siren className="h-3.5 w-3.5" /> {translate(language, "긴급 신고")}
    </Link>
  );
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (!isDarkPage) {
      setHasScrolled(false);
      return;
    }

    const updateScrolled = () => setHasScrolled(window.scrollY > 12);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, [isDarkPage]);

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };
  const scrollToInquiry = () => {
    if (location === "/") {
      document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const languageSwitcher = (
    <div className="flex items-center gap-0.5 rounded-full border border-current/15 p-0.5" role="group" aria-label={translate(language, "언어 선택")}>
      {(Object.keys(languageLabels) as Language[]).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLanguage(item)}
          aria-pressed={language === item}
          className={cn(
            "rounded-full px-2 py-1 text-[10px] font-bold leading-none transition",
            language === item
              ? isDarkPage ? "bg-white text-[#102744]" : "bg-blue-600 text-white"
              : isDarkPage ? "text-white/75 hover:text-white" : "text-gray-600 hover:text-blue-700"
          )}
          data-testid={`language-${item}`}
        >
          {languageLabels[item]}
        </button>
      ))}
    </div>
  );

  return (
    <header className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 py-2",
      isDarkPage
        ? cn("border-b border-transparent shadow-none", hasScrolled ? "bg-[#0a1b32]/95 backdrop-blur-xl" : "bg-transparent")
        : "bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm"
    )}>
      <div className="container max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="cursor-pointer flex-shrink-0 flex items-center gap-3" data-testid="logo-home">
            <img src={logoIcon} alt="WeApp Solution" className="h-14 w-14 object-contain" />
          <span className={cn("font-bold text-lg tracking-tight hidden sm:block", isDarkPage ? "text-white" : "text-[#0a1628]")}>
            {translate(language, "위브앱솔루션")} <span className={cn("ml-1 text-[10px] font-semibold tracking-[0.18em]", isDarkPage ? "text-[#79d4d6]" : "text-blue-600")}>WAS</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-[13px] font-bold tracking-wider transition-all duration-200 pb-1 border-b-2",
                isActive(link.href)
                  ? isDarkPage ? "text-[#9be2df] border-[#69d0d0]" : "text-blue-600 border-blue-600"
                  : isDarkPage ? "text-white/85 hover:text-white border-transparent" : "text-gray-600 hover:text-blue-600 border-transparent"
              )}
            >
              {translate(language, link.label)}
            </Link>
          ))}
          <Link
            href="/#inquiry"
            onClick={scrollToInquiry}
            data-testid="link-security-inquiry"
            className="ml-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wide transition-all duration-200 rounded-lg shadow-sm"
          >
            {translate(language, "보안 상담 문의")}
          </Link>
          {urgentBtn("-ml-4")}
          {languageSwitcher}
        </nav>

        <div className="flex items-center gap-2.5 lg:hidden">
          {urgentBtn("px-3 py-2")}
          {languageSwitcher}
          <button
            className={cn(isDarkPage ? "text-white" : "text-gray-800")}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label={translate(language, mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기")}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className={cn(
          "absolute top-full left-0 w-full py-6 px-6 flex flex-col gap-1 shadow-2xl lg:hidden",
          isDarkPage ? "bg-[#0a1b32] border-b border-white/10" : "bg-white border-b border-gray-200"
        )}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "text-left text-sm font-bold tracking-[0.1em] py-3 px-2 border-b",
                isDarkPage ? "border-white/10" : "border-gray-100",
                isActive(link.href)
                  ? isDarkPage ? "text-[#9be2df]" : "text-blue-600"
                  : isDarkPage ? "text-white/85 hover:text-white" : "text-gray-600"
              )}
            >
              {translate(language, link.label)}
            </Link>
          ))}
          <Link
            href="/status"
            onClick={() => setMobileMenuOpen(false)}
            className={cn("text-left text-sm font-bold tracking-[0.1em] py-3 px-2 border-b", isDarkPage ? "border-white/10 text-white/85" : "border-gray-100 text-gray-600")}
          >
            {translate(language, "신청 진행 조회")}
          </Link>
          <Link
            href="/#inquiry"
            onClick={() => {
              setMobileMenuOpen(false);
              scrollToInquiry();
            }}
            className="mt-4 py-3 bg-blue-600 text-white text-sm font-bold tracking-wider rounded-lg shadow-sm text-center"
          >
            {translate(language, "보안 상담 문의")}
          </Link>
        </div>
      )}
    </header>
  );
}
