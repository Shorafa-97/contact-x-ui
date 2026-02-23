import React from "react";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

interface StatCardProps {
    icon: string;
    label: string;
    value: string | number;
    trend?: number; // positive = up, negative = down
    trendLabel?: string;
    color?: string;
}

function StatCard({ icon, label, value, trend, trendLabel, color }: StatCardProps) {
    const trendColor = trend === undefined ? "" : trend >= 0 ? "text-success" : "text-danger";
    const trendArrow = trend === undefined ? "" : trend >= 0 ? "↑" : "↓";
    return (
        <div className={`
      rounded-2xl border border-default-200 bg-content1 p-5
      flex flex-col gap-3 hover:shadow-md hover:border-default-300 transition-all duration-150
    `}>
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-default-500 uppercase tracking-wide">{label}</span>
                <span className={`text-2xl ${color}`}>{icon}</span>
            </div>
            <p className="text-3xl font-bold text-foreground">{value}</p>
            {trend !== undefined && (
                <p className={`text-xs font-medium ${trendColor}`}>
                    {trendArrow} {Math.abs(trend)}% <span className="text-default-400">{trendLabel}</span>
                </p>
            )}
        </div>
    );
}

const code = `function StatCard({ icon, label, value, trend, trendLabel }) {
  return (
    <div className="rounded-2xl border p-5 hover:shadow-md transition-all">
      <div className="flex justify-between mb-3">
        <span className="text-xs text-default-500 uppercase">{label}</span>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-3xl font-bold">{value}</p>
      {trend !== undefined && (
        <p className={\`text-xs \${trend >= 0 ? "text-success" : "text-danger"}\`}>
          {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}% {trendLabel}
        </p>
      )}
    </div>
  );
}`;

export function StatCardDemo() {
    const { t } = useAppContext();

    const stats: StatCardProps[] = [
        { icon: "👥", label: t("statCardTotalContacts"), value: 18, trend: +12, trendLabel: t("statCardVsLast"), color: "text-blue-500" },
        { icon: "🏢", label: t("statCardTotalEntities"), value: 8, trend: +4, trendLabel: t("statCardVsLast"), color: "text-purple-500" },
        { icon: "📊", label: t("statCardCompleteness"), value: "59%", trend: +5, trendLabel: t("statCardVsLast"), color: "text-emerald-500" },
        { icon: "⚠️", label: t("statCardDuplicates"), value: "0%", trend: -2, trendLabel: t("statCardVsLast"), color: "text-rose-500" },
    ];

    return (
        <DemoWrapper title={t("statCardTitle")} description={t("statCardDesc")} code={code}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
                {stats.map((s) => (
                    <StatCard key={s.label} {...s} />
                ))}
            </div>
        </DemoWrapper>
    );
}
