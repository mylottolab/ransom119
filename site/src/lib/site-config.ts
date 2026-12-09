// 🔴 랜섬119 (ransom119.kr) — 여기만 고치면 전화 · 이메일 · 사업자 정보가 모든 화면에 함께 바뀝니다. (2026-12-09)
export const SITE = {
  hotlineName: "랜섬119",
  domain: "ransom119.kr",
  phone: "",            // 🔴 긴급 신고 대표 전화 (예: "1588-0000") — 비어 있으면 전화 단추를 숨깁니다
  email: "",            // 🔴 문의 이메일 (예: "help@ransom119.kr") — 비어 있으면 숨깁니다
  company: "위브앱솔루션",
  companyEn: "WeApp Solution",
  ceo: "이미화",
  bizNo: "",            // 🔴 사업자등록번호
  address: "",          // 🔴 주소
  supplier: "주식회사 포체인스 (4chains Inc.)",
};

// 신청은 위브앱 가림 서버(Supabase)에 저장됩니다 — aliascall/sql/weave_sec_leads.sql
const SB_URL = "https://qmwaraittiurkynszjts.supabase.co";
const SB_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFtd2FyYWl0dGl1cmt5bnN6anRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY3ODQ5OTUsImV4cCI6MjEwMjM2MDk5NX0.9Qr2vFzDCSKS54N6C5QN44BvCzIPTMQyVz7nX3GqT9Y";

export async function rpc<T = any>(fn: string, args: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
    body: JSON.stringify(args),
  });
  if (!res.ok) throw new Error(`server ${res.status}`);
  return res.json();
}

export type LeadInput = {
  kind: "consult" | "urgent";
  topic?: string;
  company: string;
  name: string;
  phone: string;
  email?: string;
  title?: string;
  industry?: string;
  pcs?: string;
  storage?: string[];
  products?: string[];
  symptoms?: string[];
  found?: string;
  backup?: string;
  message?: string;
  contact_time?: string;
  source?: string;
  lang?: string;
  consent: boolean;
};

export type LeadResult = { ok: boolean; no?: string; error?: string };

export function submitLead(p: LeadInput): Promise<LeadResult> {
  return rpc<LeadResult>("sec_lead_submit", { p });
}

export const LEAD_ERRORS: Record<string, string> = {
  company: "회사명을 입력해 주세요.",
  name: "담당자 이름을 입력해 주세요.",
  phone: "연락처를 확인해 주세요.",
  consent: "개인정보 수집 · 이용에 동의해 주세요.",
  too_many: "짧은 시간에 여러 번 접수되었습니다. 잠시 뒤 다시 시도해 주세요.",
};

export const telHref = (p: string) => "tel:" + p.replace(/[^0-9+]/g, "");
