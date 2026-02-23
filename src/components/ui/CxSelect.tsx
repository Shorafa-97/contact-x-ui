import React from "react";
import { Select } from "@heroui/react";
import type { SelectProps } from "@heroui/react";

// Container — wrapping is safe
export function CxSelect(props: SelectProps) {
    return <Select {...props} />;
}

// Collection item — must be a direct re-export to preserve
// React Aria's internal getCollectionNode static method
export { SelectItem as CxSelectItem } from "@heroui/react";
