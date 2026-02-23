import React, { useState } from "react";
import {
    CxButton,
    CxModal, CxModalContent, CxModalHeader, CxModalBody, CxModalFooter,
    useCxDisclosure, CxInput,
} from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const code = `import {
  CxButton,
  CxModal, CxModalContent, CxModalHeader, CxModalBody, CxModalFooter,
  useCxDisclosure, CxInput,
} from "./ui";

// Info popup
function InfoPopup() {
  const { isOpen, onOpen, onOpenChange } = useCxDisclosure();
  return (
    <>
      <CxButton onPress={onOpen}>Open Info</CxButton>
      <CxModal isOpen={isOpen} onOpenChange={onOpenChange}>
        <CxModalContent>
          {onClose => (
            <>
              <CxModalHeader>Information</CxModalHeader>
              <CxModalBody><p>This is an info popup.</p></CxModalBody>
              <CxModalFooter>
                <CxButton color="primary" onPress={onClose}>OK</CxButton>
              </CxModalFooter>
            </>
          )}
        </CxModalContent>
      </CxModal>
    </>
  );
}`;

export function PopupCardDemo() {
    const { t } = useAppContext();

    const info = useCxDisclosure();
    const confirm = useCxDisclosure();
    const form = useCxDisclosure();

    const [deleted, setDeleted] = useState(false);
    const [formName, setFormName] = useState("Ahmed Hassan");
    const [formEmail, setFormEmail] = useState("ahmed@contact-x.dev");
    const [saved, setSaved] = useState(false);

    return (
        <DemoWrapper title={t("popupCardTitle")} description={t("popupCardDesc")} code={code}>
            <div className="flex flex-wrap gap-3 w-full">

                {/* Info popup trigger */}
                <CxButton color="default" variant="flat" onPress={info.onOpen} startContent={<span>ℹ</span>}>
                    {t("popupCardOpenInfo")}
                </CxButton>

                {/* Confirm popup trigger */}
                <CxButton color="danger" variant="flat" onPress={() => { setDeleted(false); confirm.onOpen(); }} startContent={<span>⚠</span>}>
                    {t("popupCardOpenConfirm")}
                </CxButton>

                {/* Form popup trigger */}
                <CxButton color="primary" variant="flat" onPress={() => { setSaved(false); form.onOpen(); }} startContent={<span>✎</span>}>
                    {t("popupCardOpenForm")}
                </CxButton>

                {/* Feedback banners */}
                {deleted && (
                    <div className="w-full flex items-center gap-2 px-4 py-2 rounded-xl bg-danger-50 dark:bg-danger-900/20 border border-danger-200 text-sm text-danger">
                        <span>🗑</span> Record deleted successfully.
                    </div>
                )}
                {saved && (
                    <div className="w-full flex items-center gap-2 px-4 py-2 rounded-xl bg-success-50 dark:bg-success-900/20 border border-success-200 text-sm text-success-700 dark:text-success-400">
                        <span>✓</span> Contact saved: {formName} — {formEmail}
                    </div>
                )}
            </div>

            {/* ── INFO MODAL ── */}
            <CxModal isOpen={info.isOpen} onOpenChange={info.onOpenChange} size="sm">
                <CxModalContent>
                    {(onClose) => (
                        <>
                            <CxModalHeader className="flex items-center gap-2">
                                <span className="text-primary">ℹ</span> {t("popupCardInfoTitle")}
                            </CxModalHeader>
                            <CxModalBody>
                                <p className="text-default-600 text-sm">{t("popupCardInfoBody")}</p>
                            </CxModalBody>
                            <CxModalFooter>
                                <CxButton color="primary" onPress={onClose}>{t("popupCardOk")}</CxButton>
                            </CxModalFooter>
                        </>
                    )}
                </CxModalContent>
            </CxModal>

            {/* ── CONFIRM MODAL ── */}
            <CxModal isOpen={confirm.isOpen} onOpenChange={confirm.onOpenChange} size="sm">
                <CxModalContent>
                    {(onClose) => (
                        <>
                            <CxModalHeader className="flex items-center gap-2">
                                <span className="text-danger">⚠</span> {t("popupCardConfirmTitle")}
                            </CxModalHeader>
                            <CxModalBody>
                                <p className="text-default-600 text-sm">{t("popupCardConfirmBody")}</p>
                            </CxModalBody>
                            <CxModalFooter>
                                <CxButton variant="light" onPress={onClose}>{t("popupCardConfirmNo")}</CxButton>
                                <CxButton color="danger" onPress={() => { setDeleted(true); onClose(); }}>
                                    {t("popupCardConfirmYes")}
                                </CxButton>
                            </CxModalFooter>
                        </>
                    )}
                </CxModalContent>
            </CxModal>

            {/* ── FORM MODAL ── */}
            <CxModal isOpen={form.isOpen} onOpenChange={form.onOpenChange} size="md">
                <CxModalContent>
                    {(onClose) => (
                        <>
                            <CxModalHeader className="flex items-center gap-2">
                                <span>✎</span> {t("popupCardFormTitle")}
                            </CxModalHeader>
                            <CxModalBody className="space-y-4 pb-4">
                                <CxInput
                                    label={t("popupCardNameLabel")}
                                    value={formName}
                                    onValueChange={setFormName}
                                    startContent={<span className="text-default-400 text-sm">👤</span>}
                                />
                                <CxInput
                                    type="email"
                                    label={t("popupCardEmailLabel")}
                                    value={formEmail}
                                    onValueChange={setFormEmail}
                                    startContent={<span className="text-default-400 text-sm">✉</span>}
                                />
                            </CxModalBody>
                            <CxModalFooter>
                                <CxButton variant="light" onPress={onClose}>{t("popupCardConfirmNo")}</CxButton>
                                <CxButton color="primary" onPress={() => { setSaved(true); onClose(); }}>
                                    {t("popupCardSave")}
                                </CxButton>
                            </CxModalFooter>
                        </>
                    )}
                </CxModalContent>
            </CxModal>
        </DemoWrapper>
    );
}
