import React, { useState } from "react";
import { CxButton, CxTooltip } from "../ui";
import { useAppContext } from "../../context/AppContext";

interface CodeSnippetProps {
    code: string;
    language?: string;
}

export function CodeSnippet({ code, language = "tsx" }: CodeSnippetProps) {
    const [copied, setCopied] = useState(false);
    const { t } = useAppContext();

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative rounded-xl overflow-hidden border border-default-200 dark:border-default-700">
            <div className="flex items-center justify-between px-4 py-2 bg-default-100 dark:bg-default-800 border-b border-default-200 dark:border-default-700">
                <span className="text-xs font-medium text-default-500 uppercase tracking-wider">{language}</span>
                <CxTooltip content={copied ? t("copied") : t("copy")} placement="left">
                    <CxButton size="sm" variant="flat" className="min-w-0 h-7 px-2 text-xs" onPress={handleCopy}>
                        {copied ? <span className="text-success">✓ {t("copied")}</span> : <span>{t("copy")}</span>}
                    </CxButton>
                </CxTooltip>
            </div>
            <pre dir="ltr" className="code-block p-4 bg-default-50 dark:bg-default-900 text-default-800 dark:text-default-200 overflow-x-auto m-0 text-start">
                <code>{code}</code>
            </pre>
        </div>
    );
}
