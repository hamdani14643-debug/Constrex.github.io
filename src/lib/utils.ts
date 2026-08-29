import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPKR(n: number, compact = false) {
  if (!Number.isFinite(n)) return "—";
  if (compact) {
    if (n >= 10000000) return `${(n / 10000000).toFixed(2)} crore`;
    if (n >= 100000) return `${(n / 100000).toFixed(2)} lakh`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  }
  return new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(Math.round(n));
}

export function reference(prefix: string) {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `${prefix}-${stamp}${rand}`;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
