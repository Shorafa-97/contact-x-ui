import React, { useState } from "react";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend,
} from "recharts";
import { CxTabs, CxTab } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const CONTACTS_BY_TYPE = [
    { name: "Citizen", value: 11 },
    { name: "Employee", value: 3 },
    { name: "External", value: 2 },
    { name: "VIP", value: 2 },
];

const ENTITIES_BY_TYPE = [
    { name: "Public", value: 6 },
    { name: "Semi-Gov", value: 2 },
    { name: "Private", value: 2 },
    { name: "International", value: 1 },
    { name: "NGO", value: 1 },
];

const COMPLETENESS = [
    { name: "0–19%", value: 0 },
    { name: "20–39%", value: 4 },
    { name: "40–59%", value: 5 },
    { name: "60–79%", value: 3 },
    { name: "80–100%", value: 6 },
];

const PALETTE = ["#6366f1", "#22d3ee", "#f59e0b", "#10b981", "#f43f5e", "#8b5cf6"];

const code = `import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { name: "Citizen", value: 11 },
  { name: "Employee", value: 3 },
  { name: "External", value: 2 },
  { name: "VIP", value: 2 },
];

<ResponsiveContainer width="100%" height={260}>
  <BarChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
    <YAxis tick={{ fontSize: 12 }} />
    <Tooltip />
    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
      {data.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
    </Bar>
  </BarChart>
</ResponsiveContainer>`;

function Chart({ data }: { data: { name: string; value: number }[] }) {
    return (
        <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--heroui-default-100)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                    contentStyle={{
                        background: "var(--heroui-content1)",
                        border: "1px solid var(--heroui-default-200)",
                        borderRadius: "12px",
                        fontSize: "12px",
                    }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {data.map((_, i) => (
                        <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}

export function BarChartDemo() {
    const { t } = useAppContext();

    const tabs = [
        { key: "contacts", label: t("barChartByType"), data: CONTACTS_BY_TYPE },
        { key: "entities", label: t("barChartByEntity"), data: ENTITIES_BY_TYPE },
        { key: "completeness", label: t("barChartCompleteness"), data: COMPLETENESS },
    ];

    return (
        <DemoWrapper title={t("barChartTitle")} description={t("barChartDesc")} code={code}>
            <div className="w-full max-w-xl">
                <CxTabs aria-label="Bar chart tabs" color="primary" variant="underlined">
                    {tabs.map((tab) => (
                        <CxTab key={tab.key} title={tab.label}>
                            <div className="pt-4">
                                <Chart data={tab.data} />
                            </div>
                        </CxTab>
                    ))}
                </CxTabs>
            </div>
        </DemoWrapper>
    );
}
