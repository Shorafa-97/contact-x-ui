import React from "react";
import { Listbox } from "@heroui/react";
import type { ListboxProps } from "@heroui/react";

// Container — wrapping is safe
export function CxListbox(props: ListboxProps<any>) {
    return <Listbox {...props} />;
}

// Collection item — must be a direct re-export to preserve
// React Aria's internal getCollectionNode static method
export { ListboxItem as CxListboxItem } from "@heroui/react";
