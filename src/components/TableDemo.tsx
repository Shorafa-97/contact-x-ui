import React, { useState } from "react";
import {
    CxButton, CxChip, CxProgress,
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
    completeness: number;
}

const INITIAL_CONTACTS: Contact[] = [
    { id: 1, name: "Ahmed Hassan", email: "ahmed@contact-x.dev", role: "Admin", status: "active", avatar: "AH", completeness: 100 },
    { id: 2, name: "Sara Mohamed", email: "sara@contact-x.dev", role: "Editor", status: "active", avatar: "SM", completeness: 91 },
    { id: 3, name: "John Smith", email: "john@contact-x.dev", role: "Viewer", status: "pending", avatar: "JS", completeness: 36 },
    { id: 4, name: "Layla Al-Rashid", email: "layla@contact-x.dev", role: "Editor", status: "inactive", avatar: "LR", completeness: 55 },
    { id: 5, name: "Marco Rossi", email: "marco@contact-x.dev", role: "Viewer", status: "active", avatar: "MR", completeness: 72 },
];

const STATUS_COLOR = { active: "success", inactive: "danger", pending: "warning" } as const;
const AVATAR_COLORS = [
    "from-violet-500 to-indigo-500",
    "from-cyan-500 to-blue-500",
    "from-rose-500 to-pink-500",
    "from-emerald-500 to-teal-500",
    "from-amber-500 to-orange-500",
];

const code = `// Desktop: columnar table  |  Mobile: card list
// No HeroUI table primitives — div-based to avoid getCollectionNode issues

// Table row (md+)
<div className="grid grid-cols-[auto_1fr_160px_80px_120px_100px] items-center px-4 py-3">
  <Avatar />
  <NameEmail />
  <Role />
  <StatusChip />
  <Progress />
  <Actions />
</div>

// Card (< md)
<div className="flex flex-col gap-2 p-4 rounded-2xl border">
  <div className="flex items-center gap-3"> <Avatar /> <NameEmail /> <StatusChip /> </div>
  <Progress />
  <div className="flex gap-1.5"> <Actions /> </div>
</div>`;

