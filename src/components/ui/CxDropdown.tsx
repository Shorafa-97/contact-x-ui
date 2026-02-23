import React from "react";
import {
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
} from "@heroui/react";
import type {
    DropdownProps,
    DropdownMenuProps,
} from "@heroui/react";
import type { ReactNode } from "react";

// Containers — wrapping is safe
export function CxDropdown(props: DropdownProps) {
    return <Dropdown {...props} />;
}

export function CxDropdownTrigger({ children }: { children: ReactNode }) {
    return <DropdownTrigger>{children}</DropdownTrigger>;
}

export function CxDropdownMenu(props: DropdownMenuProps<any>) {
    return <DropdownMenu {...props} />;
}

// Collection item — must be a direct re-export to preserve
// React Aria's internal getCollectionNode static method
export { DropdownItem as CxDropdownItem } from "@heroui/react";
