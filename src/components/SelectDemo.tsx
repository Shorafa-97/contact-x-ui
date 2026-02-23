import React, { useState } from "react";
import { CxSelect, CxSelectItem } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const fruitKeys = ["apple", "banana", "cherry", "mango", "orange"] as const;
const fruitLabels: Record<string, string> = {
    apple: "🍎 Apple",
    banana: "🍌 Banana",
    cherry: "🍒 Cherry",
    mango: "🥭 Mango",
    orange: "🍊 Orange",
};

const code = `import { CxSelect, CxSelectItem } from "./ui";

const fruits = [
  { key: "apple", label: "Apple" },
  { key: "banana", label: "Banana" },
  { key: "cherry", label: "Cherry" },
];

export function MySelect() {
  return (
    <CxSelect
      label="Favorite Fruit"
      placeholder="Select a fruit"
      className="max-w-xs"
    >
      {fruits.map((fruit) => (
        <CxSelectItem key={fruit.key}>
          {fruit.label}
        </CxSelectItem>
      ))}
    </CxSelect>
  );
}`;

export function SelectDemo() {
    const { t } = useAppContext();
    const [selected, setSelected] = useState<string>("");

    return (
        <DemoWrapper title={t("selectTitle")} description={t("selectDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <CxSelect
                    label={t("selectLabelFruit")}
                    placeholder={t("selectPlaceholderFruit")}
                    selectedKeys={selected ? [selected] : []}
                    onSelectionChange={(keys) => setSelected([...keys][0] as string)}
                    description={t("selectDescriptionFruit")}
                    className="max-w-xs"
                >
                    {fruitKeys.map((key) => (
                        <CxSelectItem key={key}>{fruitLabels[key]}</CxSelectItem>
                    ))}
                </CxSelect>
                {selected && (
                    <p className="text-sm text-default-500">
                        {t("selectSelected")} <span className="text-primary font-medium">{fruitLabels[selected]}</span>
                    </p>
                )}
                <CxSelect
                    label={t("selectLabelStatus")}
                    placeholder={t("selectPlaceholderStatus")}
                    color="secondary"
                    variant="bordered"
                    className="max-w-xs"
                >
                    <CxSelectItem key="active">{t("selectActive")}</CxSelectItem>
                    <CxSelectItem key="inactive">{t("selectInactive")}</CxSelectItem>
                    <CxSelectItem key="pending">{t("selectPending")}</CxSelectItem>
                </CxSelect>
                <CxSelect
                    label={t("selectLabelPriority")}
                    placeholder={t("selectPlaceholderPriority")}
                    isDisabled
                    className="max-w-xs"
                >
                    <CxSelectItem key="low">{t("selectLow")}</CxSelectItem>
                    <CxSelectItem key="high">{t("selectHigh")}</CxSelectItem>
                </CxSelect>
            </div>
        </DemoWrapper>
    );
}
