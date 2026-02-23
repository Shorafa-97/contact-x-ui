import React from "react";
import { CxTabs, CxTab, CxChip, CxProgress } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const code = `import { CxTabs, CxTab } from "./ui";

// solid / underlined / bordered variants
<CxTabs color="primary" variant="underlined">
  <CxTab key="personal" title="Personal Info">…</CxTab>
  <CxTab key="contact"  title="Contact Details">…</CxTab>
  <CxTab key="work"     title="Employment">…</CxTab>
  <CxTab key="audit"    title="Audit Logs">…</CxTab>
</CxTabs>`;

const AUDIT_ROWS = [
    { action: "Update", field: "Email", old: "—", new: "abdoafifi@live.com", time: "2025-02-01 09:12" },
    { action: "Create", field: "Contact", old: "—", new: "Abdullah Afifi", time: "2024-11-05 14:30" },
];

export function TabsDemo() {
    const { t } = useAppContext();

    const tabContent = (variant: "solid" | "underlined" | "bordered") => (
        <div className="border border-default-200 rounded-xl overflow-hidden">
            <CxTabs
                aria-label={`Tabs — ${variant}`}
                color="primary"
                variant={variant}
                className="px-2 pt-2"
            >
                <CxTab key="personal" title={t("tabsPersonal")}>
                    <div className="p-4 space-y-2 text-sm">
                        <div className="flex gap-4"><span className="w-32 text-default-400">Full Name</span><span>Abdullah Afifi</span></div>
                        <div className="flex gap-4"><span className="w-32 text-default-400">Type</span><span>External</span></div>
                        <div className="flex gap-4"><span className="w-32 text-default-400">Nationality</span><span>Egyptian</span></div>
                        <CxProgress label="Profile Completeness" value={100} color="success" showValueLabel size="sm" className="mt-3" />
                    </div>
                </CxTab>
                <CxTab key="contact" title={t("tabsContact")}>
                    <div className="p-4 space-y-2 text-sm">
                        <div className="flex gap-4"><span className="w-32 text-default-400">Email</span><span>abdoafifi@live.com</span></div>
                        <div className="flex gap-4"><span className="w-32 text-default-400">Phone</span><span>+20 132456789</span></div>
                        <div className="flex gap-4"><span className="w-32 text-default-400">Address</span><span>Cairo, Egypt</span></div>
                    </div>
                </CxTab>
                <CxTab key="employment" title={t("tabsEmployment")}>
                    <div className="p-4 space-y-2 text-sm">
                        <div className="flex gap-4"><span className="w-32 text-default-400">Organization</span><span>Ministry of Foreign</span></div>
                        <div className="flex gap-4"><span className="w-32 text-default-400">Department</span><span>Public Relations</span></div>
                        <div className="flex gap-4"><span className="w-32 text-default-400">Job Title</span><span>Senior Advisor</span></div>
                    </div>
                </CxTab>
                <CxTab key="audit" title={t("tabsAudit")}>
                    <div className="p-4 space-y-2">
                        {AUDIT_ROWS.map((r, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm">
                                <CxChip size="sm" variant="flat"
                                    color={r.action === "Create" ? "success" : r.action === "Update" ? "primary" : "danger"}>
                                    {r.action}
                                </CxChip>
                                <span className="text-default-400 text-xs">{r.time}</span>
                                <span className="text-foreground">{r.field}</span>
                                {r.old !== "—" && <span className="text-default-400 text-xs">✕ {r.old} → {r.new}</span>}
                            </div>
                        ))}
                    </div>
                </CxTab>
            </CxTabs>
        </div>
    );

    return (
        <DemoWrapper title={t("tabsTitle")} description={t("tabsDesc")} code={code}>
            <div className="w-full max-w-lg space-y-6">
                {(["solid", "underlined", "bordered"] as const).map((v) => (
                    <div key={v}>
                        <p className="text-xs text-default-400 font-mono mb-2">variant="{v}"</p>
                        {tabContent(v)}
                    </div>
                ))}
            </div>
        </DemoWrapper>
    );
}
