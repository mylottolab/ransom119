import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Briefcase, CheckCircle2, CircleDollarSign, Handshake, Mail, Send, ShieldCheck } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { translate, useLanguage } from "@/lib/i18n";

const TYPES = [
  { id: "security-solution", label: "보안 솔루션 도입", icon: ShieldCheck, desc: "WAS·NullScan 도입과 사고 대응 상담" },
  { id: "business", label: "사업 문의", icon: Briefcase, desc: "기업 보안 서비스와 공급 문의" },
  { id: "partnership", label: "파트너십", icon: Handshake, desc: "보안 기술·서비스 협력" },
  { id: "investment", label: "투자 문의", icon: CircleDollarSign, desc: "사업 및 투자 관련 문의" },
];

const SERVICES = [
  { value: "was-ai-defense", label: "WAS AI 자동 방어" },
  { value: "ransomware-response", label: "랜섬웨어 초기 대응·복구" },
  { value: "legal-consulting", label: "대응 컨설팅" },
  { value: "nullscan-platform", label: "NullScan 플랫폼" },
  { value: "integrated-package", label: "통합 패키지" },
];

export default function ContactPage() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const schema = useMemo(() => z.object({
    companyName: z.string().min(1, translate(language, "회사명을 입력하세요")),
    name: z.string().min(1, translate(language, "담당자명을 입력하세요")),
    phone: z.string().min(1, translate(language, "연락처를 입력하세요")),
    email: z.string().email(translate(language, "올바른 이메일 주소를 입력하세요")),
    type: z.string().min(1, translate(language, "문의 유형을 선택하세요")),
    businessType: z.string().optional(),
    message: z.string().min(5, translate(language, "5자 이상 입력하세요")),
  }), [language]);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      companyName: "",
      name: "",
      phone: "",
      email: "",
      type: "security-solution",
      businessType: "",
      message: "",
    },
  });
  const selectedType = form.watch("type");

  async function onSubmit(values: z.infer<typeof schema>) {
    setSubmitting(true);
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        const error = await response.json();
          toast({ title: translate(language, "제출 실패"), description: translate(language, error.error ?? "다시 시도해주세요"), variant: "destructive" });
      }
    } catch {
      toast({ title: translate(language, "오류"), description: translate(language, "서버에 연결할 수 없습니다"), variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-white text-foreground">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <header className="border-b border-gray-200 bg-[#f4f7fc] py-16">
          <div className="container mx-auto max-w-7xl px-6">
            <p className="mb-3 text-[11px] font-bold tracking-[0.2em] text-blue-600">{translate(language, "CONTACT")}</p>
            <h1 className="mb-3 text-3xl font-bold text-[#0a1628] md:text-4xl">{translate(language, "보안 솔루션 도입 문의")}</h1>
            <p className="max-w-2xl text-sm font-medium leading-7 text-gray-600">
              {translate(language, "WAS 랜섬웨어 대응과 NullScan 보안 플랫폼 도입, 파트너십 및 투자 관련 문의를 위브앱솔루션이 안내합니다.")}
            </p>
          </div>
        </header>

        <div className="container mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[.8fr_1.2fr] lg:py-20">
          <motion.aside initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div>
              <p className="mb-4 text-xs font-bold tracking-widest text-gray-400">{translate(language, "문의 유형")}</p>
              <div className="space-y-3">
                {TYPES.map(({ id, label, icon: Icon, desc }) => {
                  const active = selectedType === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => form.setValue("type", id, { shouldValidate: true })}
                      aria-pressed={active}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-xl border p-4 text-left transition",
                        active ? "border-blue-600 bg-blue-600 text-white shadow-md" : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
                      )}
                    >
                      <span className={cn("flex h-10 w-10 items-center justify-center rounded-lg", active ? "bg-white/15" : "bg-blue-50")}>
                        <Icon className={cn("h-5 w-5", active ? "text-white" : "text-blue-700")} />
                      </span>
                      <span><span className="block text-sm font-bold">{translate(language, label)}</span><span className={cn("mt-1 block text-xs", active ? "text-blue-100" : "text-gray-500")}>{translate(language, desc)}</span></span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-[#f4f7fc] p-6">
              <p className="mb-4 text-xs font-bold tracking-widest text-gray-500">{translate(language, "위브앱솔루션 상담 연락처")}</p>
              <div className="space-y-4 text-sm text-gray-700">
                <a href="mailto:contact@wapphave.online" className="flex items-center gap-3 hover:text-blue-700">
                  <Mail className="h-4 w-4 text-blue-600" /> contact@wapphave.online
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-6">
              <ShieldCheck className="h-6 w-6 text-blue-700" />
              <h2 className="mt-3 font-bold text-[#18314e]">{translate(language, "상담부터 대응까지")}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">{translate(language, "문의 내용을 확인한 위브앱솔루션 담당자가 필요한 보안 범위와 다음 절차를 안내합니다.")}</p>
            </div>
          </motion.aside>

          <motion.section initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
            {submitted ? (
              <div className="flex min-h-[440px] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                <CheckCircle2 className="h-14 w-14 text-blue-600" />
                <h2 className="mt-5 text-xl font-bold text-[#0a1628]">{translate(language, "문의가 접수되었습니다")}</h2>
                <p className="mt-2 text-sm text-gray-500">{translate(language, "위브앱솔루션 담당자가 확인 후 연락드리겠습니다.")}</p>
                <button type="button" onClick={() => { setSubmitted(false); form.reset(); }} className="mt-7 rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50">{translate(language, "새 문의 작성")}</button>
              </div>
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8">
                <h2 className="mb-6 text-lg font-bold text-[#0a1628]">{translate(language, TYPES.find((item) => item.id === selectedType)?.label ?? "문의하기")}</h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <input type="hidden" {...form.register("type")} />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField control={form.control} name="companyName" render={({ field }) => <FormItem><FormLabel className="mb-1.5 block text-sm font-semibold text-gray-700">{translate(language, "회사명 *")}</FormLabel><FormControl><Input placeholder={translate(language, "회사명을 입력하세요")} className="h-11 bg-slate-50" {...field} /></FormControl><FormMessage /></FormItem>} />
                      <FormField control={form.control} name="name" render={({ field }) => <FormItem><FormLabel className="mb-1.5 block text-sm font-semibold text-gray-700">{translate(language, "담당자명 *")}</FormLabel><FormControl><Input placeholder={translate(language, "담당자명을 입력하세요")} className="h-11 bg-slate-50" {...field} /></FormControl><FormMessage /></FormItem>} />
                      <FormField control={form.control} name="email" render={({ field }) => <FormItem><FormLabel className="mb-1.5 block text-sm font-semibold text-gray-700">{translate(language, "이메일 *")}</FormLabel><FormControl><Input type="email" placeholder="name@company.com" className="h-11 bg-slate-50" {...field} /></FormControl><FormMessage /></FormItem>} />
                      <FormField control={form.control} name="phone" render={({ field }) => <FormItem><FormLabel className="mb-1.5 block text-sm font-semibold text-gray-700">{translate(language, "연락처 *")}</FormLabel><FormControl><Input placeholder={translate(language, "연락처를 입력해 주세요")} className="h-11 bg-slate-50" {...field} /></FormControl><FormMessage /></FormItem>} />
                    </div>
                    <FormField control={form.control} name="businessType" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="mb-1.5 block text-sm font-semibold text-gray-700">{translate(language, "관심 서비스")}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger className="h-11 bg-slate-50"><SelectValue placeholder={translate(language, "관심 서비스를 선택하세요")} /></SelectTrigger></FormControl>
                          <SelectContent>{SERVICES.map((item) => <SelectItem key={item.value} value={item.value}>{translate(language, item.label)}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="mb-1.5 block text-sm font-semibold text-gray-700">{translate(language, "문의 내용 *")}</FormLabel>
                        <FormControl><Textarea rows={6} placeholder={translate(language, "필요한 보안 서비스나 상담 내용을 입력해 주세요.")} className="resize-none bg-slate-50" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <Button type="submit" disabled={submitting} className="h-12 w-full gap-2 bg-blue-600 font-bold text-white hover:bg-blue-700">
                      {submitting ? translate(language, "전송 중...") : <><Send className="h-4 w-4" /> {translate(language, "문의 보내기")}</>}
                    </Button>
                    <p className="text-center text-xs text-gray-400">{translate(language, "제출된 내용은 문의 응대 목적으로만 사용됩니다.")}</p>
                  </form>
                </Form>
              </div>
            )}
          </motion.section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
