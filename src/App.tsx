import React, { useState } from "react";
import { useAppContext } from "./context/AppContext";
import { CxSwitch, CxTooltip, CxDivider } from "./components/ui";

// Existing demos
import { SelectDemo } from "./components/SelectDemo";
import { TextInputDemo } from "./components/TextInputDemo";
import { NumberInputDemo } from "./components/NumberInputDemo";
import { EmailInputDemo } from "./components/EmailInputDemo";
import { PhoneInputDemo } from "./components/PhoneInputDemo";
import { TextAreaDemo } from "./components/TextAreaDemo";
import { TableDemo } from "./components/TableDemo";
import { SideMenuDemo } from "./components/SideMenuDemo";

// Batch 1 demos
import { SliderDemo } from "./components/SliderDemo";
import { TagsDemo } from "./components/TagsDemo";
import { AsyncInputDemo } from "./components/AsyncInputDemo";
import { PieChartDemo } from "./components/PieChartDemo";
import { LineChartDemo } from "./components/LineChartDemo";
import { MultiEmailDemo } from "./components/MultiEmailDemo";
import { MultiPhoneDemo } from "./components/MultiPhoneDemo";
import { MultiAddressDemo } from "./components/MultiAddressDemo";
import { ImportCardDemo } from "./components/ImportCardDemo";
import { PopupCardDemo } from "./components/PopupCardDemo";

// Batch 2 demos (new)
import { ProgressBarDemo } from "./components/ProgressBarDemo";
import { StatCardDemo } from "./components/StatCardDemo";
import { BarChartDemo } from "./components/BarChartDemo";
import { DataGridDemo } from "./components/DataGridDemo";
import { TabsDemo } from "./components/TabsDemo";
import { DuplicateCardDemo } from "./components/DuplicateCardDemo";
import { SortableTableDemo } from "./components/SortableTableDemo";
import { DatePickerDemo } from "./components/DatePickerDemo";
import { SearchBarDemo } from "./components/SearchBarDemo";

type Page =
  | "select" | "text-input" | "number-input" | "email-input"
  | "phone-input" | "textarea" | "table" | "side-menu"
  | "slider" | "tags" | "async-input" | "date-picker" | "search-bar"
  | "pie-chart" | "line-chart" | "bar-chart"
  | "multi-email" | "multi-phone" | "multi-address"
  | "import-card" | "popup-card" | "stat-card" | "duplicate-card"
  | "progress-bar" | "data-grid" | "sortable-table" | "tabs";

