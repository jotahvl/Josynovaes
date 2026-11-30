"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { AmenityCategory, AmenityItem } from "@/data/properties";
import { AmenityIcon } from "./AmenityIcon";

interface AmenitiesModalProps {
  categories: AmenityCategory[];
}

/** Preview das principais comodidades + modal completo por categoria no estilo Airbnb. */
export function AmenitiesModal({ categories }: AmenitiesModalProps) {
  const [open, setOpen] = useState(false);

  const allItems: AmenityItem[] = categories.flatMap((c) => c.items);
  const availableItems = allItems.filter((i) => i.available);
  const unavailableItems = allItems.filter((i) => !i.available);
  const previewItems = [
    ...availableItems.slice(0, 8),
    ...unavailableItems.slice(0, Math.max(0, 10 - Math.min(8, availableItems.length))),
  ];

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div>
      <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
        {previewItems.map((item) => (
          <div key={item.label} className="flex items-start gap-3">
            <AmenityIcon
              name={item.icon}
              className={`mt-1 h-5 w-5 shrink-0 ${
                item.available ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"
              }`}
            />
            <span
              className={`text-[15px] ${
                item.available
                  ? "text-[var(--color-ink)]"
                  : "text-[var(--color-muted)] line-through"
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-nowrap mt-6 inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)]"
      >
        Todas as {allItems.length} comodidades
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Todas as comodidades do imóvel"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-field)]/75 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-rule)] px-6 py-4">
              <h3 className="font-display text-xl font-medium text-[var(--color-ink)]">
                O que este lugar oferece
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar comodidades"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-6">
              <div className="space-y-6">
                {categories.map((group) => (
                  <div key={group.category}>
                    <h4 className="font-display text-base font-medium text-[var(--color-ink)]">
                      {group.category}
                    </h4>
                    <ul className="mt-3 divide-y divide-[var(--color-rule)]">
                      {group.items.map((item) => (
                        <li key={item.label} className="flex items-start gap-3 py-3">
                          <AmenityIcon
                            name={item.icon}
                            className={`mt-1 h-5 w-5 shrink-0 ${
                              item.available
                                ? "text-[var(--color-accent)]"
                                : "text-[var(--color-muted)]"
                            }`}
                          />
                          <div>
                            <p
                              className={`text-sm font-medium ${
                                item.available
                                  ? "text-[var(--color-ink)]"
                                  : "text-[var(--color-muted)] line-through"
                              }`}
                            >
                              {item.label}
                            </p>
                            {item.note && (
                              <p className="mt-1 text-xs text-[var(--color-ink-2)]">
                                {item.note}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
