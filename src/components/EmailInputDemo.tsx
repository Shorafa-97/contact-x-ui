import React, { useState } from "react";
import { CxInput } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

const code = `import { CxInput } from "./ui";
import { useState } from "react";

export function MyEmailInput() {
  const [email, setEmail] = useState("");
  const isInvalid = email.length > 0 &&
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);

  return (
    <CxInput
      type="email"
      label="Email Address"
      placeholder="you@example.com"
      isInvalid={isInvalid}
      errorMessage={isInvalid ? "Please enter a valid email address" : ""}
      color={isInvalid ? "danger" : "default"}
      value={email}
      onValueChange={setEmail}
      className="max-w-xs"
    />
  );
}`;

export function EmailInputDemo() {
    const { t } = useAppContext();
    const [email, setEmail] = useState("");
    const [touched, setTouched] = useState(false);

    const isInvalid = touched && email.length > 0 && !EMAIL_REGEX.test(email);
    const isValid = touched && email.length > 0 && EMAIL_REGEX.test(email);

    return (
        <DemoWrapper title={t("emailInputTitle")} description={t("emailInputDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <CxInput
                    type="email"
                    label={t("emailInputLabel")}
                    placeholder={t("emailInputPlaceholder")}
                    description={t("emailInputDescription")}
                    value={email}
                    onValueChange={(v) => { setEmail(v); setTouched(true); }}
                    isInvalid={isInvalid}
                    color={isValid ? "success" : isInvalid ? "danger" : "default"}
                    errorMessage={isInvalid ? t("emailInputError") : ""}
                    startContent={<span className="text-default-400 text-sm">✉</span>}
                    endContent={
                        isValid ? <span className="text-success text-sm">✓</span> :
                            isInvalid ? <span className="text-danger text-sm">✗</span> : null
                    }
                    isClearable
                    className="max-w-xs"
                />
                {isValid && <p className="text-sm text-success">{t("emailInputValid")}</p>}
                <CxInput
                    type="email"
                    label={t("emailInputLabelConfirmed")}
                    value="john.doe@contact-x.dev"
                    isReadOnly
                    variant="bordered"
                    color="success"
                    startContent={<span className="text-success text-sm">✉</span>}
                    className="max-w-xs"
                />
            </div>
        </DemoWrapper>
    );
}
