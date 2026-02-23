import React, { useState } from "react";
import {
    CxListbox, CxListboxItem,
    CxChip,
    CxCard, CxCardHeader, CxCardBody,
    CxDivider,
} from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const code = `import { CxListbox, CxListboxItem, CxChip } from "./ui";
import { useState } from "react";

export function SideMenu() {
  const [active, setActive] = useState(new Set(["dashboard"]));

  return (
    <div className="w-56 bg-content1 rounded-xl border border-default-200 p-2">
      <CxListbox
        selectedKeys={active}
        onSelectionChange={setActive}
        selectionMode="single"
        aria-label="Navigation"
      >
        {MENU_ITEMS.map((item) => (
          <CxListboxItem
            key={item.key}
            startContent={<span>{item.icon}</span>}
            endContent={
              item.badge
                ? <CxChip size="sm" color="primary">{item.badge}</CxChip>
                : null
            }
          >
            {item.label}
          </CxListboxItem>
        ))}
      </CxListbox>
    </div>
  );
}`;

export function SideMenuDemo() {
    const { t } = useAppContext();
    const [selected, setSelected] = useState<string>("dashboard");

    const MENU_ITEMS = [
        { key: "dashboard", label: t("sideMenuDashboard"), icon: "⊞", section: t("sideMenuMain"), description: t("sideMenuDashboardDesc") },
        { key: "contacts", label: t("sideMenuContacts"), icon: "👥", badge: "128", badgeColor: "primary" as const, section: t("sideMenuMain"), description: t("sideMenuContactsDesc") },
        { key: "messages", label: t("sideMenuMessages"), icon: "✉", badge: "5", badgeColor: "danger" as const, section: t("sideMenuMain"), description: t("sideMenuMessagesDesc") },
        { key: "calendar", label: t("sideMenuCalendar"), icon: "📅", section: t("sideMenuMain"), description: t("sideMenuCalendarDesc") },
        { key: "reports", label: t("sideMenuReports"), icon: "📊", badge: "New", badgeColor: "success" as const, section: t("sideMenuAnalytics") },
        { key: "export", label: t("sideMenuExport"), icon: "⬇", section: t("sideMenuAnalytics") },
        { key: "settings", label: t("sideMenuSettings"), icon: "⚙", section: t("sideMenuSystem") },
        { key: "help", label: t("sideMenuHelp"), icon: "❓", section: t("sideMenuSystem") },
    ];

    const sections = [...new Set(MENU_ITEMS.map((i) => i.section))];
    const activeItem = MENU_ITEMS.find((m) => m.key === selected);

    return (
        <DemoWrapper title={t("sideMenuTitle")} description={t("sideMenuDesc")} code={code}>
            <div className="flex gap-4 w-full flex-col sm:flex-row items-start">
                {/* Sidebar */}
                <div className="w-full sm:w-56 flex-shrink-0 bg-content1 rounded-xl border border-default-200 overflow-hidden">
                    <div className="px-4 py-3 border-b border-default-200">
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                                <span className="text-white text-xs font-bold">CX</span>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-foreground">{t("appName")}</p>
                                <p className="text-[10px] text-default-400">{t("sideMenuWorkspace")}</p>
                            </div>
                        </div>
                    </div>

                    <div className="py-2">
                        {sections.map((section, sIdx) => (
                            <div key={section}>
                                {sIdx > 0 && <CxDivider className="my-1 mx-3 w-auto" />}
                                <p className="text-[10px] font-semibold uppercase tracking-widest text-default-400 px-4 pt-2 pb-1">{section}</p>
                                <CxListbox
                                    aria-label={section}
                                    selectionMode="single"
                                    selectedKeys={[selected]}
                                    onSelectionChange={(keys) => setSelected([...keys][0] as string)}
                                    classNames={{ base: "px-2", list: "gap-0.5" }}
                                >
                                    {MENU_ITEMS.filter((i) => i.section === section).map((item) => (
                                        <CxListboxItem
                                            key={item.key}
                                            startContent={<span className="w-5 text-center text-base leading-none flex-shrink-0">{item.icon}</span>}
                                            endContent={
                                                item.badge ? (
                                                    <CxChip size="sm" color={item.badgeColor ?? "primary"} variant="flat" className="h-5 min-w-0 px-1.5 text-[10px]">
                                                        {item.badge}
                                                    </CxChip>
                                                ) : null
                                            }
                                            className={`rounded-lg text-sm ${selected === item.key ? "bg-primary/10 text-primary font-medium" : "text-default-600"}`}
                                        >
                                            {item.label}
                                        </CxListboxItem>
                                    ))}
                                </CxListbox>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Content preview */}
                <CxCard className="flex-1 min-h-40">
                    <CxCardHeader>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">{activeItem?.icon}</span>
                            <div>
                                <p className="font-semibold text-foreground">{activeItem?.label}</p>
                                {activeItem?.description && <p className="text-xs text-default-400">{activeItem.description}</p>}
                            </div>
                        </div>
                    </CxCardHeader>
                    <CxDivider />
                    <CxCardBody>
                        <p className="text-default-400 text-sm">
                            {t("sideMenuContentPlaceholder")} <span className="font-medium text-foreground">{activeItem?.label}</span> {t("sideMenuContentSuffix")}
                        </p>
                    </CxCardBody>
                </CxCard>
            </div>
        </DemoWrapper>
    );
}
