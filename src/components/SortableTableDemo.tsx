import React, { useState } from "react";
import { CxButton, CxChip, CxProgress } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

type SortKey = "name" | "type" | "email" | "status" | "completeness";
type SortDir = "asc" | "desc";

interface Row {
    id: number;
    name: string;
    type: string;
    email: string;
    status: "active" | "inactive" | "pending";
    completeness: number;
}

const STATUS_COLOR = { active: "success", inactive: "danger", pending: "warning" } as const;

const INITIAL_ROWS: Row[] = [
    { id: 1, name: "Abdullah Afifi", type: "External", email: "abdoafifi@live.com", status: "active", completeness: 100 },
    { id: 2, name: "Omar Afifi", type: "Employee", email: "omar@live.com", status: "active", completeness: 98 },
    { id: 3, name: "Abdelrahman AlShorafa", type: "VIP", email: "test@test.com", status: "active", completeness: 66 },
    { id: 4, name: "John Smith", type: "Citizen", email: "—", status: "pending", completeness: 36 },
    { id: 5, name: "Jane Doe", type: "Citizen", email: "—", status: "inactive", completeness: 36 },
];

const code = `// Custom sortable table with no HeroUI table primitives
const [sortKey, setSortKey] = useState<SortKey>("name");
const [sortDir, setSortDir] = useState<SortDir>("asc");

const sorted = [...rows].sort((a, b) => {
  const v = a[sortKey] < b[sortKey] ? -1 : a[sortKey] > b[sortKey] ? 1 : 0;
  return sortDir === "asc" ? v : -v;
});

function SortIndicator({ col }) {
  if (sortKey !== col) return <span className="text-default-300">↕</span>;
  return sortDir === "asc" ? <span>↑</span> : <span>↓</span>;
}`;

export function SortableTableDemo() {
    const { t } = useAppContext();
    const [rows] = useState(INITIAL_ROWS);
    const [sortKey, setSortKey] = useState<SortKey>("completeness");
    const [sortDir, setSortDir] = useState<SortDir>("desc");

    const toggle = (key: SortKey) => {
        if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        else { setSortKey(key); setSortDir("asc"); }
    };

    const sorted = [...rows].sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        const cmp = av < bv ? -1 : av > bv ? 1 : 0;
        return sortDir === "asc" ? cmp : -cmp;
    });

    const SortIcon = ({ col }: { col: SortKey }) =>
        sortKey === col
            ? <span className="text-primary">{sortDir === "asc" ? " ↑" : " ↓"}</span>
            : <span className="text-default-300"> ↕</span>;

    const colCls = (col: SortKey) =>
        `text-xs font-semibold text-default-500 uppercase tracking-wide cursor-pointer select-none hover:text-foreground transition-colors px-3 py-2.5 text-start whitespace-nowrap ${sortKey === col ? "text-primary" : ""}`;

    return (
        <DemoWrapper title={t("sortableTableTitle")} description={t("sortableTableDesc")} code={code}>
            <div className="w-full max-w-2xl rounded-xl border border-default-200 overflow-hidden">
                {/* Header */}
                <div className="grid grid-cols-[1fr_100px_120px_90px_120px_80px] bg-default-50 border-b border-default-200">
                    {(
                        [
                            ["name", t("sortableTableColName")],
                            ["type", t("sortableTableColType")],
                            ["email", t("sortableTableColEmail")],
                            ["status", t("sortableTableColStatus")],
                            ["completeness", t("sortableTableColCompleteness")],
                        ] as [SortKey, string][]
                    ).map(([key, label]) => (
                        <button key={key} className={colCls(key)} onClick={() => toggle(key)}>
                            {label}<SortIcon col={key} />
                        </button>
                    ))}
                    <span className="text-xs font-semibold text-default-500 uppercase tracking-wide px-3 py-2.5">
                        {t("sortableTableColActions")}
                    </span>
                </div>

                {/* Rows */}
                {sorted.map((row, i) => (
                    <div
                        key={row.id}
                        className={`grid grid-cols-[1fr_100px_120px_90px_120px_80px] items-center border-b border-default-100 last:border-0 hover:bg-default-50 transition-colors ${i % 2 === 1 ? "bg-default-50/40" : ""}`}
                    >
                        <span className="px-3 py-2.5 text-sm font-medium text-foreground truncate">{row.name}</span>
                        <span className="px-3 py-2.5 text-xs text-default-500">{row.type}</span>
                        <span className="px-3 py-2.5 text-xs text-default-400 truncate">{row.email}</span>
                        <span className="px-3 py-2.5">
                            <CxChip color={STATUS_COLOR[row.status]} size="sm" variant="flat" className="capitalize">{row.status}</CxChip>
                        </span>
                        <div className="px-3 py-2.5">
                            <CxProgress value={row.completeness} size="sm"
                                color={row.completeness === 100 ? "success" : row.completeness >= 60 ? "primary" : "warning"}
                                showValueLabel className="max-w-[100px]" />
                        </div>
                        <div className="px-3 py-2.5 flex gap-1">
                            <CxButton isIconOnly size="sm" variant="light" aria-label="view">👁</CxButton>
                            <CxButton isIconOnly size="sm" variant="light" aria-label="edit">✎</CxButton>
                        </div>
                    </div>
                ))}
            </div>
        </DemoWrapper>
    );
}
