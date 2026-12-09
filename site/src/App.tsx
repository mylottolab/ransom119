import { Switch, Route, Redirect, Router as WouterRouter, useLocation } from "wouter";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import NullScanPage from "@/pages/nullscan";
import ByteDockPage from "@/pages/bytedock";
import About from "@/pages/about";
import SolutionsPage from "@/pages/solutions-page";
import Partnership from "@/pages/partnership";
import ContactPage from "@/pages/contact-page";
import TermsPage from "@/pages/terms-page";
import UrgentPage from "@/pages/urgent";
import StatusPage from "@/pages/status";
import PrivacyPage from "@/pages/privacy-page";
import { LanguageProvider, translate, useLanguage } from "@/lib/i18n";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (!anchor) {
      window.scrollTo(0, 0);
      return;
    }

    requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(anchor))?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    });
  }, [location]);
  return null;
}

function PageMetadata() {
  const [location] = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const pages: Record<string, { title: string; description: string }> = {
      "/": {
        title: translate(language, "WAS | 랜섬웨어 전문 대응"),
        description: translate(language, "AI 기반 랜섬웨어 사전 방어부터 사고 대응, 복구, 대응 컨설팅까지. WAS가 랜섬웨어의 모든 단계를 함께합니다."),
      },
      "/nullscan": {
        title: translate(language, "NullScan | AI 기반 랜섬웨어 차단 플랫폼"),
        description: translate(language, "위브앱솔루션 공식 리셀러를 통해 NullScan의 정량적 보안 점수화와 AI 기반 랜섬웨어 방어를 만나보세요."),
      },
      "/about": {
        title: translate(language, "회사 소개 | 위브앱솔루션"),
        description: translate(language, "위브앱솔루션은 WAS 랜섬웨어 대응과 NullScan 보안 플랫폼으로 기업의 사전 방어, 사고 복구와 대응 컨설팅을 지원합니다."),
      },
      "/solutions": {
        title: translate(language, "솔루션 | 위브앱솔루션"),
        description: translate(language, "WAS AI 자동 대응과 랜섬웨어 복구·대응 컨설팅, NullScan Assessment·NullGuard AI·Connector CLI를 확인하세요."),
      },
      "/bytedock": {
        title: translate(language, "ByteDock | 분산형 Zero-Trust 보안 스토리지"),
        description: translate(language, "분산형 Zero-Trust 스토리지 ByteDock으로 랜섬웨어의 중앙집중식 공격 표적을 제거하세요."),
      },
      "/urgent": {
        title: translate(language, "랜섬119 긴급 신고 | 랜섬웨어 감염 대응"),
        description: translate(language, "랜섬웨어에 감염됐다면 먼저 네트워크에서 떼어 내고, 랜섬119에 긴급 신고하세요. 담당자가 바로 연락드립니다."),
      },
      "/status": {
        title: translate(language, "신청 진행 조회 | 랜섬119"),
        description: translate(language, "접수번호와 연락처 끝 4자리로 상담 · 긴급 신고 진행 상황을 확인하세요."),
      },
      "/contact": {
        title: translate(language, "문의하기 | 위브앱솔루션"),
        description: translate(language, "WAS 랜섬웨어 대응, NullScan 도입, 보안 사업 제휴와 투자 문의를 위브앱솔루션에 남겨주세요."),
      },
    };
    const page = pages[location] ?? {
      title: "WeApp Solution",
      description: translate(language, "위브앱솔루션은 기업의 디지털 전환과 보안 과제를 해결하는 IT 솔루션 파트너입니다."),
    };

    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", page.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", page.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", page.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", page.description);
  }, [language, location]);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/nullscan" component={NullScanPage} />
      <Route path="/bytedock" component={ByteDockPage} />
      <Route path="/about" component={About} />
      <Route path="/solutions" component={SolutionsPage} />
      <Route path="/partnership" component={Partnership} />
      <Route path="/newsroom"><Redirect to="/bytedock" replace /></Route>
      <Route path="/newsroom/:id"><Redirect to="/bytedock" replace /></Route>
      <Route path="/contact" component={ContactPage} />
      <Route path="/urgent" component={UrgentPage} />
      <Route path="/status" component={StatusPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/privacy" component={PrivacyPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <ScrollToTop />
            <PageMetadata />
            <Router />
          </WouterRouter>
        </LanguageProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
