import React from "react";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalProps,
    ModalContentProps,
    ModalHeaderProps,
    ModalBodyProps,
    ModalFooterProps,
    useDisclosure,
} from "@heroui/react";

export function CxModal(props: ModalProps) {
    return <Modal {...props} />;
}

export function CxModalContent(props: ModalContentProps) {
    return <ModalContent {...props} />;
}

export function CxModalHeader(props: ModalHeaderProps) {
    return <ModalHeader {...props} />;
}

export function CxModalBody(props: ModalBodyProps) {
    return <ModalBody {...props} />;
}

export function CxModalFooter(props: ModalFooterProps) {
    return <ModalFooter {...props} />;
}

// Re-export the hook so consumers import from the wrapper
export { useDisclosure as useCxDisclosure };
