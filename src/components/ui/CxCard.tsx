import React from "react";
import {
    Card,
    CardHeader,
    CardBody,
    CardProps,
    CardHeaderProps,
    CardBodyProps,
} from "@heroui/react";

export function CxCard(props: CardProps) {
    return <Card {...props} />;
}

export function CxCardHeader(props: CardHeaderProps) {
    return <CardHeader {...props} />;
}

export function CxCardBody(props: CardBodyProps) {
    return <CardBody {...props} />;
}
