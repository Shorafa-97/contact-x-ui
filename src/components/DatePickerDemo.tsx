import React, { useState } from "react";
import { CxDatePicker } from "./ui";
import { parseDate } from "@internationalized/date";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const code = `import { CxDatePicker } from "./ui";
import { parseDate } from "@internationalized/date";

// showMonthAndYearPickers adds month & year dropdowns to the calendar header
<CxDatePicker
  label="Date of Birth"
  defaultValue={parseDate("1990-03-15")}
  variant="bordered"
  showMonthAndYearPickers
/>`;

export function DatePickerDemo() {
    const { t } = useAppContext();
    const [dobVal, setDobVal] = useState<any>(parseDate("1990-03-15"));

    const variants = ["flat", "bordered", "underlined", "faded"] as const;

    return (
        <DemoWrapper title={t("datePickerTitle")} description={t("datePickerDesc")} code={code}>
            <div className="flex flex-col gap-5 w-full max-w-sm">
                {/* Variant showcase — all with month+year pickers */}
                {variants.map((v) => (
                    <CxDatePicker
                        key={v}
                        label={`${t("datePickerLabelDob")} (${v})`}
                        defaultValue={parseDate("1990-03-15")}
                        variant={v}
                        showMonthAndYearPickers
                    />
                ))}

                {/* Controlled picker with selected value display */}
                <div className="border-t border-default-200 pt-4 space-y-3">
                    <CxDatePicker
                        label={t("datePickerLabelDob")}
                        value={dobVal}
                        onChange={setDobVal}
                        variant="bordered"
                        showMonthAndYearPickers
                    />
                    {dobVal && (
                        <p className="text-xs text-default-400">
                            {t("datePickerSelected")}{" "}
                            <span className="text-foreground font-medium">{dobVal.toString()}</span>
                        </p>
                    )}
                </div>

                {/* Disabled */}
                <CxDatePicker
                    label={t("datePickerLabelAppointment")}
                    defaultValue={parseDate("2025-06-01")}
                    variant="bordered"
                    showMonthAndYearPickers
                    isDisabled
                />
            </div>
        </DemoWrapper>
    );
}
