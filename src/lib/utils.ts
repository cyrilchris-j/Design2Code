import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "…";
}

export function randomId(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const FRAMEWORKS = [
  { id: "react", label: "React", icon: "⚛️", color: "#61dafb" },
  { id: "nextjs", label: "Next.js", icon: "▲", color: "#ffffff" },
  { id: "html", label: "HTML/CSS", icon: "🌐", color: "#e34f26" },
  { id: "vue", label: "Vue", icon: "🔺", color: "#42b883" },
  { id: "angular", label: "Angular", icon: "🅰️", color: "#dd0031" },
  { id: "flutter", label: "Flutter", icon: "💙", color: "#54c5f8" },
] as const;

export type FrameworkId = (typeof FRAMEWORKS)[number]["id"];
