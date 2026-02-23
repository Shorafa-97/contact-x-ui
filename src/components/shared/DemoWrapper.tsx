import React, { ReactNode } from "react";
import { CxCard, CxCardHeader, CxCardBody } from "../ui";
import { CodeSnippet } from "./CodeSnippet";
import { useAppContext } from "../../context/AppContext";

interface DemoWrapperProps {
    title: string;
    description: string;
    children: ReactNode;
    code: string;
    language?: string;
}

export function DemoWrapper({ title, description, children, code, language }: DemoWrapperProps) {
    const { t } = useAppContext();

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-foreground">{title}</h2>
                <p className="text-default-500 mt-1">{description}</p>
            </div>

            <CxCard className="w-full">
                <CxCardHeader className="pb-0">
                    <span className="text-sm font-semibold text-default-400 uppercase tracking-wider">{t("preview")}</span>
                </CxCardHeader>
                <CxCardBody className="pt-4">
                    <div className="flex flex-wrap gap-4 items-start">
                        {children}
                    </div>
                </CxCardBody>
            </CxCard>

            <div>
                <p className="text-sm font-semibold text-default-400 uppercase tracking-wider mb-3">{t("usage")}</p>
                <CodeSnippet code={code} language={language} />
            </div>
        </div>
    );
}
