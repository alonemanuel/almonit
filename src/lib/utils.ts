import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatHebrewDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("he-IL", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("he-IL").format(n);
}

export function getYear(dateStr: string): number {
  return new Date(dateStr).getFullYear();
}

export const SECTION_LABELS: Record<string, string> = {
  policy: "מדיניות וחקיקה",
  military: "גיוס וצבא",
  demographics: "דמוגרפיה",
  economy: "כלכלה",
  education: "חינוך",
};

export const AFFILIATION_LABELS: Record<string, string> = {
  political: "פוליטי",
  religious: "דתי",
  activist: "פעיל אזרחי",
  legal: "משפטי",
  academic: "אקדמי",
  media: "תקשורת",
};

export const STANCE_LABELS: Record<string, string> = {
  "against-conscription": "נגד גיוס",
  "for-conscription": "בעד גיוס",
  neutral: "ניטרלי",
  partial: "חלקי",
};

export const STANCE_COLORS: Record<string, string> = {
  "against-conscription": "bg-red-100 text-red-800",
  "for-conscription": "bg-green-100 text-green-800",
  neutral: "bg-gray-100 text-gray-700",
  partial: "bg-yellow-100 text-yellow-800",
};

export const SIGNIFICANCE_COLORS: Record<string, string> = {
  critical: "bg-red-500",
  major: "bg-orange-400",
  minor: "bg-blue-400",
};

export const CATEGORY_LABELS: Record<string, string> = {
  legal: "משפטי",
  political: "פוליטי",
  social: "חברתי",
  economic: "כלכלי",
  military: "צבאי",
  religious: "דתי",
};

export const SENTIMENT_LABELS: Record<string, string> = {
  critical: "ביקורתי",
  supportive: "תומך",
  neutral: "ניטרלי",
};

export const SENTIMENT_COLORS: Record<string, string> = {
  critical: "bg-red-100 text-red-700",
  supportive: "bg-green-100 text-green-700",
  neutral: "bg-gray-100 text-gray-600",
};
