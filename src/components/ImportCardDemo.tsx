import React, { useState, useRef, DragEvent } from "react";
import { CxButton } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const ALLOWED_TYPES = ["text/csv", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/json"];
const ALLOWED_EXTS = [".csv", ".xlsx", ".json"];
const MAX_SIZE_MB = 5;

interface SelectedFile {
    name: string;
    size: number;
    type: string;
}

const EXT_ICON: Record<string, string> = { csv: "📄", xlsx: "📊", json: "📋" };

function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const code = `import { CxButton } from "./ui";
import { useState, useRef, DragEvent } from "react";

export function ImportCard() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = (f: File) => {
    if (!ALLOWED_TYPES.includes(f.type)) return "Invalid file type";
    if (f.size > MAX_SIZE_MB * 1024 * 1024) return "File too large (max 5MB)";
    return null;
  };

  const handleFile = (f: File) => {
    const err = validate(f);
    if (err) { setError(err); return; }
    setFile(f);
    setError("");
  };

  return (
    <div
      onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
      onDragOver={e => e.preventDefault()}
      onClick={() => inputRef.current?.click()}
    >
      {file ? <p>Selected: {file.name}</p> : <p>Drag & drop a file or browse</p>}
      <input ref={inputRef} type="file" accept=".csv,.xlsx,.json" hidden onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
    </div>
  );
}`;

export function ImportCardDemo() {
    const { t } = useAppContext();
    const [file, setFile] = useState<SelectedFile | null>(null);
    const [error, setError] = useState("");
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const validate = (f: File): string | null => {
        const ext = "." + f.name.split(".").pop()?.toLowerCase();
        if (!ALLOWED_EXTS.includes(ext)) return t("importCardError");
        if (f.size > MAX_SIZE_MB * 1024 * 1024) return t("importCardError");
        return null;
    };

    const handleFile = (f: File) => {
        const err = validate(f);
        if (err) { setError(err); setFile(null); return; }
        setFile({ name: f.name, size: f.size, type: f.type });
        setError("");
        setUploading(true);
        setTimeout(() => setUploading(false), 1500);
    };

    const onDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragging(false);
        const f = e.dataTransfer.files[0];
        if (f) handleFile(f);
    };

    const ext = file?.name.split(".").pop()?.toLowerCase() ?? "";
    const icon = EXT_ICON[ext] ?? "📁";

    return (
        <DemoWrapper title={t("importCardTitle")} description={t("importCardDesc")} code={code}>
            <div className="flex flex-col gap-4 w-full max-w-md">

                {/* Drop zone */}
                <div
                    className={`
            relative rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer
            ${dragging ? "border-primary bg-primary-50/50 dark:bg-primary-900/20 scale-[1.01]" : "border-default-300 hover:border-primary hover:bg-default-50"}
            ${file ? "bg-success-50/30 dark:bg-success-900/10 border-success-300" : ""}
          `}
                    onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    onClick={() => inputRef.current?.click()}
                >
                    <div className="flex flex-col items-center justify-center gap-3 py-10 px-6 text-center">
                        {file ? (
                            <>
                                <span className="text-4xl">{icon}</span>
                                <div>
                                    <p className="font-semibold text-foreground text-sm">{file.name}</p>
                                    <p className="text-xs text-default-400 mt-0.5">{formatSize(file.size)}</p>
                                </div>
                                {uploading ? (
                                    <p className="text-xs text-primary animate-pulse">{t("importCardUploading")}</p>
                                ) : (
                                    <p className="text-xs text-success-600 dark:text-success-400">✓ {t("importCardSuccess")}</p>
                                )}
                            </>
                        ) : (
                            <>
                                <div className="w-14 h-14 rounded-xl bg-default-100 flex items-center justify-center text-2xl">
                                    ⬆
                                </div>
                                <div>
                                    <p className="text-sm text-default-600">
                                        {t("importCardDrop")}{" "}
                                        <span className="text-primary font-semibold underline underline-offset-2">{t("importCardBrowse")}</span>
                                    </p>
                                    <p className="text-xs text-default-400 mt-1">{t("importCardFormats")}</p>
                                </div>
                            </>
                        )}
                    </div>
                    <input
                        ref={inputRef}
                        type="file"
                        accept=".csv,.xlsx,.json"
                        className="hidden"
                        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    />
                </div>

                {/* Error */}
                {error && (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-danger-50 dark:bg-danger-900/20 border border-danger-200 text-sm text-danger">
                        <span>⚠</span> {error}
                    </div>
                )}

                {/* Actions */}
                {file && !uploading && (
                    <div className="flex gap-2">
                        <CxButton color="primary" variant="flat" size="sm" className="flex-1">
                            ⬆ Import
                        </CxButton>
                        <CxButton
                            color="default" variant="flat" size="sm"
                            onPress={() => { setFile(null); setError(""); }}
                        >
                            {t("importCardRemove")}
                        </CxButton>
                    </div>
                )}
            </div>
        </DemoWrapper>
    );
}
