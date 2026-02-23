import React, { useState } from "react";
import { CxTextarea } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const MAX_CHARS = 300;

const code = `import { CxTextarea } from "./ui";
import { useState } from "react";

const MAX = 300;

export function MyTextArea() {
  const [value, setValue] = useState("");

  return (
    <CxTextarea
      label="Message"
      placeholder="Write your message here..."
      description={\`\${value.length}/\${MAX} characters\`}
      maxLength={MAX}
      minRows={3}
      maxRows={6}
      value={value}
      onValueChange={setValue}
      className="max-w-xs"
    />
  );
}`;

export function TextAreaDemo() {
    const { t } = useAppContext();
    const [value, setValue] = useState("");

    return (
        <DemoWrapper title={t("textAreaTitle")} description={t("textAreaDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <CxTextarea
                    label={t("textAreaLabel")}
                    placeholder={t("textAreaPlaceholder")}
                    description={`${value.length} / ${MAX_CHARS} ${t("textAreaCharCount")}`}
                    maxLength={MAX_CHARS}
                    minRows={3}
                    maxRows={6}
                    value={value}
                    onValueChange={setValue}
                    color={value.length > MAX_CHARS * 0.9 ? "warning" : "default"}
                    className="max-w-sm"
                />
                {value.length >= MAX_CHARS && (
                    <p className="text-xs text-warning">{t("textAreaWarning")}</p>
                )}
                <CxTextarea
                    label={t("textAreaLabelReadOnly")}
                    value={t("textAreaValueReadOnly")}
                    isReadOnly
                    variant="bordered"
                    minRows={2}
                    className="max-w-sm"
                />
                <CxTextarea
                    label={t("textAreaLabelDisabled")}
                    placeholder={t("textAreaPlaceholderDisabled")}
                    isDisabled
                    minRows={2}
                    className="max-w-sm"
                />
            </div>
        </DemoWrapper>
    );
}
