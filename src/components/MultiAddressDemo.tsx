import React, { useState } from "react";
import { CxInput, CxButton } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

interface AddressEntry {
    id: number;
    street: string;
    city: string;
    country: string;
    isPrimary: boolean;
}

let _aid = 2;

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

const code = `import { CxInput, CxButton } from "./ui";

export function MultiAddressInput() {
  const [addresses, setAddresses] = useState([
    { id: 1, street: "", city: "", country: "", isPrimary: true },
  ]);

  const add = () => setAddresses([...addresses, { id: Date.now(), street: "", city: "", country: "", isPrimary: false }]);
  const remove = (id: number) => {
    const rest = addresses.filter(a => a.id !== id);
    if (rest.length && !rest.some(a => a.isPrimary)) rest[0].isPrimary = true;
    setAddresses(rest);
  };
  const setPrimary = (id: number) => setAddresses(addresses.map(a => ({ ...a, isPrimary: a.id === id })));
  const update = (id: number, field: string, v: string) =>
    setAddresses(addresses.map(a => a.id === id ? { ...a, [field]: v } : a));

  // Renders per address: PrimaryRadio + card with street/city/country fields + delete button
}`;

export function MultiAddressDemo() {
    const { t } = useAppContext();
    const [addresses, setAddresses] = useState<AddressEntry[]>([
        { id: 1, street: "123 Main St", city: "Cairo", country: "Egypt", isPrimary: true },
        { id: 2, street: "", city: "", country: "", isPrimary: false },
    ]);

    const add = () => setAddresses([...addresses, { id: ++_aid, street: "", city: "", country: "", isPrimary: false }]);
    const remove = (id: number) => {
        const remaining = addresses.filter((a) => a.id !== id);
        if (remaining.length > 0 && !remaining.some((a) => a.isPrimary)) remaining[0].isPrimary = true;
        setAddresses(remaining);
    };
    const setPrimary = (id: number) => setAddresses(addresses.map((a) => ({ ...a, isPrimary: a.id === id })));
    const update = (id: number, field: keyof AddressEntry, value: string) =>
        setAddresses(addresses.map((a) => (a.id === id ? { ...a, [field]: value } : a)));

    return (
        <DemoWrapper title={t("multiAddressTitle")} description={t("multiAddressDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-md">
                {addresses.map((entry) => (
                    <div key={entry.id} className="flex items-center gap-3">
                        {/* Primary radio */}
                        <PrimaryRadio
                            active={entry.isPrimary}
                            onToggle={() => setPrimary(entry.id)}
                            label={t("multiPrimary")}
                        />

                        {/* Address card */}
                        <div
                            className={`
                flex-1 rounded-xl border p-3 space-y-2 transition-colors
                ${entry.isPrimary
                                    ? "border-primary/30 bg-primary-50/40 dark:bg-primary-900/10"
                                    : "border-default-200 bg-default-50"}
              `}
                        >
                            <CxInput
                                label={t("multiAddressStreet")}
                                placeholder={t("multiAddressStreetPh")}
                                value={entry.street}
                                onValueChange={(v) => update(entry.id, "street", v)}
                                size="sm"
                            />
                            <div className="flex gap-2">
                                <CxInput
                                    label={t("multiAddressCity")}
                                    placeholder={t("multiAddressCityPh")}
                                    value={entry.city}
                                    onValueChange={(v) => update(entry.id, "city", v)}
                                    size="sm"
                                    className="flex-1"
                                />
                                <CxInput
                                    label={t("multiAddressCountry")}
                                    placeholder={t("multiAddressCountryPh")}
                                    value={entry.country}
                                    onValueChange={(v) => update(entry.id, "country", v)}
                                    size="sm"
                                    className="flex-1"
                                />
                            </div>
                        </div>

                        {/* Delete */}
                        <CxButton
                            isIconOnly size="sm" variant="flat" color="default"
                            onPress={() => remove(entry.id)}
                            isDisabled={addresses.length === 1}
                            className="mt-1 flex-shrink-0"
                            aria-label={t("multiDelete")}
                        >
                            ✕
                        </CxButton>
                    </div>
                ))}

                <CxButton variant="flat" color="primary" size="sm" onPress={add} className="self-start">
                    {t("multiAddressAddBtn")}
                </CxButton>
            </div>
        </DemoWrapper>
    );
}
