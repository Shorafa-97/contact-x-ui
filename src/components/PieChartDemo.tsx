import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"];

const INITIAL_DATA = [
    { name: "Clients", value: 42 },
    { name: "Partners", value: 28 },
    { name: "Prospects", value: 35 },
    { name: "Vendors", value: 18 },
    { name: "Internal", value: 15 },
    { name: "Other", value: 9 },
];

const code = `import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Clients", value: 42 },
  { name: "Partners", value: 28 },
  { name: "Prospects", value: 35 },
];
const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4"];

export function MyPieChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          animationBegin={0}
          animationDuration={800}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}`;

export function PieChartDemo() {
    const { t } = useAppContext();
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const total = INITIAL_DATA.reduce((s, d) => s + d.value, 0);

    return (
        <DemoWrapper title={t("pieChartTitle")} description={t("pieChartDesc")} code={code}>
            <div className="w-full space-y-4">
                <div className="flex items-center justify-between">
                    <p className="text-sm text-default-500">{t("pieChartLegend")}</p>
                    <p className="text-sm font-semibold text-foreground">
                        {t("pieChartTotal")} <span className="text-primary">{total}</span>
                    </p>
                </div>

                <div className="w-full h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={INITIAL_DATA}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={3}
                                dataKey="value"
                                animationBegin={0}
                                animationDuration={800}
                                onMouseEnter={(_, index) => setActiveIndex(index)}
                                onMouseLeave={() => setActiveIndex(null)}
                            >
                                {INITIAL_DATA.map((_, index) => (
                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                        opacity={activeIndex === null || activeIndex === index ? 1 : 0.5}
                                        stroke="none"
                                    />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value: number, name: string) => [value, name]}
                                contentStyle={{
                                    borderRadius: "12px",
                                    border: "1px solid var(--heroui-default-200)",
                                    background: "var(--heroui-content1)",
                                    color: "var(--heroui-foreground)",
                                    fontSize: "13px",
                                }}
                            />
                            <Legend
                                iconType="circle"
                                iconSize={10}
                                formatter={(value) => (
                                    <span style={{ fontSize: "13px", color: "var(--heroui-default-600)" }}>{value}</span>
                                )}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {INITIAL_DATA.map((item, i) => (
                        <div
                            key={item.name}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-default-50 border border-default-100"
                        >
                            <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                            <span className="text-xs text-default-600 truncate">{item.name}</span>
                            <span className="text-xs font-bold text-foreground ms-auto">{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </DemoWrapper>
    );
}