export function App() {
  const { theme, language, direction, t, toggleTheme, toggleLanguage } = useAppContext();
  const [activePage, setActivePage] = useState<Page>("select");
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isRtl = direction === "rtl";

  const navItems = [
    // Inputs
    { key: "select" as Page, label: t("navSelect"), icon: "⌄", group: t("groupInputs") },
    { key: "text-input" as Page, label: t("navTextInput"), icon: "T", group: t("groupInputs") },
    { key: "number-input" as Page, label: t("navNumberInput"), icon: "#", group: t("groupInputs") },
    { key: "email-input" as Page, label: t("navEmailInput"), icon: "@", group: t("groupInputs") },
    { key: "phone-input" as Page, label: t("navPhoneInput"), icon: "☎", group: t("groupInputs") },
    { key: "textarea" as Page, label: t("navTextArea"), icon: "≡", group: t("groupInputs") },
    { key: "slider" as Page, label: t("navSlider"), icon: "⇔", group: t("groupInputs") },
    { key: "tags" as Page, label: t("navTags"), icon: "⊛", group: t("groupInputs") },
    { key: "async-input" as Page, label: t("navAsyncInput"), icon: "⟳", group: t("groupInputs") },
    { key: "date-picker" as Page, label: t("navDatePicker"), icon: "📅", group: t("groupInputs") },
    { key: "search-bar" as Page, label: t("navSearchBar"), icon: "🔍", group: t("groupInputs") },
    // Data Display
    { key: "table" as Page, label: t("navTable"), icon: "⊞", group: t("groupDataDisplay") },
    { key: "progress-bar" as Page, label: t("navProgressBar"), icon: "▬", group: t("groupDataDisplay") },
    { key: "data-grid" as Page, label: t("navDataGrid"), icon: "⊟", group: t("groupDataDisplay") },
    { key: "sortable-table" as Page, label: t("navSortableTable"), icon: "⇅", group: t("groupDataDisplay") },
    // Charts
    { key: "pie-chart" as Page, label: t("navPieChart"), icon: "◔", group: t("groupCharts") },
    { key: "line-chart" as Page, label: t("navLineChart"), icon: "∿", group: t("groupCharts") },
    { key: "bar-chart" as Page, label: t("navBarChart"), icon: "▦", group: t("groupCharts") },
    // Multi Inputs
    { key: "multi-email" as Page, label: t("navMultiEmail"), icon: "✉", group: t("groupMultiInputs") },
    { key: "multi-phone" as Page, label: t("navMultiPhone"), icon: "☎", group: t("groupMultiInputs") },
    { key: "multi-address" as Page, label: t("navMultiAddress"), icon: "⌂", group: t("groupMultiInputs") },
    // Cards
    { key: "import-card" as Page, label: t("navImportCard"), icon: "⬆", group: t("groupCards") },
    { key: "popup-card" as Page, label: t("navPopupCard"), icon: "⬜", group: t("groupCards") },
    { key: "stat-card" as Page, label: t("navStatCard"), icon: "📊", group: t("groupCards") },
    { key: "duplicate-card" as Page, label: t("navDuplicateCard"), icon: "⧉", group: t("groupCards") },
    // Layout
    { key: "tabs" as Page, label: t("navTabs"), icon: "⊟", group: t("groupLayout") },
    // Navigation
    { key: "side-menu" as Page, label: t("navSideMenu"), icon: "☰", group: t("groupNavigation") },
  ];

  const componentMap: Record<Page, React.ReactNode> = {
    "select": <SelectDemo />,
    "text-input": <TextInputDemo />,
    "number-input": <NumberInputDemo />,
    "email-input": <EmailInputDemo />,
    "phone-input": <PhoneInputDemo />,
    "textarea": <TextAreaDemo />,
    "table": <TableDemo />,
    "side-menu": <SideMenuDemo />,
    "slider": <SliderDemo />,
    "tags": <TagsDemo />,
    "async-input": <AsyncInputDemo />,
    "date-picker": <DatePickerDemo />,
    "search-bar": <SearchBarDemo />,
    "pie-chart": <PieChartDemo />,
    "line-chart": <LineChartDemo />,
    "bar-chart": <BarChartDemo />,
    "multi-email": <MultiEmailDemo />,
    "multi-phone": <MultiPhoneDemo />,
    "multi-address": <MultiAddressDemo />,
    "import-card": <ImportCardDemo />,
    "popup-card": <PopupCardDemo />,
    "stat-card": <StatCardDemo />,
    "duplicate-card": <DuplicateCardDemo />,
    "progress-bar": <ProgressBarDemo />,
    "data-grid": <DataGridDemo />,
    "sortable-table": <SortableTableDemo />,
    "tabs": <TabsDemo />,
  };

  // Group nav items
  const grouped = navItems.reduce<Record<string, typeof navItems>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  const NavContent = () => (
    <nav className="flex-1 overflow-y-auto py-2">
      {Object.entries(grouped).map(([group, items]) => (
        <div key={group} className="mb-1">
          {!collapsed && (
            <p className="px-3 py-1.5 text-[10px] font-semibold text-default-400 uppercase tracking-widest">
              {group}
            </p>
          )}
          {items.map((item) => (
            <button
              key={item.key}
              onClick={() => { setActivePage(item.key); setDrawerOpen(false); }}
              className={`
                w-full flex items-center gap-3 px-3 py-2 rounded-xl mx-1 transition-all duration-150
                text-sm font-medium
                ${activePage === item.key
                  ? "bg-primary text-white shadow-sm"
                  : "text-default-600 hover:bg-default-100 hover:text-foreground"}
                ${collapsed ? "justify-center" : ""}
              `}
              style={{ width: collapsed ? "calc(100% - 8px)" : "calc(100% - 8px)" }}
              title={collapsed ? item.label : undefined}
            >
              <span className={`flex-shrink-0 ${collapsed ? "text-base" : "text-sm"}`}>{item.icon}</span>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          ))}
        </div>
      ))}
    </nav>
  );

  const activeNavItem = navItems.find((n) => n.key === activePage);

  return (
    <div className={`flex h-screen bg-background text-foreground overflow-hidden ${isRtl ? "flex-row-reverse" : "flex-row"}`}>

      {/* Desktop sidebar */}
      <aside
        className={`
          hidden md:flex flex-col border-default-200 bg-content1 transition-all duration-200
          ${isRtl ? "border-l" : "border-r"}
          ${collapsed ? "w-14" : "w-56"}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center gap-2.5 px-3 py-4 border-b border-default-200 h-16 ${collapsed ? "justify-center" : ""}`}>
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">CX</div>
          {!collapsed && (
            <div>
              <p className="text-sm font-bold text-foreground leading-tight">Contact-X</p>
              <p className="text-[10px] text-default-400 leading-tight">UI Components</p>
            </div>
          )}
        </div>
        <NavContent />
        {/* Collapse toggle + footer */}
        <div className="border-t border-default-200 p-2">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-default-400 hover:bg-default-100 hover:text-foreground transition-colors text-xs"
          >
            <span>{isRtl ? (collapsed ? "→" : "←") : (collapsed ? "→" : "←")}</span>
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Mobile drawer backdrop */}
      {drawerOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div
        className={`
          md:hidden fixed top-0 bottom-0 z-50 w-64 bg-content1 border-default-200
          flex flex-col transition-transform duration-200
          ${isRtl ? "right-0 border-l" : "left-0 border-r"}
          ${drawerOpen ? "translate-x-0" : isRtl ? "translate-x-full" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center gap-2.5 px-3 py-4 border-b border-default-200 h-16">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">CX</div>
          <div>
            <p className="text-sm font-bold">Contact-X</p>
            <p className="text-[10px] text-default-400">UI Components</p>
          </div>
          <button onClick={() => setDrawerOpen(false)} className="ml-auto text-default-400 hover:text-foreground p-1">✕</button>
        </div>
        <NavContent />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-4 border-b border-default-200 bg-content1 flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              className="md:hidden p-1.5 rounded-lg text-default-500 hover:bg-default-100"
              onClick={() => setDrawerOpen(true)}
            >
              ☰
            </button>
            <div>
              <p className="text-sm font-semibold text-foreground">{activeNavItem?.label}</p>
              <p className="text-xs text-default-400">{activeNavItem?.group}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CxTooltip content={language === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}>
              <button
                onClick={toggleLanguage}
                className="px-2.5 py-1 rounded-lg bg-default-100 text-default-600 hover:bg-default-200 transition-colors text-xs font-medium"
              >
                {language === "en" ? "EN → AR" : "AR → EN"}
              </button>
            </CxTooltip>
            <CxDivider orientation="vertical" className="h-5" />
            <CxSwitch
              isSelected={theme === "dark"}
              onValueChange={toggleTheme}
              size="sm"
              aria-label="Toggle dark mode"
            />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {componentMap[activePage]}
        </main>
      </div>
    </div>
  );
}
