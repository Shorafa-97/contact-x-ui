import React, { useState } from "react";
import { CxSlider } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const code = `import { CxSlider } from "./ui";
import { useState } from "react";

export function MySlider() {
  const [vol, setVol] = useState(60);

  return (
    <CxSlider
      label="Volume"
      step={1}
      maxValue={100}
      minValue={0}
      value={vol}
      onChange={(v) => setVol(v as number)}
      className="max-w-md"
      color="secondary"
    />
  );
}`;

export function SliderDemo() {
    const { t } = useAppContext();
    const [vol, setVol] = useState(60);
    const [range, setRange] = useState<[number, number]>([200, 800]);
    const [temp, setTemp] = useState(22);

    return (
        <DemoWrapper title={t("sliderTitle")} description={t("sliderDesc")} code={code}>
            <div className="flex flex-col gap-8 w-full max-w-md">

                {/* Volume */}
                <div className="flex flex-col gap-2">
                    <CxSlider
                        label={t("sliderLabelVolume")}
                        step={1}
                        maxValue={100}
                        minValue={0}
                        value={vol}
                        onChange={(v) => setVol(v as number)}
                        color="secondary"
                        showTooltip
                        marks={[
                            { value: 0, label: "0" },
                            { value: 50, label: "50" },
                            { value: 100, label: "100" },
                        ]}
                    />
                    <p className="text-xs text-default-400 text-end">{t("sliderValue")} {vol}</p>
                </div>

                {/* Price Range */}
                <div className="flex flex-col gap-2">
                    <CxSlider
                        label={t("sliderLabelRange")}
                        step={50}
                        minValue={0}
                        maxValue={2000}
                        value={range}
                        onChange={(v) => setRange(v as [number, number])}
                        color="primary"
                        showTooltip
                        formatOptions={{ style: "currency", currency: "USD" }}
                    />
                    <p className="text-xs text-default-400 text-end">{t("sliderValue")} ${range[0]} – ${range[1]}</p>
                </div>

                {/* Temperature */}
                <div className="flex flex-col gap-2">
                    <CxSlider
                        label={t("sliderLabelTemp")}
                        step={1}
                        minValue={-10}
                        maxValue={50}
                        value={temp}
                        onChange={(v) => setTemp(v as number)}
                        color={temp < 0 ? "danger" : temp < 15 ? "primary" : temp < 35 ? "success" : "warning"}
                        showTooltip
                    />
                    <p className="text-xs text-default-400 text-end">{t("sliderValue")} {temp}°C</p>
                </div>

                {/* Disabled */}
                <CxSlider
                    label={t("sliderLabelDisabled")}
                    value={40}
                    isDisabled
                    color="default"
                />
            </div>
        </DemoWrapper>
    );
}
