import React, { useState } from "react";
import { CxButton, CxSelect, CxSelectItem, CxInput } from "./ui";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

interface PhoneEntry {
    id: number;
    countryCode: CountryCode;
    number: string;
    isPrimary: boolean;
}

const COUNTRIES = [
    { code: "EG" as CountryCode, flag: "🇪🇬", dialCode: "+20" },
    { code: "US" as CountryCode, flag: "🇺🇸", dialCode: "+1" },
    { code: "GB" as CountryCode, flag: "🇬🇧", dialCode: "+44" },
    { code: "SA" as CountryCode, flag: "🇸🇦", dialCode: "+966" },
    { code: "AE" as CountryCode, flag: "🇦🇪", dialCode: "+971" },
    { code: "JO" as CountryCode, flag: "🇯🇴", dialCode: "+962" },
];

let _pid = 2;

/** Radio-ring style primary toggle */
function PrimaryRadio({ active, onToggle, label }: { active: boolean; onToggle: () => void; label: string }) {
    return (
        <button
            type="button"
            onClick={onToggle}
            title={label}
            aria-label={label}
            className="flex flex-col items-center gap-0.5 flex-shrink-0 cursor-pointer group"
        >
            <span
                className={`
          w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-150
          ${active
                        ? "border-primary bg-primary"
                        : "border-default-300 group-hover:border-primary/70"}
        `}
            >
                {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
            </span>
        </button>
    );
}

const code = `import { CxButton, CxSelect, CxSelectItem, CxInput } from "./ui";

export function MultiPhoneInput() {
  const [phones, setPhones] = useState([{ id: 1, countryCode: "EG", number: "", isPrimary: true }]);

  const add = () => setPhones([...phones, { id: Date.now(), countryCode: "US", number: "", isPrimary: false }]);
  const remove = (id: number) => setPhones(phones.filter(p => p.id !== id));
  const setPrimary = (id: number) => setPhones(phones.map(p => ({ ...p, isPrimary: p.id === id })));

  // Renders: PrimaryRadio + country select + number input per row
}`;

export function MultiPhoneDemo() {
    const { t } = useAppContext();
    const [phones, setPhones] = useState<PhoneEntry[]>([
        { id: 1, countryCode: "EG", number: "1012345678", isPrimary: true },
        { id: 2, countryCode: "US", number: "", isPrimary: false },
    ]);

    const add = () => setPhones([...phones, { id: ++_pid, countryCode: "US", number: "", isPrimary: false }]);
    const remove = (id: number) => {
        const remaining = phones.filter((p) => p.id !== id);
        if (remaining.length > 0 && !remaining.some((p) => p.isPrimary)) remaining[0].isPrimary = true;
        setPhones(remaining);
    };
    const setPrimary = (id: number) => setPhones(phones.map((p) => ({ ...p, isPrimary: p.id === id })));
    const updateCountry = (id: number, cc: CountryCode) => setPhones(phones.map((p) => p.id === id ? { ...p, countryCode: cc } : p));
    const updateNumber = (id: number, number: string) => setPhones(phones.map((p) => p.id === id ? { ...p, number } : p));

    const isValid = (p: PhoneEntry) => {
        const country = COUNTRIES.find((c) => c.code === p.countryCode);
        if (!country) return false;
        try {
            return parsePhoneNumberFromString(country.dialCode + p.number, p.countryCode)?.isValid() ?? false;
        } catch { return false; }
    };

    return (
        <DemoWrapper title={t("multiPhoneTitle")} description={t("multiPhoneDesc")} code={code}>
            <div className="flex flex-col gap-3 w-full max-w-md">
                {phones.map((entry) => {
                    const valid = entry.number.length > 3 && isValid(entry);
                    const invalid = entry.number.length > 3 && !valid;
                    return (
                        <div key={entry.id} className="flex items-center gap-3">
                            <PrimaryRadio
                                active={entry.isPrimary}
                                onToggle={() => setPrimary(entry.id)}
                                label={t("multiPrimary")}
                            />

                            <CxSelect
                                className="w-28 flex-shrink-0"
                                label="Code"
                                selectedKeys={[entry.countryCode]}
                                onSelectionChange={(keys) => updateCountry(entry.id, [...keys][0] as CountryCode)}
                            >
                                {COUNTRIES.map((c) => (
                                    <CxSelectItem key={c.code} textValue={`${c.flag} ${c.dialCode}`}>
                                        {c.flag} {c.code} ({c.dialCode})
                                    </CxSelectItem>
                                ))}
                            </CxSelect>

                            <CxInput
                                type="tel"
                                label={t("phoneInputLabelNumber")}
                                placeholder={t("phoneInputPlaceholder")}
                                value={entry.number}
                                onValueChange={(v) => updateNumber(entry.id, v)}
                                isInvalid={invalid}
                                color={valid ? "success" : invalid ? "danger" : "default"}
                                endContent={valid ? <span className="text-success">✓</span> : invalid ? <span className="text-danger">✗</span> : null}
                                className="flex-1"
                            />

                            <CxButton
                                isIconOnly size="sm" variant="flat" color="default"
                                onPress={() => remove(entry.id)}
                                isDisabled={phones.length === 1}
                                className="flex-shrink-0"
                            >
                                ✕
                            </CxButton>
                        </div>
                    );
                })}
                <CxButton variant="flat" color="primary" size="sm" onPress={add} className="self-start">
                    {t("multiPhoneAddBtn")}
                </CxButton>
            </div>
        </DemoWrapper>
    );
}
