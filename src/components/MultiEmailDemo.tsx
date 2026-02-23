import React, { useState } from "react";
import { CxInput, CxButton } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

interface EmailEntry {
    id: number;
    value: string;
    isPrimary: boolean;
}

let _id = 3;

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
import { useState } from "react";

export function MultiEmailInput() {
  const [emails, setEmails] = useState([{ id: 1, value: "", isPrimary: true }]);

  const add = () => setEmails([...emails, { id: Date.now(), value: "", isPrimary: false }]);
  const remove = (id: number) => {
    const rest = emails.filter(e => e.id !== id);
    if (rest.length && !rest.some(e => e.isPrimary)) rest[0].isPrimary = true;
    setEmails(rest);
  };
  const setPrimary = (id: number) => setEmails(emails.map(e => ({ ...e, isPrimary: e.id === id })));
  const update = (id: number, v: string) => setEmails(emails.map(e => e.id === id ? { ...e, value: v } : e));

  return (
    <div className="space-y-2">
      {emails.map(e => (
        <div key={e.id} className="flex gap-3 items-start">
          <PrimaryRadio active={e.isPrimary} onToggle={() => setPrimary(e.id)} label="Primary" />
          <CxInput type="email" value={e.value} onValueChange={v => update(e.id, v)} className="flex-1" />
          <CxButton isIconOnly size="sm" variant="flat" onPress={() => remove(e.id)} isDisabled={emails.length === 1}>✕</CxButton>
        </div>
      ))}
      <CxButton onPress={add} variant="flat" color="primary" size="sm">+ Add Email</CxButton>
    </div>
  );
}`;

export function MultiEmailDemo() {
    const { t } = useAppContext();
    const [emails, setEmails] = useState<EmailEntry[]>([
        { id: 1, value: "ahmed@contact-x.dev", isPrimary: true },
        { id: 2, value: "", isPrimary: false },
    ]);

    const add = () => setEmails([...emails, { id: ++_id, value: "", isPrimary: false }]);
    const remove = (id: number) => {
        const remaining = emails.filter((e) => e.id !== id);
        if (remaining.length > 0 && !remaining.some((e) => e.isPrimary)) remaining[0].isPrimary = true;
        setEmails(remaining);
    };
    const setPrimary = (id: number) => setEmails(emails.map((e) => ({ ...e, isPrimary: e.id === id })));
    const update = (id: number, value: string) => setEmails(emails.map((e) => (e.id === id ? { ...e, value } : e)));

    return (
        <DemoWrapper title={t("multiEmailTitle")} description={t("multiEmailDesc")} code={code}>
            <div className="flex flex-col gap-3 w-full max-w-md">
                {emails.map((entry) => {
                    const isValid = EMAIL_REGEX.test(entry.value);
                    const isInvalid = entry.value.length > 3 && !isValid;
                    return (
                        <div key={entry.id} className="flex items-center gap-3">
                            <PrimaryRadio
                                active={entry.isPrimary}
                                onToggle={() => setPrimary(entry.id)}
                                label={t("multiPrimary")}
                            />
                            <CxInput
                                type="email"
                                label={t("multiEmailLabel")}
                                placeholder={t("multiEmailPlaceholder")}
                                value={entry.value}
                                onValueChange={(v) => update(entry.id, v)}
                                isInvalid={isInvalid}
                                color={isValid && entry.value ? "success" : isInvalid ? "danger" : "default"}
                                errorMessage={isInvalid ? t("emailInputError") : ""}
                                endContent={
                                    isValid && entry.value ? <span className="text-success text-sm">✓</span> :
                                        isInvalid ? <span className="text-danger text-sm">✗</span> : null
                                }
                                isClearable
                                className="flex-1"
                            />
                            <CxButton
                                isIconOnly size="sm" variant="flat" color="default"
                                onPress={() => remove(entry.id)}
                                isDisabled={emails.length === 1}
                                className="flex-shrink-0"
                                aria-label={t("multiDelete")}
                            >
                                ✕
                            </CxButton>
                        </div>
                    );
                })}
                <CxButton variant="flat" color="primary" size="sm" onPress={add} className="self-start">
                    {t("multiEmailAddBtn")}
                </CxButton>
            </div>
        </DemoWrapper>
    );
}
