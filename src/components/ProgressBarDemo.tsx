import React, { useState } from "react";
import { CxProgress, CxButton } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const code = `import { CxProgress } from "./ui";

// Static progress bars
<CxProgress label="Profile Completeness" value={72} color="success" showValueLabel />
<CxProgress label="Upload Progress" value={45} color="primary" showValueLabel />
<CxProgress label="Storage Used" value={88} color="danger" showValueLabel />

// Indeterminate (loading)
<CxProgress label="Loading…" isIndeterminate color="primary" />`;

export function ProgressBarDemo() {
    const { t } = useAppContext();
    const [uploadVal, setUploadVal] = useState(45);
    const [simulating, setSimulating] = useState(false);

    const simulate = () => {
        setSimulating(true);
        setUploadVal(0);
        let v = 0;
        const timer = setInterval(() => {
            v += Math.floor(Math.random() * 8) + 2;
            if (v >= 100) { v = 100; clearInterval(timer); setSimulating(false); }
            setUploadVal(v);
        }, 120);
    };

    const bars = [
        { label: t("progressBarLabelProfile"), value: 72, color: "success" as const, showValueLabel: true },
        { label: t("progressBarLabelUpload"), value: uploadVal, color: "primary" as const, showValueLabel: true },
        { label: t("progressBarLabelStorage"), value: 88, color: "danger" as const, showValueLabel: true },
        { label: t("progressBarLabelTasks"), value: 60, color: "warning" as const, showValueLabel: true },
    ];

    return (
        <DemoWrapper title={t("progressBarTitle")} description={t("progressBarDesc")} code={code}>
            <div className="flex flex-col gap-6 w-full max-w-md">
                {/* Sized bars */}
                {(["sm", "md", "lg"] as const).map((size) => (
                    <CxProgress
                        key={size}
                        size={size}
                        label={`Size: ${size}`}
                        value={65}
                        color="primary"
                        showValueLabel
                    />
                ))}

                <div className="border-t border-default-200 pt-4 flex flex-col gap-4">
                    {bars.map((b) => (
                        <CxProgress key={b.label} label={b.label} value={b.value} color={b.color} showValueLabel={b.showValueLabel} />
                    ))}
                </div>

                {/* Indeterminate */}
                <CxProgress label={t("progressBarLabelIndeterminate")} isIndeterminate color="secondary" />

                {/* Simulate button */}
                <CxButton
                    size="sm" variant="flat" color="primary"
                    onPress={simulate}
                    isDisabled={simulating}
                    className="self-start"
                >
                    {simulating ? `${t("progressBarLabelUpload")} — ${uploadVal}%` : t("progressBarSimulate")}
                </CxButton>
            </div>
        </DemoWrapper>
    );
}
