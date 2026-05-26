import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  breadcrumb?: { label: string; onClick?: () => void }[];
}

export default function PageHeader({ title, subtitle, actions, breadcrumb }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
      <div>
        {breadcrumb && (
          <div className="flex items-center gap-2 mb-2">
            {breadcrumb.map((crumb, i) => (
              <div key={i} className="flex items-center gap-2">
                {i > 0 && <span className="text-slate-300 text-sm">/</span>}
                <button
                  onClick={crumb.onClick}
                  className={`text-sm ${crumb.onClick ? "text-brand-primary hover:underline cursor-pointer" : "text-slate-400 cursor-default"}`}
                >
                  {crumb.label}
                </button>
              </div>
            ))}
          </div>
        )}
        <h1 className="text-2xl font-bold text-slate-800 font-display">{title}</h1>
        {subtitle && <p className="text-slate-500 text-sm mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3 flex-shrink-0">{actions}</div>}
    </div>
  );
}
