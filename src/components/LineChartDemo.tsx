import React from "react";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const MONTHLY_DATA = [
    { month: "Jan", contacts: 18, messages: 32, meetings: 8 },
    { month: "Feb", contacts: 25, messages: 45, meetings: 12 },
    { month: "Mar", contacts: 31, messages: 38, meetings: 15 },
    { month: "Apr", contacts: 22, messages: 52, meetings: 10 },
    { month: "May", contacts: 40, messages: 61, meetings: 20 },
    { month: "Jun", contacts: 35, messages: 55, meetings: 18 },
    { month: "Jul", contacts: 48, messages: 70, meetings: 25 },
    { month: "Aug", contacts: 52, messages: 68, meetings: 22 },
];

const code = `import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", contacts: 18, messages: 32 },
  { month: "Feb", contacts: 25, messages: 45 },
  // ...
];

export function MyLineChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="contacts" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="messages" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}`;

export function LineChartDemo() {
    const { t } = useAppContext();

    return (
        <DemoWrapper title={t("lineChartTitle")} description={t("lineChartDesc")} code={code}>
            <div className="w-full space-y-4">
                <p className="text-sm text-default-500">{t("lineChartLegend")}</p>

                <div className="w-full h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={MONTHLY_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--heroui-default-200)" />
                            <XAxis
                                dataKey="month"
                                tick={{ fontSize: 12, fill: "var(--heroui-default-500)" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                tick={{ fontSize: 12, fill: "var(--heroui-default-500)" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: "12px",
                                    border: "1px solid var(--heroui-default-200)",
                                    background: "var(--heroui-content1)",
                                    color: "var(--heroui-foreground)",
                                    fontSize: "13px",
                                }}
                            />
                            <Legend
                                iconSize={10}
                                formatter={(value) => (
                                    <span style={{ fontSize: "13px", color: "var(--heroui-default-600)" }}>{value}</span>
                                )}
                            />
                            <Line
                                type="monotone"
                                dataKey="contacts"
                                stroke="#6366f1"
                                strokeWidth={2.5}
                                dot={{ r: 4, fill: "#6366f1", stroke: "white", strokeWidth: 2 }}
                                activeDot={{ r: 6 }}
                                animationDuration={800}
                            />
                            <Line
                                type="monotone"
                                dataKey="messages"
                                stroke="#06b6d4"
                                strokeWidth={2.5}
                                dot={{ r: 4, fill: "#06b6d4", stroke: "white", strokeWidth: 2 }}
                                activeDot={{ r: 6 }}
                                animationDuration={1000}
                            />
                            <Line
                                type="monotone"
                                dataKey="meetings"
                                stroke="#10b981"
                                strokeWidth={2.5}
                                dot={{ r: 4, fill: "#10b981", stroke: "white", strokeWidth: 2 }}
                                activeDot={{ r: 6 }}
                                animationDuration={1200}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex gap-4 flex-wrap">
                    {[
                        { key: "contacts", color: "#6366f1", label: "Contacts" },
                        { key: "messages", color: "#06b6d4", label: "Messages" },
                        { key: "meetings", color: "#10b981", label: "Meetings" },
                    ].map((s) => (
                        <div key={s.key} className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full" style={{ background: s.color }} />
                            <span className="text-xs text-default-600">{s.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </DemoWrapper>
    );
}
