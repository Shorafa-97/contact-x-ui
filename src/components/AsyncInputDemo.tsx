import React, { useState, useEffect, useRef, useCallback } from "react";
import { CxInput, CxChip } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

interface ContactResult {
    id: number;
    name: string;
    email: string;
    role: string;
}

const MOCK_CONTACTS: ContactResult[] = [
    { id: 1, name: "Ahmed Hassan", email: "ahmed@contact-x.dev", role: "Admin" },
    { id: 2, name: "Sara Mohamed", email: "sara@contact-x.dev", role: "Editor" },
    { id: 3, name: "John Smith", email: "john@contact-x.dev", role: "Viewer" },
    { id: 4, name: "Layla Al-Rashid", email: "layla@contact-x.dev", role: "Editor" },
    { id: 5, name: "Marco Rossi", email: "marco@contact-x.dev", role: "Viewer" },
    { id: 6, name: "Aisha Khalid", email: "aisha@contact-x.dev", role: "Admin" },
    { id: 7, name: "David Chen", email: "david@contact-x.dev", role: "Viewer" },
    { id: 8, name: "Fatima Al-Zahra", email: "fatima@contact-x.dev", role: "Editor" },
];

const code = `import { CxInput } from "./ui";
import { useState, useEffect, useCallback } from "react";

function fetchContacts(query: string): Promise<ContactResult[]> {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve(MOCK_CONTACTS.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase())
      ));
    }, 600)
  );
}

export function AsyncInput() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ContactResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) { setResults([]); return; }
    const timer = setTimeout(async () => {
      setLoading(true);
      const data = await fetchContacts(query);
      setResults(data);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <CxInput label="Search Contact" value={query} onValueChange={setQuery}
      endContent={loading ? <span>⏳</span> : null}
    />
    // ...render results
  );
}`;

type AsyncState = "idle" | "loading" | "results" | "empty";

export function AsyncInputDemo() {
    const { t } = useAppContext();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<ContactResult[]>([]);
    const [state, setState] = useState<AsyncState>("idle");
    const [selected, setSelected] = useState<ContactResult | null>(null);
    const [open, setOpen] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const search = useCallback((q: string) => {
        if (!q.trim()) { setState("idle"); setResults([]); setOpen(false); return; }
        setState("loading");
        setOpen(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            const found = MOCK_CONTACTS.filter(
                (c) =>
                    c.name.toLowerCase().includes(q.toLowerCase()) ||
                    c.email.toLowerCase().includes(q.toLowerCase())
            );
            setResults(found);
            setState(found.length > 0 ? "results" : "empty");
        }, 600);
    }, []);

    useEffect(() => { search(query); }, [query, search]);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const pick = (c: ContactResult) => {
        setSelected(c);
        setQuery("");
        setState("idle");
        setOpen(false);
    };

    return (
        <DemoWrapper title={t("asyncInputTitle")} description={t("asyncInputDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <div ref={wrapperRef} className="relative">
                    <CxInput
                        label={t("asyncInputLabel")}
                        placeholder={t("asyncInputPlaceholder")}
                        value={query}
                        onValueChange={setQuery}
                        onFocus={() => query && setOpen(true)}
                        isClearable
                        onClear={() => { setQuery(""); setState("idle"); setOpen(false); }}
                        endContent={
                            state === "loading"
                                ? <span className="text-default-400 text-sm animate-spin inline-block">⟳</span>
                                : null
                        }
                        description={t("asyncInputHint")}
                    />

                    {open && (
                        <div className="absolute z-20 top-full mt-1 w-full rounded-xl border border-default-200 bg-content1 shadow-lg overflow-hidden">
                            {state === "loading" && (
                                <div className="flex items-center gap-2 px-4 py-3 text-sm text-default-500">
                                    <span className="animate-spin">⟳</span>
                                    {t("asyncInputLoading")}
                                </div>
                            )}
                            {state === "empty" && (
                                <div className="px-4 py-3 text-sm text-default-400">{t("asyncInputEmpty")}</div>
                            )}
                            {state === "results" && results.map((c) => (
                                <button
                                    key={c.id}
                                    className="w-full flex items-start gap-3 px-4 py-2.5 hover:bg-default-100 transition-colors text-start cursor-pointer"
                                    onMouseDown={() => pick(c)}
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-white text-xs font-bold">{c.name.split(" ").map(n => n[0]).join("")}</span>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                                        <p className="text-xs text-default-400 truncate">{c.email}</p>
                                    </div>
                                    <CxChip size="sm" variant="flat" color="default" className="ms-auto flex-shrink-0 mt-1">{c.role}</CxChip>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {selected && (
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-success-50 dark:bg-success-900/20 border border-success-200 dark:border-success-700">
                        <span className="text-success text-lg">✓</span>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-success-700 dark:text-success-400">{t("asyncInputSelected")} {selected.name}</p>
                            <p className="text-xs text-success-600 dark:text-success-500 truncate">{selected.email}</p>
                        </div>
                        <button
                            onClick={() => setSelected(null)}
                            className="text-xs text-success-600 hover:text-success-800 cursor-pointer flex-shrink-0"
                        >
                            {t("asyncInputClear")}
                        </button>
                    </div>
                )}
            </div>
        </DemoWrapper>
    );
}
