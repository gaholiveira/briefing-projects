"use client";

import {
  ECOMMERCE_BRIEFING_STORAGE_KEY,
  ecommerceBriefingSections,
} from "@/data/ecommerce-briefing";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

function buildInitialValues(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const section of ecommerceBriefingSections) {
    for (const field of section.fields) {
      out[field.id] = "";
    }
  }
  return out;
}

export function BriefingForm() {
  const [values, setValues] = useState<Record<string, string>>(buildInitialValues);
  const [hydrated, setHydrated] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(ECOMMERCE_BRIEFING_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Record<string, unknown>;
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            const next = buildInitialValues();
            for (const k of Object.keys(next)) {
              const v = parsed[k];
              if (typeof v === "string") next[k] = v;
            }
            if (!cancelled) setValues(next);
          }
        }
      } catch {
        /* mantém inicial */
      }
      if (!cancelled) setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(ECOMMERCE_BRIEFING_STORAGE_KEY, JSON.stringify(values));
        setSaveStatus("saved");
      } catch {
        setSaveStatus("idle");
      }
    }, 400);
    return () => clearTimeout(t);
  }, [values, hydrated]);

  useEffect(() => {
    if (saveStatus !== "saved") return;
    const t = setTimeout(() => setSaveStatus("idle"), 1600);
    return () => clearTimeout(t);
  }, [saveStatus]);

  const setField = useCallback((id: string, v: string) => {
    setValues((prev) => ({ ...prev, [id]: v }));
  }, []);

  const downloadJson = useCallback(() => {
    const payload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      type: "ecommerce-briefing",
      answers: values,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `relatorio-briefing-ecommerce-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [values]);

  const clearDraft = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      !window.confirm(
        "Eliminar todas as respostas e o rascunho guardados neste navegador?",
      )
    ) {
      return;
    }
    const cleared = buildInitialValues();
    setValues(cleared);
    try {
      localStorage.removeItem(ECOMMERCE_BRIEFING_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const importJson = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result)) as {
            answers?: Record<string, unknown>;
          };
          const merged = buildInitialValues();
          const incoming = parsed.answers ?? parsed;
          if (incoming && typeof incoming === "object" && !Array.isArray(incoming)) {
            for (const id of Object.keys(merged)) {
              const v = (incoming as Record<string, unknown>)[id];
              if (typeof v === "string") merged[id] = v;
            }
          }
          setValues(merged);
        } catch {
          window.alert(
            "Não foi possível ler este arquivo. Verifique se é um JSON válido gerado pela exportação deste briefing.",
          );
        }
      };
      reader.readAsText(file);
    },
    [],
  );

  const sectionIds = useMemo(
    () => ecommerceBriefingSections.map((s) => ({ id: s.id, title: s.title })),
    [],
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-24 pt-8 sm:px-6 lg:flex-row lg:gap-14 lg:pt-12">
      <aside className="lg:sticky lg:top-8 lg:h-fit lg:w-72 lg:shrink-0">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            Índice
          </p>
          <nav
            aria-label="Seções do briefing"
            className="mt-3 flex max-h-[60vh] flex-col gap-0.5 overflow-y-auto text-sm lg:max-h-[calc(100vh-10rem)]"
          >
            {sectionIds.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-lg px-2.5 py-1.5 text-zinc-700 outline-none ring-sky-500/40 transition hover:bg-zinc-50 hover:text-zinc-950 focus-visible:ring-2 dark:text-zinc-300 dark:hover:bg-zinc-800/90 dark:hover:text-zinc-50"
              >
                <span className="text-zinc-400">{i + 1}.</span>{" "}
                {s.title.replace(/^\d+\.\s*/, "")}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3 border-t border-zinc-100 pt-5 dark:border-zinc-700/90">
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {!hydrated
                ? "Carregando rascunho…"
                : saveStatus === "saved"
                  ? "Rascunho guardado neste navegador."
                  : "As alterações são guardadas automaticamente neste navegador."}
            </p>
            <button
              type="button"
              onClick={downloadJson}
              className="rounded-lg bg-zinc-950 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/30 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 dark:focus-visible:ring-white/40"
            >
              Exportar relatório
            </button>
            <p className="text-[11px] leading-snug text-zinc-400 dark:text-zinc-500">
              Arquivo estruturado (.json), adequado para arquivo ou fluxos
              internos.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-xs font-semibold text-zinc-900 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/15 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 dark:focus-visible:ring-white/20"
            >
              Restaurar a partir do arquivo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) importJson(file);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={clearDraft}
              className="rounded-lg px-2 py-2 text-xs font-medium text-zinc-500 underline-offset-[3px] transition hover:text-red-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 dark:hover:text-red-400"
            >
              Eliminar todas as respostas
            </button>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1 space-y-14">
        {ecommerceBriefingSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 border-b border-zinc-100 pb-14 last:border-0 dark:border-zinc-800"
          >
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {section.title}
            </h2>
            {section.intro ? (
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {section.intro}
              </p>
            ) : null}
            <div className="mt-8 space-y-10">
              {section.fields.map((field) => {
                const Component = field.type === "text" ? "input" : "textarea";
                const rows = field.rows ?? (field.type === "text" ? undefined : 4);
                return (
                  <label key={field.id} className="block max-w-3xl space-y-2">
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {field.label}
                    </span>
                    {field.hint ? (
                      <span className="block text-xs text-zinc-500 dark:text-zinc-500">
                        {field.hint}
                      </span>
                    ) : null}
                    {Component === "input" ? (
                      <input
                        type="text"
                        id={field.id}
                        autoComplete="off"
                        placeholder={field.placeholder}
                        value={values[field.id] ?? ""}
                        onChange={(e) => setField(field.id, e.target.value)}
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-sky-500/55 focus:ring-[3px] focus:ring-sky-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-sky-500/50 dark:focus:ring-sky-500/15 dark:placeholder:text-zinc-600"
                      />
                    ) : (
                      <textarea
                        id={field.id}
                        rows={rows}
                        placeholder={field.placeholder}
                        value={values[field.id] ?? ""}
                        onChange={(e) => setField(field.id, e.target.value)}
                        className="min-h-[4.5rem] w-full resize-y rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm leading-relaxed text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-sky-500/55 focus:ring-[3px] focus:ring-sky-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-sky-500/50 dark:focus:ring-sky-500/15 dark:placeholder:text-zinc-600"
                      />
                    )}
                  </label>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
