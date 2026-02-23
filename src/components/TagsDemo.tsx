import React, { useState, useRef, KeyboardEvent } from "react";
import { CxInput, CxChip } from "./ui";
import { DemoWrapper } from "./shared/DemoWrapper";
import { useAppContext } from "../context/AppContext";

const MAX_TAGS = 8;

const code = `import { CxInput, CxChip } from "./ui";
import { useState, useRef } from "react";

export function TagsInput() {
  const [tags, setTags] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const addTag = (raw: string) => {
    const tag = raw.trim().replace(/,+$/, "");
    if (tag && !tags.includes(tag) && tags.length < MAX_TAGS) {
      setTags([...tags, tag]);
      setInput("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(input);
    } else if (e.key === "Backspace" && !input) {
      setTags(tags.slice(0, -1));
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-1 mb-2">
        {tags.map(tag => (
          <CxChip key={tag} onClose={() => setTags(tags.filter(t => t !== tag))} variant="flat" color="primary" size="sm">
            {tag}
          </CxChip>
        ))}
      </div>
      <CxInput
        placeholder="Add a tag and press Enter..."
        value={input}
        onValueChange={setInput}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}`;

export function TagsDemo() {
    const { t } = useAppContext();
    const [tags, setTags] = useState<string[]>(["React", "TypeScript"]);
    const [input, setInput] = useState("");
    const [error, setError] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const [interestTags, setInterestTags] = useState<string[]>(["Travel", "Music", "Tech"]);
    const [interestInput, setInterestInput] = useState("");

    const addTag = (
        raw: string,
        list: string[],
        setList: (v: string[]) => void,
        setIn: (v: string) => void,
        max: number
    ) => {
        const tag = raw.trim().replace(/,+$/, "");
        if (!tag) return;
        if (list.includes(tag)) { setError(t("tagsDuplicate")); return; }
        if (list.length >= max) { setError(t("tagsLimitReached")); return; }
        setList([...list, tag]);
        setIn("");
        setError("");
    };

    const handleKeyDown = (
        e: KeyboardEvent<HTMLInputElement>,
        input: string,
        list: string[],
        setList: (v: string[]) => void,
        setIn: (v: string) => void,
        max: number
    ) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addTag(input, list, setList, setIn, max);
        } else if (e.key === "Backspace" && !input) {
            setList(list.slice(0, -1));
            setError("");
        }
    };

    return (
        <DemoWrapper title={t("tagsTitle")} description={t("tagsDesc")} code={code}>
            <div className="flex flex-col gap-6 w-full max-w-sm">

                {/* Skills tags */}
                <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">{t("tagsLabel")}</p>
                    <div
                        className="min-h-[44px] flex flex-wrap gap-1.5 items-center p-2 rounded-xl border border-default-200 bg-default-50 cursor-text"
                        onClick={() => inputRef.current?.focus()}
                    >
                        {tags.map((tag) => (
                            <CxChip
                                key={tag}
                                onClose={() => { setTags(tags.filter((t) => t !== tag)); setError(""); }}
                                variant="flat"
                                color="secondary"
                                size="sm"
                                classNames={{ base: "cursor-default" }}
                            >
                                {tag}
                            </CxChip>
                        ))}
                        {tags.length < MAX_TAGS && (
                            <input
                                ref={inputRef}
                                className="flex-1 min-w-24 bg-transparent outline-none text-sm text-foreground placeholder:text-default-400"
                                placeholder={tags.length === 0 ? t("tagsPlaceholder") : ""}
                                value={input}
                                onChange={(e) => { setInput(e.target.value); setError(""); }}
                                onKeyDown={(e) => handleKeyDown(e, input, tags, setTags, setInput, MAX_TAGS)}
                                onBlur={() => input && addTag(input, tags, setTags, setInput, MAX_TAGS)}
                            />
                        )}
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="text-xs text-default-400">{t("tagsDescription")}</p>
                        <p className={`text-xs ${tags.length >= MAX_TAGS ? "text-warning" : "text-default-400"}`}>
                            {tags.length}/{MAX_TAGS} {t("tagsTags")}
                        </p>
                    </div>
                    {error && <p className="text-xs text-danger">{error}</p>}
                </div>

                {/* Interests — smaller max */}
                <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">{t("tagsLabelInterests")}</p>
                    <div className="flex flex-wrap gap-1.5 items-center p-2 rounded-xl border border-default-200 bg-default-50">
                        {interestTags.map((tag) => (
                            <CxChip
                                key={tag}
                                onClose={() => setInterestTags(interestTags.filter((t) => t !== tag))}
                                variant="flat"
                                color="primary"
                                size="sm"
                            >
                                {tag}
                            </CxChip>
                        ))}
                        {interestTags.length < 5 && (
                            <input
                                className="flex-1 min-w-24 bg-transparent outline-none text-sm text-foreground placeholder:text-default-400"
                                placeholder={interestTags.length === 0 ? t("tagsPlaceholder") : ""}
                                value={interestInput}
                                onChange={(e) => setInterestInput(e.target.value)}
                                onKeyDown={(e) => handleKeyDown(e, interestInput, interestTags, setInterestTags, setInterestInput, 5)}
                                onBlur={() => interestInput && addTag(interestInput, interestTags, setInterestTags, setInterestInput, 5)}
                            />
                        )}
                    </div>
                    <p className="text-xs text-default-400">{t("tagsMax")} 5 {t("tagsTags")}</p>
                </div>

            </div>
        </DemoWrapper>
    );
}
