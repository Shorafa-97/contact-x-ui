import React from "react";
import { Table } from "@heroui/react";
import type { TableProps } from "@heroui/react";

// Container — wrapping is safe (Table root is not a collection node)
export function CxTable(props: TableProps) {
    return <Table {...props} />;
}

// All table collection nodes MUST be direct re-exports.
// Wrapping them in a new function strips React Aria's internal
// getCollectionNode static method and causes a runtime crash.
export { TableHeader as CxTableHeader } from "@heroui/react";
export { TableColumn as CxTableColumn } from "@heroui/react";
export { TableBody as CxTableBody } from "@heroui/react";
export { TableRow as CxTableRow } from "@heroui/react";
export { TableCell as CxTableCell } from "@heroui/react";
