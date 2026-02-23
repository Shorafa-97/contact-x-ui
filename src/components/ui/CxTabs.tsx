import React from "react";
import { Tabs } from "@heroui/react";
import type { TabsProps } from "@heroui/react";

export function CxTabs(props: TabsProps) {
    return <Tabs {...props} />;
}

// Tab is a collection node — must be a direct re-export (not a wrapper)
export { Tab as CxTab } from "@heroui/react";
