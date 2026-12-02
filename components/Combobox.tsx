"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

export interface ComboboxOption {
  id: string;
  label: string;
  /**
   * Caller-defined payload carried alongside the choice. The component never
   * reads it, so any shape is allowed.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
}

interface ComboboxProps {
  options: ComboboxOption[];
  /** Current text in the input, controlled by the parent. */
  value: string;
  /** Called on every keystroke, and with the chosen option on selection. */
  onChange: (value: string, selectedOption?: ComboboxOption) => void;
  placeholder: string;
  /** Accessible label. Defaults to the placeholder. */
  label?: string;
  className?: string;
}

/** Bold the part of a label that matches the current query. */
function HighlightedLabel({ label, query }: { label: string; query: string }) {
  const trimmed = query.trim();

  if (trimmed === "") {
    return <>{label}</>;
  }

  const index = label.toLowerCase().indexOf(trimmed.toLowerCase());

  if (index === -1) {
    return <>{label}</>;
  }

  return (
    <>
      {label.slice(0, index)}
      <span className="font-semibold text-indigo-600 dark:text-indigo-300">
        {label.slice(index, index + trimmed.length)}
      </span>
      {label.slice(index + trimmed.length)}
    </>
  );
}

/**
 * Autocomplete input. The parent owns the query through `value`/`onChange`;
 * this component owns only the open state, keyboard highlight and filtering.
 */
export function Combobox({
  options,
  value,
  onChange,
  placeholder,
  label,
  className,
}: ComboboxProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef(new Map<string, HTMLLIElement>());

  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const query = value.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      query === ""
        ? options
        : options.filter((option) =>
            option.label.toLowerCase().includes(query),
          ),
    [options, query],
  );

  const safeIndex =
    filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);
  const activeOption = safeIndex === -1 ? undefined : filtered[safeIndex];

  // Animate the dropdown in after it mounts, and out before it unmounts.
  useEffect(() => {
    if (!open) {
      setShown(false);
      return;
    }

    const frame = requestAnimationFrame(() => setShown(true));

    return () => cancelAnimationFrame(frame);
  }, [open]);

  // Close on any press outside the input or the dropdown.
  useEffect(() => {
    if (!open) {
      return;
    }

    function handleMouseDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleMouseDown);

    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [open]);

  // Keep the highlighted option in view while arrowing through the list.
  useEffect(() => {
    if (!open || !activeOption) {
      return;
    }

    optionRefs.current
      .get(activeOption.id)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeOption, open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [value]);

  function select(option: ComboboxOption) {
    onChange(option.label, option);
    setOpen(false);
    setActiveIndex(0);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.target.value);
    setOpen(true);
    setActiveIndex(0);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();

      if (!open) {
        setOpen(true);
        return;
      }

      if (filtered.length === 0) {
        return;
      }

      const step = event.key === "ArrowDown" ? 1 : -1;
      const base = Math.min(activeIndex, filtered.length - 1);

      setActiveIndex((base + step + filtered.length) % filtered.length);
      return;
    }

    if (event.key === "Enter") {
      if (open && activeOption) {
        event.preventDefault();
        select(activeOption);
      }
      return;
    }

    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <input
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && activeOption ? `${listId}-${activeOption.id}` : undefined
        }
        aria-label={label ?? placeholder}
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setOpen(true)}
        className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900"
      />

      {open ? (
        <div
          className={cn(
            "absolute z-50 mt-1 w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg transition-all duration-150 dark:border-zinc-700 dark:bg-zinc-900",
            shown
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-1 scale-[0.98] opacity-0",
          )}
        >
          {filtered.length === 0 ? (
            <p className="px-3 py-3 text-sm text-zinc-500 dark:text-zinc-400">
              No results found
            </p>
          ) : (
            <ul
              id={listId}
              role="listbox"
              aria-label={label ?? placeholder}
              className="max-h-60 overflow-y-auto py-1"
            >
              {filtered.map((option, index) => {
                const isActive = index === safeIndex;

                return (
                  <li
                    key={option.id}
                    id={`${listId}-${option.id}`}
                    role="option"
                    aria-selected={isActive}
                    ref={(node) => {
                      if (node) {
                        optionRefs.current.set(option.id, node);
                      } else {
                        optionRefs.current.delete(option.id);
                      }
                    }}
                    onMouseDown={(event) => {
                      // Keep focus on the input so the pick reads as a click.
                      event.preventDefault();
                      select(option);
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn(
                      "cursor-pointer px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-indigo-50 text-zinc-900 dark:bg-indigo-950/60 dark:text-zinc-50"
                        : "text-zinc-700 dark:text-zinc-300",
                    )}
                  >
                    <HighlightedLabel label={option.label} query={value} />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
