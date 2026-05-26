import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "INR"): string {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)}Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function generateId(prefix = "id"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateOrderNumber(prefix: string): string {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const random = Math.floor(Math.random() * 9000 + 1000);
  return `${prefix}${year}${month}${random}`;
}

export function calculateGST(amount: number, gstRate: number, isInterState = false) {
  const taxAmount = (amount * gstRate) / 100;
  if (isInterState) {
    return { cgst: 0, sgst: 0, igst: taxAmount, total: taxAmount };
  }
  return {
    cgst: taxAmount / 2,
    sgst: taxAmount / 2,
    igst: 0,
    total: taxAmount,
  };
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    active: "badge-green",
    completed: "badge-green",
    delivered: "badge-green",
    paid: "badge-green",
    received: "badge-green",
    approved: "badge-green",
    confirmed: "badge-green",
    verified: "badge-green",
    pending: "badge-amber",
    draft: "badge-amber",
    processing: "badge-blue",
    in_transit: "badge-blue",
    sent: "badge-blue",
    partial: "badge-blue",
    cancelled: "badge-red",
    overdue: "badge-red",
    returned: "badge-red",
    inactive: "badge-red",
    low_stock: "badge-amber",
    out_of_stock: "badge-red",
    pending_approval: "badge-amber",
  };
  return map[status] || "badge-blue";
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
