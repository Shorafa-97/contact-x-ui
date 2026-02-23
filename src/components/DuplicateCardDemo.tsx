import React, { useState } from "react";
import { CxButton, CxChip } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

interface DuplicatePair {
    id: number;
    similarity: number;
    matchedFields: string[];
    a: { name: string; email: string; phone: string; type: string };
    b: { name: string; email: string; phone: string; type: string };
}

const INITIAL_PAIRS: DuplicatePair[] = [
    {
        id: 1, similarity: 87,
        matchedFields: ["name", "email"],
        a: { name: "Ahmed Hassan", email: "ahmed@contact-x.dev", phone: "+20 101234", type: "Citizen" },
        b: { name: "Ahmed Hassan", email: "ahmed@contact-x.dev", phone: "", type: "Employee" },
    },
    {
        id: 2, similarity: 70,
        matchedFields: ["name"],
        a: { name: "Sara Mohamed", email: "sara@work.com", phone: "+20 506789", type: "VIP" },
        b: { name: "Sara Mohamed", email: "s.m@personal.com", phone: "+20 506789", type: "Citizen" },
    },
];

const simColor = (s: number) => s >= 80 ? "danger" : s >= 60 ? "warning" : "default";

const code = `// Side-by-side duplicate comparison
<div className="grid grid-cols-2 gap-4">
  <ContactCard record={pair.a} />
  <ContactCard record={pair.b} />
</div>
<div className="flex gap-2">
  <CxChip size="sm">{pair.similarity}% similarity</CxChip>
  {pair.matchedFields.map(f => <CxChip key={f} size="sm" variant="flat">{f}</CxChip>)}
</div>
<div className="flex gap-2">
  <CxButton color="primary" onPress={merge}>Merge</CxButton>
  <CxButton variant="flat"  onPress={dismiss}>Dismiss</CxButton>
</div>`;

export function DuplicateCardDemo() {
    const { t } = useAppContext();
    const [pairs, setPairs] = useState(INITIAL_PAIRS);

    const dismiss = (id: number) => setPairs((p) => p.filter((x) => x.id !== id));
    const merge = (id: number) => setPairs((p) => p.filter((x) => x.id !== id));

    return (
        <DemoWrapper title={t("duplicateCardTitle")} description={t("duplicateCardDesc")} code={code}>
            <div className="w-full max-w-2xl space-y-6">
                {pairs.length === 0 && (
                    <div className="py-12 flex flex-col items-center gap-2 text-default-400">
                        <span className="text-4xl">✅</span>
                        <p className="text-sm">No duplicates found</p>
                    </div>
                )}

                {pairs.map((pair) => (
                    <div key={pair.id} className="rounded-2xl border border-default-200 bg-content1 overflow-hidden">
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 bg-default-50 border-b border-default-200">
                            <div className="flex items-center gap-2">
                                <CxChip color={simColor(pair.similarity)} size="sm" variant="flat" className="font-semibold">
                                    {pair.similarity}% {t("duplicateCardSimilarity")}
                                </CxChip>
                                <span className="text-xs text-default-400">{t("duplicateCardFields")}:</span>
                                {pair.matchedFields.map((f) => (
                                    <CxChip key={f} size="sm" variant="bordered" className="font-mono">{f}</CxChip>
                                ))}
                            </div>
                        </div>

                        {/* Side by side */}
                        <div className="grid grid-cols-2 divide-x divide-default-200">
                            {[pair.a, pair.b].map((rec, i) => (
                                <div key={i} className="p-4 space-y-1.5">
                                    <p className="text-[10px] font-semibold text-default-400 uppercase tracking-wider">
                                        {t("duplicateCardRecord")} {i + 1}
                                    </p>
                                    <p className="font-semibold text-foreground text-sm">{rec.name}</p>
                                    <p className="text-xs text-default-400">{rec.email || "—"}</p>
                                    <p className="text-xs text-default-400">{rec.phone || "—"}</p>
                                    <CxChip size="sm" variant="flat" color="primary" className="mt-1">{rec.type}</CxChip>
                                </div>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 px-4 py-3 border-t border-default-200 bg-default-50">
                            <CxButton size="sm" color="primary" onPress={() => merge(pair.id)}>
                                {t("duplicateCardMerge")}
                            </CxButton>
                            <CxButton size="sm" variant="flat" color="default" onPress={() => dismiss(pair.id)}>
                                {t("duplicateCardDismiss")}
                            </CxButton>
                        </div>
                    </div>
                ))}
            </div>
        </DemoWrapper>
    );
}
