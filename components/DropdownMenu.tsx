"use client";

import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type {
  MouseEvent as ReactMouseEvent,
  ReactElement,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface DropdownMenuProps {
  /** Element that toggles the menu. Gets `aria-*` and `onClick` injected. */
  trigger: ReactNode;
  children: ReactNode;
  align?: "left" | "right";
  className?: string;
}

/**
 * Minimal menu wrapper: owns the open state, outside-click/Escape handling and
 * the open/close animation. The caller supplies the trigger and the items.
 */
export function DropdownMenu({
  trigger,
  children,
  align = "right",
  className,
}: DropdownMenuProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement>(null);

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);

  // Keep the panel mounted while the closing transition plays out.
  useEffect(() => {
    if (open) {
      setMounted(true);
      const frame = requestAnimationFrame(() => setShown(true));

      return () => cancelAnimationFrame(frame);
    }

    setShown(false);
    const timer = setTimeout(() => setMounted(false), 150);

    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleMouseDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const triggerProps = {
    ref: triggerRef,
    "aria-expanded": open,
    "aria-haspopup": "menu" as const,
    "aria-controls": mounted ? listId : undefined,
    onClick: (event: ReactMouseEvent<HTMLElement>) => {
      event.preventDefault();
      setOpen((prev) => !prev);
    },
  };

  const triggerNode = isValidElement(trigger)
    ? cloneElement(
        trigger as ReactElement<Record<string, unknown>>,
        triggerProps,
      )
    : trigger;

  function handleMenuClick(event: ReactMouseEvent<HTMLDivElement>) {
    // Picking an item navigates away, so the menu should not stay open.
    if ((event.target as HTMLElement).closest("a, button")) {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)}>
      {triggerNode}

      {mounted ? (
        <div
          id={listId}
          role="menu"
          aria-hidden={!open}
          onClick={handleMenuClick}
          className={cn(
            "absolute top-full z-50 mt-2 min-w-48 overflow-hidden rounded-xl border border-zinc-200 bg-white py-1 shadow-lg shadow-zinc-900/5 transition-all duration-150 dark:border-zinc-700 dark:bg-zinc-900 dark:shadow-black/40",
            align === "right" ? "right-0" : "left-0",
            shown
              ? "translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-1 opacity-0",
          )}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
