import React from "react";
import { CxProgress, CxChip, CxTabs, CxTab } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const CONTACT = {
    name: "Abdullah Afifi",
    type: "External",
    status: "active" as const,
    dob: "1990-03-15",
    nationality: "Egyptian",
    email: "abdoafifi@live.com",
    phone: "+20 132456789",
    address: "123 Nile St, Cairo, Egypt",
    org: "Ministry of Foreign",
    dept: "Public Relations",
    title: "Senior Advisor",
    completeness: 100,
};

function Field({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col sm:flex-row sm:gap-4">
            <span className="w-36 flex-shrink-0 text-xs text-default-400 font-medium uppercase tracking-wide pt-0.5">{label}</span>
            <span className="text-sm text-foreground">{value}</span>
        </div>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="space-y-3">
            <h3 className="text-xs font-semibold text-default-500 uppercase tracking-widest border-b border-default-200 pb-1">{title}</h3>
            <div className="space-y-2.5">{children}</div>
        </div>
    );
}

const code = `// Label-value detail grid
function Field({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-4">
      <span className="w-36 text-xs text-default-400 uppercase tracking-wide">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

<Section title="Personal Information">
  <Field label="Full Name"    value={contact.name} />
  <Field label="Contact Type" value={contact.type} />
  <Field label="Status"       value={contact.status} />
</Section>`;

export function DataGridDemo() {
    const { t } = useAppContext();

    return (
        <DemoWrapper title={t("dataGridTitle")} description={t("dataGridDesc")} code={code}>
            <div className="w-full max-w-lg space-y-6">
                {/* Profile header */}
                <div className="flex items-center gap-4 p-4 rounded-2xl border border-default-200 bg-content1">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg">
                        AA
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground">{CONTACT.name}</p>
                        <p className="text-xs text-default-400">{CONTACT.email}</p>
                    </div>
                    <CxChip color="success" size="sm" variant="flat" className="capitalize">{CONTACT.status}</CxChip>
                </div>

                {/* Profile completeness */}
                <CxProgress
                    label={t("dataGridCompleteness")}
                    value={CONTACT.completeness}
                    color="success"
                    showValueLabel
                />

                {/* Sections */}
                <Section title={t("dataGridSectionPersonal")}>
                    <Field label={t("dataGridLabelName")} value={CONTACT.name} />
                    <Field label={t("dataGridLabelType")} value={CONTACT.type} />
                    <Field label={t("dataGridLabelDob")} value={CONTACT.dob} />
                    <Field label={t("dataGridLabelNationality")} value={CONTACT.nationality} />
                </Section>

                <Section title={t("dataGridSectionContact")}>
                    <Field label={t("dataGridLabelEmail")} value={CONTACT.email} />
                    <Field label={t("dataGridLabelPhone")} value={CONTACT.phone} />
                    <Field label={t("dataGridLabelAddress")} value={CONTACT.address} />
                </Section>

                <Section title={t("dataGridSectionEmployment")}>
                    <Field label={t("dataGridLabelOrg")} value={CONTACT.org} />
                    <Field label={t("dataGridLabelDept")} value={CONTACT.dept} />
                    <Field label={t("dataGridLabelTitle")} value={CONTACT.title} />
                </Section>
            </div>
        </DemoWrapper>
    );
}
