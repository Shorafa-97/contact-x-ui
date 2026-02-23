import React, { useState } from "react";
import { CxInput, CxSelect, CxSelectItem } from "./ui";
import { parsePhoneNumberFromString, CountryCode } from "libphonenumber-js";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

interface Country {
    code: CountryCode;
    flag: string;
    name: string;
    dialCode: string;
}

const COUNTRIES: Country[] = [
    { code: "EG", flag: "🇪🇬", name: "Egypt", dialCode: "+20" },
    { code: "US", flag: "🇺🇸", name: "United States", dialCode: "+1" },
    { code: "GB", flag: "🇬🇧", name: "United Kingdom", dialCode: "+44" },
    { code: "SA", flag: "🇸🇦", name: "Saudi Arabia", dialCode: "+966" },
    { code: "AE", flag: "🇦🇪", name: "UAE", dialCode: "+971" },
    { code: "DE", flag: "🇩🇪", name: "Germany", dialCode: "+49" },
    { code: "FR", flag: "🇫🇷", name: "France", dialCode: "+33" },
    { code: "IN", flag: "🇮🇳", name: "India", dialCode: "+91" },
    { code: "TR", flag: "🇹🇷", name: "Turkey", dialCode: "+90" },
    { code: "JO", flag: "🇯🇴", name: "Jordan", dialCode: "+962" },
];

const code = `import { CxInput, CxSelect, CxSelectItem } from "./ui";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { useState } from "react";

export function PhoneInput() {
  const [country, setCountry] = useState("EG");
  const [number, setNumber] = useState("");

  const parsed = parsePhoneNumberFromString(dialCode + number, country);
  const isValid = parsed?.isValid() ?? false;

  return (
    <div className="flex gap-2">
      <CxSelect className="w-36" label="Code" selectedKeys={[country]}>
        {COUNTRIES.map(c => (
          <CxSelectItem key={c.code}>{c.flag} {c.dialCode}</CxSelectItem>
        ))}
      </CxSelect>
      <CxInput type="tel" label="Mobile Number" isInvalid={!isValid} value={number} onValueChange={setNumber} />
    </div>
  );
}`;

export function PhoneInputDemo() {
    const { t } = useAppContext();
    const [countryCode, setCountryCode] = useState<CountryCode>("EG");
    const [number, setNumber] = useState("");
    const [touched, setTouched] = useState(false);

    const selectedCountry = COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0];
    const fullNumber = selectedCountry.dialCode + number;

    let isValid = false;
    try {
        const parsed = parsePhoneNumberFromString(fullNumber, countryCode);
        isValid = parsed?.isValid() ?? false;
    } catch { }

    const isInvalid = touched && number.length > 3 && !isValid;
    const isSuccess = touched && number.length > 3 && isValid;

    return (
        <DemoWrapper title={t("phoneInputTitle")} description={t("phoneInputDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <div className="flex gap-2 items-start">
                    <CxSelect
                        label={t("phoneInputLabelCode")}
                        className="w-36 flex-shrink-0"
                        selectedKeys={[countryCode]}
                        onSelectionChange={(keys) => {
                            setCountryCode([...keys][0] as CountryCode);
                            setTouched(false);
                            setNumber("");
                        }}
                    >
                        {COUNTRIES.map((c) => (
                            <CxSelectItem key={c.code} textValue={`${c.flag} ${c.dialCode}`}>
                                {c.flag} {c.name} ({c.dialCode})
                            </CxSelectItem>
                        ))}
                    </CxSelect>
                    <CxInput
                        type="tel"
                        label={t("phoneInputLabelNumber")}
                        placeholder={t("phoneInputPlaceholder")}
                        value={number}
                        onValueChange={(v) => { setNumber(v); setTouched(true); }}
                        isInvalid={isInvalid}
                        color={isSuccess ? "success" : isInvalid ? "danger" : "default"}
                        errorMessage={isInvalid ? `${t("phoneInputErrorPrefix")} ${selectedCountry.name} ${t("phoneInputErrorSuffix")}` : ""}
                        endContent={
                            isSuccess ? <span className="text-success text-sm">✓</span> :
                                isInvalid ? <span className="text-danger text-sm">✗</span> : null
                        }
                        className="flex-1"
                    />
                </div>
                {isSuccess && (
                    <p className="text-sm text-success">
                        {t("phoneInputValid")} {selectedCountry.name} {t("phoneInputNumber")} {selectedCountry.dialCode} {number}
                    </p>
                )}
                <p className="text-xs text-default-400">
                    {t("phoneInputSelected")} {selectedCountry.flag} {selectedCountry.name} ({selectedCountry.dialCode})
                </p>
            </div>
        </DemoWrapper>
    );
}
