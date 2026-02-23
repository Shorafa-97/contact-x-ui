import React, { useState } from "react";
import { CxInput } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const code = `import { CxInput } from "./ui";

export function MyTextInput() {
  return (
    <CxInput
      label="Full Name"
      placeholder="Enter your name"
      description="Your display name"
      className="max-w-xs"
    />
  );
}`;

export function TextInputDemo() {
    const { t } = useAppContext();
    const [value, setValue] = useState("");

    return (
        <DemoWrapper title={t("textInputTitle")} description={t("textInputDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <CxInput
                    label={t("textInputLabelName")}
                    placeholder={t("textInputPlaceholderName")}
                    description={t("textInputDescName")}
                    value={value}
                    onValueChange={setValue}
                    startContent={<span className="text-default-400 text-sm">👤</span>}
                    isClearable
                    className="max-w-xs"
                />
                <CxInput
                    label={t("textInputLabelUsername")}
                    placeholder={t("textInputPlaceholderUsername")}
                    variant="bordered"
                    startContent={<span className="text-default-400 text-sm font-medium">@</span>}
                    className="max-w-xs"
                />
                <CxInput
                    label={t("textInputLabelReadOnly")}
                    value="contact-x-ui"
                    isReadOnly
                    variant="flat"
                    className="max-w-xs"
                />
                <CxInput
                    label={t("textInputLabelDisabled")}
                    placeholder={t("textInputPlaceholderDisabled")}
                    isDisabled
                    className="max-w-xs"
                />
            </div>
        </DemoWrapper>
    );
}
