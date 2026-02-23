import React, { useState } from "react";
import {
    CxButton, CxChip,
    CxDropdown, CxDropdownTrigger, CxDropdownMenu, CxDropdownItem,
    CxModal, CxModalContent, CxModalHeader, CxModalBody, CxModalFooter, useCxDisclosure,
} from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

interface Contact {
    id: number;
    name: string;
    email: string;
    role: string;
    status: "active" | "inactive" | "pending";
    avatar: string;
}

const INITIAL_CONTACTS: Contact[] = [
    { id: 1, name: "Ahmed Hassan", email: "ahmed@contact-x.dev", role: "Admin", status: "active", avatar: "AH" },
    { id: 2, name: "Sara Mohamed", email: "sara@contact-x.dev", role: "Editor", status: "active", avatar: "SM" },
    { id: 3, name: "John Smith", email: "john@contact-x.dev", role: "Viewer", status: "pending", avatar: "JS" },
    { id: 4, name: "Layla Al-Rashid", email: "layla@contact-x.dev", role: "Editor", status: "inactive", avatar: "LR" },
    { id: 5, name: "Marco Rossi", email: "marco@contact-x.dev", role: "Viewer", status: "active", avatar: "MR" },
];

const STATUS_COLOR = { active: "success", inactive: "danger", pending: "warning" } as const;
const AVATAR_COLORS = ["from-violet-500 to-indigo-500", "from-cyan-500 to-blue-500", "from-rose-500 to-pink-500", "from-emerald-500 to-teal-500", "from-amber-500 to-orange-500"];

const code = `// Each contact is a card — no table primitives needed
contacts.map(c => (
  <div key={c.id} className="flex items-center gap-4 p-4 rounded-2xl
       border border-default-200 bg-content1 hover:shadow-md transition-shadow">

    {/* Avatar */}
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary
                    flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
      {c.avatar}
    </div>

    {/* Info */}
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-foreground truncate">{c.name}</p>
      <p className="text-xs text-default-400 truncate">{c.email}</p>
    </div>

    <CxChip color={STATUS_COLOR[c.status]} size="sm" variant="flat">{c.status}</CxChip>

    {/* Actions */}
    <div className="flex gap-1.5">
      <CxButton size="sm" variant="flat" onPress={() => handleView(c)}>View</CxButton>
      <CxButton size="sm" variant="flat" onPress={() => handleUpdate(c)}>Update</CxButton>
      <CxButton size="sm" variant="flat" color="danger" onPress={() => handleDelete(c)}>Delete</CxButton>
    </div>
  </div>
))`;

