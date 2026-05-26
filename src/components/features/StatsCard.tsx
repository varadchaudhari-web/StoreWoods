import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: { value: number; label: string };
  color?: "green" | "amber" | "blue" | "red" | "purple";
  onClick?: () => void;
  className?: string;
}

const COLOR_MAP = {
  green: {
    bg: "bg-forest-50",
    iconBg: "bg-gradient-to-br from-brand-primary to-brand-primary-light",
    badge: "text-brand-primary bg-forest-100",
    value: "text-brand-primary",
  },
  amber: {
    bg: "bg-amber-50",
    iconBg: "bg-gradient-to-br from-amber-500 to-amber-600",
    badge: "text-amber-700 bg-amber-100",
    value: "text-amber-700",
  },
  blue: {
    bg: "bg-blue-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
    badge: "text-blue-700 bg-blue-100",
    value: "text-blue-700",
  },
  red: {
    bg: "bg-red-50",
    iconBg: "bg-gradient-to-br from-red-500 to-red-600",
    badge: "text-red-700 bg-red-100",
    value: "text-red-700",
  },
  purple: {
    bg: "bg-purple-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
    badge: "text-purple-700 bg-purple-100",
    value: "text-purple-700",
  },
};

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = "green",
  onClick,
  className = "",
}: StatsCardProps) {
  const colors = COLOR_MAP[color];

  return (
    <motion.div
      whileHover={onClick ? { y: -2, boxShadow: "0 8px 40px rgba(22,101,52,0.12)" } : {}}
      className={`premium-card p-4 lg:p-5 overflow-hidden ${onClick ? "cursor-pointer" : ""} ${className}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3 gap-2">
        <div className={`w-12 h-12 ${colors.iconBg} rounded-xl flex items-center justify-center text-white text-xl shadow-sm`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold flex-shrink-0 max-w-[100px] ${colors.badge}`}>
            <span className="whitespace-nowrap">{trend.value > 0 ? "+" : ""}{trend.value}%</span>
          </div>
        )}
      </div>
      <div className={`metric-value ${colors.value} mb-1 break-words min-w-0 leading-tight`} style={{ wordBreak: "break-word", overflowWrap: "anywhere" }}>{value}</div>
      <div className="text-sm font-semibold text-slate-600 truncate">{title}</div>
      {subtitle && <div className="text-xs text-slate-400 mt-1 truncate">{subtitle}</div>}
    </motion.div>
  );
}
