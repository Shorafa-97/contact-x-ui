import React, { useState } from "react";
import { CxInput } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const code = `import { CxInput } from "./ui";

export function MyNumberInput() {
  return (
    <CxInput
      type="number"
      label="Quantity"
      placeholder="0"
      min={0}
      max={100}
      step={1}
      className="max-w-xs"
    />
  );
}`;

export function NumberInputDemo() {
    const { t } = useAppContext();
    const [qty, setQty] = useState("1");
    const [price, setPrice] = useState("");

    return (
        <DemoWrapper title={t("numberInputTitle")} description={t("numberInputDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <CxInput
                    type="number"
                    label={t("numberInputLabelQty")}
                    placeholder="0"
                    min={0}
                    max={999}
                    step={1}
                    value={qty}
                    onValueChange={setQty}
                    description={t("numberInputDescQty")}
                    endContent={<span className="text-default-400 text-xs">{t("numberInputUnitQty")}</span>}
                    className="max-w-xs"
                />
                <CxInput
                    type="number"
                    label={t("numberInputLabelPrice")}
                    placeholder="0.00"
                    min={0}
                    step={0.01}
                    value={price}
                    onValueChange={setPrice}
                    startContent={<span className="text-default-400 text-sm font-medium">$</span>}
                    variant="bordered"
                    color="success"
                    className="max-w-xs"
                />
                <CxInput
                    type="number"
                    label={t("numberInputLabelAge")}
                    placeholder={t("numberInputPlaceholderAge")}
                    min={1}
                    max={120}
                    isDisabled
                    className="max-w-xs"
                />
            </div>
        </DemoWrapper>
    );
}
