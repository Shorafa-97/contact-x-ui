import React, { useState, useEffect, useRef } from "react";
import { CxInput, CxChip } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const ALL_CONTACTS = [
    { id: 1, name: "Ahmed Hassan", email: "ahmed@contact-x.dev", type: "Citizen" },
    { id: 2, name: "Sara Mohamed", email: "sara@contact-x.dev", type: "Editor" },
    { id: 3, name: "John Smith", email: "john@contact-x.dev", type: "Viewer" },
    { id: 4, name: "Layla Al-Rashid", email: "layla@contact-x.dev", type: "Editor" },
    { id: 5, name: "Marco Rossi", email: "marco@contact-x.dev", type: "Viewer" },
    { id: 6, name: "Omar Afifi", email: "omar@live.com", type: "Employee" },
    { id: 7, name: "Abdullah Afifi", email: "abdoafifi@live.com", type: "External" },
];

const ALL_ENTITIES = [
    { id: 1, name: "Ministry of Interior", type: "Public" },
    { id: 2, name: "Ministry of Foreign", type: "Public" },
    { id: 3, name: "Cairo University", type: "Semi-Gov" },
    { id: 4, name: "Contact-X Corp", type: "Private" },
];

const search = (q: string) => {
    const lq = q.toLowerCase();
    return {
        contacts: ALL_CONTACTS.filter((c) => c.name.toLowerCase().includes(lq) || c.email.toLowerCase().includes(lq)),
        entities: ALL_ENTITIES.filter((e) => e.name.toLowerCase().includes(lq)),
    };
};

const code = `// Debounced global search
const [query, setQuery] = useState("");
const [results, setResults] = useState(null);
const [loading, setLoading] = useState(false);

useEffect(() => {
  if (!query.trim()) { setResults(null); return; }
  setLoading(true);
  const timer = setTimeout(() => {
    setResults(search(query));
    setLoading(false);
  }, 400);
  return () => clearTimeout(timer);
}, [query]);`;

export function SearchBarDemo() {
    const { t } = useAppContext();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<ReturnType<typeof search> | null>(null);
    const [loading, setLoading] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout>>();

    useEffect(() => {
        clearTimeout(timerRef.current);
        if (!query.trim()) { setResults(null); setLoading(false); return; }
        setLoading(true);
        timerRef.current = setTimeout(() => {
            setResults(search(query));
            setLoading(false);
        }, 400);
        return () => clearTimeout(timerRef.current);
    }, [query]);

    const total = results ? results.contacts.length + results.entities.length : 0;

    return (
        <DemoWrapper title={t("searchBarTitle")} description={t("searchBarDesc")} code={code}>
            <div className="w-full max-w-lg space-y-3">
                <CxInput
                    label={t("searchBarTitle")}
                    placeholder={t("searchBarPlaceholder")}
                    value={query}
                    onValueChange={setQuery}
                    isClearable
                    startContent={<span className="text-default-400">🔍</span>}
                    endContent={loading ? <span className="text-default-400 text-sm animate-spin">⟳</span> : null}
                    variant="bordered"
                />

                <p className="text-xs text-default-400">{t("searchBarHint")}</p>

                {results && (
                    <div className="rounded-xl border border-default-200 bg-content1 overflow-hidden">
                        {total === 0 ? (
                            <div className="py-8 text-center text-sm text-default-400">{t("searchBarEmpty")}</div>
                        ) : (
                            <>
                                {results.contacts.length > 0 && (
                                    <div>
                                        <div className="px-4 py-2 bg-default-50 border-b border-default-200">
                                            <span className="text-xs font-semibold text-default-500 uppercase tracking-wide">
                                                {t("searchBarContacts")} ({results.contacts.length})
                                            </span>
                                        </div>
                                        {results.contacts.map((c) => (
                                            <div key={c.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-default-50 transition-colors border-b border-default-100 last:border-0">
                                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                                    {c.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                                                    <p className="text-xs text-default-400 truncate">{c.email}</p>
                                                </div>
                                                <CxChip size="sm" variant="flat" color="primary">{c.type}</CxChip>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {results.entities.length > 0 && (
                                    <div>
                                        <div className="px-4 py-2 bg-default-50 border-b border-default-200">
                                            <span className="text-xs font-semibold text-default-500 uppercase tracking-wide">
                                                {t("searchBarEntities")} ({results.entities.length})
                                            </span>
                                        </div>
                                        {results.entities.map((e) => (
                                            <div key={e.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-default-50 transition-colors border-b border-default-100 last:border-0">
                                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                                    🏢
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-foreground">{e.name}</p>
                                                </div>
                                                <CxChip size="sm" variant="flat" color="warning">{e.type}</CxChip>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>
        </DemoWrapper>
    );
}