export function TableDemo() {
    const { t } = useAppContext();
    const { isOpen, onOpen, onOpenChange } = useCxDisclosure();
    const [modalAction, setModalAction] = useState<{ type: string; contact: Contact | null }>({ type: "", contact: null });
    const [contacts, setContacts] = useState(INITIAL_CONTACTS);

    const handleView = (c: Contact) => { setModalAction({ type: "view", contact: c }); onOpen(); };
    const handleUpdate = (c: Contact) => { setModalAction({ type: "update", contact: c }); onOpen(); };
    const handleDelete = (c: Contact) => { setModalAction({ type: "delete", contact: c }); onOpen(); };
    const confirmDelete = () => {
        if (modalAction.contact) setContacts((p) => p.filter((c) => c.id !== modalAction.contact!.id));
    };

    const ActionDropdown = ({ contact }: { contact: Contact }) => (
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
    );

    const Avatar = ({ contact, i }: { contact: Contact; i: number }) => (
        <div className={`w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold flex-shrink-0 select-none ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>
            {contact.avatar}
        </div>
    );

    const completenessColor = (v: number) =>
        v === 100 ? "success" : v >= 60 ? "primary" : "warning";

    return (
        <DemoWrapper title={t("tableTitle")} description={t("tableDesc")} code={code}>

            {/* ─── DESKTOP TABLE (md+) ──────────────────────────────────────────── */}
            <div className="hidden md:block w-full rounded-xl border border-default-200 overflow-hidden">
                {/* Header */}
                <div className="grid grid-cols-[40px_1fr_120px_90px_160px_130px] items-center gap-3 px-4 py-2.5 bg-default-50 border-b border-default-200">
                    <div /> {/* avatar placeholder */}
                    <span className="text-xs font-semibold text-default-500 uppercase tracking-wide">{t("tableColName")}</span>
                    <span className="text-xs font-semibold text-default-500 uppercase tracking-wide">{t("tableColRole")}</span>
                    <span className="text-xs font-semibold text-default-500 uppercase tracking-wide">{t("tableColStatus")}</span>
                    <span className="text-xs font-semibold text-default-500 uppercase tracking-wide">{t("sortableTableColCompleteness")}</span>
                    <span className="text-xs font-semibold text-default-500 uppercase tracking-wide">{t("sortableTableColActions")}</span>
                </div>

                {/* Rows */}
                {contacts.length === 0 ? (
                    <div className="py-14 flex flex-col items-center gap-2 text-default-400">
                        <span className="text-4xl">📭</span>
                        <p className="text-sm">No contacts remaining</p>
                    </div>
                ) : (
                    contacts.map((contact, i) => (
                        <div
                            key={contact.id}
                            className={`grid grid-cols-[40px_1fr_120px_90px_160px_130px] items-center gap-3 px-4 py-3 border-b border-default-100 last:border-0 hover:bg-default-50 transition-colors ${i % 2 === 1 ? "bg-default-50/40" : ""}`}
                        >
                            <Avatar contact={contact} i={i} />

                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-foreground truncate leading-tight">{contact.name}</p>
                                <p className="text-xs text-default-400 truncate leading-tight mt-0.5">{contact.email}</p>
                            </div>

                            <span className="text-xs text-default-500 bg-default-100 px-2 py-1 rounded-full text-center truncate">{contact.role}</span>

                            <CxChip color={STATUS_COLOR[contact.status]} size="sm" variant="flat" className="capitalize">{contact.status}</CxChip>

                            <CxProgress
                                value={contact.completeness}
                                size="sm"
                                color={completenessColor(contact.completeness)}
                                showValueLabel
                            />

                            <div className="flex items-center gap-1">
                                <CxButton isIconOnly size="sm" variant="light" aria-label="view" onPress={() => handleView(contact)}>👁</CxButton>
                                <CxButton isIconOnly size="sm" variant="light" aria-label="edit" onPress={() => handleUpdate(contact)}>✎</CxButton>
                                <CxButton isIconOnly size="sm" variant="light" color="danger" aria-label="delete" onPress={() => handleDelete(contact)}>✕</CxButton>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* ─── MOBILE CARDS (< md) ──────────────────────────────────────────── */}
            <div className="md:hidden w-full flex flex-col gap-3">
                {contacts.length === 0 && (
                    <div className="py-16 flex flex-col items-center gap-2 text-default-400">
                        <span className="text-4xl">📭</span>
                        <p className="text-sm">No contacts remaining</p>
                    </div>
                )}

                {contacts.map((contact, i) => (
                    <div
                        key={contact.id}
                        className="flex flex-col gap-3 px-4 py-3 rounded-2xl border border-default-200 bg-content1 hover:shadow-md hover:border-default-300 transition-all duration-150"
                    >
                        {/* Top row: avatar + name/email + status */}
                        <div className="flex items-center gap-3">
                            <Avatar contact={contact} i={i} />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-foreground truncate leading-tight">{contact.name}</p>
                                <p className="text-xs text-default-400 truncate leading-tight mt-0.5">{contact.email}</p>
                            </div>
                            <CxChip color={STATUS_COLOR[contact.status]} size="sm" variant="flat" className="flex-shrink-0 capitalize">{contact.status}</CxChip>
                        </div>

                        {/* Completeness */}
                        <CxProgress
                            value={contact.completeness}
                            size="sm"
                            color={completenessColor(contact.completeness)}
                            showValueLabel
                        />

                        {/* Actions */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs text-default-400 bg-default-100 px-2 py-0.5 rounded-full">{contact.role}</span>
                            <div className="flex gap-1.5 ml-auto">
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
                        </div>
                    </div>
                ))}
            </div>

            {/* ─── MODAL ────────────────────────────────────────────────────────── */}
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
                                                <CxProgress
                                                    label="Profile Completeness"
                                                    value={modalAction.contact.completeness}
                                                    color={completenessColor(modalAction.contact.completeness)}
                                                    showValueLabel
                                                    size="sm"
                                                    className="mt-2"
                                                />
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