export function TableDemo() {
    const { t } = useAppContext();
    const { isOpen, onOpen, onOpenChange } = useCxDisclosure();
    const [modalAction, setModalAction] = useState<{ type: string; contact: Contact | null }>({ type: "", contact: null });
    const [contacts, setContacts] = useState(INITIAL_CONTACTS);

    const handleView = (c: Contact) => { setModalAction({ type: "view", contact: c }); onOpen(); };
    const handleUpdate = (c: Contact) => { setModalAction({ type: "update", contact: c }); onOpen(); };
    const handleDelete = (c: Contact) => { setModalAction({ type: "delete", contact: c }); onOpen(); };
    const confirmDelete = () => {
        if (modalAction.contact) setContacts((prev) => prev.filter((c) => c.id !== modalAction.contact!.id));
    };

    return (
        <DemoWrapper title={t("tableTitle")} description={t("tableDesc")} code={code}>
            <div className="w-full flex flex-col gap-3">
                {contacts.length === 0 && (
                    <div className="py-16 flex flex-col items-center gap-2 text-default-400">
                        <span className="text-4xl">📭</span>
                        <p className="text-sm">No contacts remaining</p>
                    </div>
                )}

                {contacts.map((contact, i) => (
                    <div
                        key={contact.id}
                        className="flex items-center gap-4 px-4 py-3 rounded-2xl border border-default-200 bg-content1 hover:shadow-md hover:border-default-300 transition-all duration-150"
                    >
                        {/* Gradient avatar */}
                        <div
                            className={`
                w-10 h-10 rounded-full bg-gradient-to-br flex-shrink-0
                flex items-center justify-center text-white text-sm font-bold select-none
                ${AVATAR_COLORS[i % AVATAR_COLORS.length]}
              `}
                        >
                            {contact.avatar}
                        </div>

                        {/* Name + email */}
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate leading-tight">{contact.name}</p>
                            <p className="text-xs text-default-400 truncate leading-tight mt-0.5">{contact.email}</p>
                        </div>

                        {/* Role — hidden on small screens */}
                        <span className="hidden sm:block text-xs text-default-500 bg-default-100 px-2 py-1 rounded-full flex-shrink-0">
                            {contact.role}
                        </span>

                        {/* Status chip */}
                        <CxChip color={STATUS_COLOR[contact.status]} size="sm" variant="flat" className="flex-shrink-0 capitalize">
                            {contact.status}
                        </CxChip>

                        {/* Actions — 3 buttons on md+, dropdown on mobile */}
                        <div className="hidden md:flex items-center gap-1.5 flex-shrink-0">
                            <CxButton size="sm" variant="flat" color="default" onPress={() => handleView(contact)}>
                                👁 {t("tableBtnView")}
                            </CxButton>
                            <CxButton size="sm" variant="flat" color="default" onPress={() => handleUpdate(contact)}>
                                ✎ {t("tableBtnUpdate")}
                            </CxButton>
                            <CxButton size="sm" variant="flat" color="danger" onPress={() => handleDelete(contact)}>
                                ✕ {t("tableBtnDelete")}
                            </CxButton>
                        </div>

                        <div className="flex md:hidden flex-shrink-0">
                            <CxDropdown>
                                <CxDropdownTrigger>
                                    <CxButton isIconOnly variant="light" size="sm" aria-label="Actions">
                                        <span className="text-default-600 text-lg font-bold leading-none">⋮</span>
                                    </CxButton>
                                </CxDropdownTrigger>
                                <CxDropdownMenu aria-label="Contact actions">
                                    <CxDropdownItem key="view" onPress={() => handleView(contact)}>  {t("tableDropView")}</CxDropdownItem>
                                    <CxDropdownItem key="update" onPress={() => handleUpdate(contact)}>{t("tableDropUpdate")}</CxDropdownItem>
                                    <CxDropdownItem key="delete" color="danger" className="text-danger" onPress={() => handleDelete(contact)}>
                                        {t("tableDropDelete")}
                                    </CxDropdownItem>
                                </CxDropdownMenu>
                            </CxDropdown>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            <CxModal isOpen={isOpen} onOpenChange={onOpenChange}>
                <CxModalContent>
                    {(onClose) => (
                        <>
                            <CxModalHeader>
                                {modalAction.type === "view" && t("tableModalViewTitle")}
                                {modalAction.type === "update" && t("tableModalUpdateTitle")}
                                {modalAction.type === "delete" && t("tableModalDeleteTitle")}
                            </CxModalHeader>
                            <CxModalBody>
                                {modalAction.contact && (
                                    <div className="space-y-2">
                                        {modalAction.type === "delete" ? (
                                            <p className="text-default-600">
                                                {t("tableModalDeleteConfirm")}{" "}
                                                <span className="font-semibold text-danger">{modalAction.contact.name}</span>?{" "}
                                                {t("tableModalDeleteWarning")}
                                            </p>
                                        ) : (
                                            <>
                                                <p><span className="font-medium">{t("tableModalLabelName")}</span> {modalAction.contact.name}</p>
                                                <p><span className="font-medium">{t("tableModalLabelEmail")}</span> {modalAction.contact.email}</p>
                                                <p><span className="font-medium">{t("tableModalLabelRole")}</span> {modalAction.contact.role}</p>
                                                <p><span className="font-medium">{t("tableModalLabelStatus")}</span> {modalAction.contact.status}</p>
                                            </>
                                        )}
                                    </div>
                                )}
                            </CxModalBody>
                            <CxModalFooter>
                                <CxButton variant="light" onPress={onClose}>{t("tableModalBtnCancel")}</CxButton>
                                {modalAction.type === "delete" ? (
                                    <CxButton color="danger" onPress={() => { confirmDelete(); onClose(); }}>{t("tableBtnDelete")}</CxButton>
                                ) : (
                                    <CxButton color="primary" onPress={onClose}>
                                        {modalAction.type === "update" ? t("tableModalBtnSave") : t("tableModalBtnClose")}
                                    </CxButton>
                                )}
                            </CxModalFooter>
                        </>
                    )}
                </CxModalContent>
            </CxModal>
        </DemoWrapper>
    );
}
