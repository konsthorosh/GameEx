"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { Combobox, type ComboboxOption } from "@/components/Combobox";
import { PLATFORMS } from "@/lib/games";
import { SAMPLE_GAMES } from "@/lib/sample-data";
import type { Game, Platform } from "@/types";
import { cn } from "@/lib/utils";

/** How picky the member is about the copy's condition. */
export type WishlistCondition = "any" | "good_or_better" | "like_new_or_better";

export interface WishlistData {
  gameId: string;
  title: string;
  platform: Platform | "";
  maxPrice?: number;
  minCondition: WishlistCondition;
  notifyMe: boolean;
}

interface AddWishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: WishlistData) => void;
}

interface FormState {
  gameId: string;
  title: string;
  platform: Platform | "";
  maxPrice: string;
  minCondition: WishlistCondition;
  notifyMe: boolean;
}

type FormErrors = Partial<Record<"title" | "maxPrice", string>>;

/** The store fronts the five current consoles; PC titles are not tradable. */
const PLATFORM_OPTIONS: Platform[] = PLATFORMS.filter(
  (platform) => platform !== "PC",
);

const CONDITION_OPTIONS: Array<{
  value: WishlistCondition;
  label: string;
}> = [
  { value: "any", label: "Любое состояние" },
  { value: "good_or_better", label: "Хорошая или лучше" },
  { value: "like_new_or_better", label: "Как новая или новая" },
];

const GAME_OPTIONS: ComboboxOption[] = SAMPLE_GAMES.map((game) => ({
  id: game.id,
  label: game.title,
  data: game,
}));

const INITIAL_FORM: FormState = {
  gameId: "",
  title: "",
  platform: "",
  maxPrice: "",
  minCondition: "any",
  notifyMe: true,
};

const INPUT_CLASS =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900";

const LABEL_CLASS = "text-sm font-medium text-zinc-700 dark:text-zinc-200";

/** Max price is optional, but a value must be a positive number. */
function priceError(price: string): string | undefined {
  const trimmed = price.trim();

  if (trimmed === "") {
    return undefined;
  }

  const value = Number(trimmed);

  if (!Number.isFinite(value) || value <= 0) {
    return "Цена должна быть больше 0";
  }

  return undefined;
}

export function AddWishlistModal({
  isOpen,
  onClose,
  onSubmit,
}: AddWishlistModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [mounted, setMounted] = useState(isOpen);
  const [shown, setShown] = useState(false);

  // Mount on open, unmount after the closing transition finishes.
  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      const frame = requestAnimationFrame(() => setShown(true));

      return () => cancelAnimationFrame(frame);
    }

    setShown(false);
    const timer = setTimeout(() => setMounted(false), 200);

    return () => clearTimeout(timer);
  }, [isOpen]);

  // Reset once the modal is closed so the next open starts clean.
  useEffect(() => {
    if (!isOpen) {
      setForm(INITIAL_FORM);
      setErrors({});
    }
  }, [isOpen]);

  // Lock page scroll and close on Escape while the dialog is open.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const isValid =
    form.title.trim() !== "" &&
    form.gameId !== "" &&
    priceError(form.maxPrice) === undefined;

  function handleGameChange(value: string, option?: ComboboxOption) {
    const game = option?.data as Game | undefined;

    setForm((prev) => ({
      ...prev,
      title: value,
      gameId: game?.id ?? "",
      platform: game?.platform ?? "",
    }));

    if (errors.title !== undefined) {
      setErrors((prev) => ({ ...prev, title: undefined }));
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));

    if (key === "maxPrice" && errors.maxPrice !== undefined) {
      setErrors((prev) => ({ ...prev, maxPrice: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const price = form.maxPrice.trim();
    const nextErrors: FormErrors = {};

    if (form.title.trim() === "" || form.gameId === "") {
      nextErrors.title = "Выберите игру из списка";
    }

    const invalidPrice = priceError(price);

    if (invalidPrice) {
      nextErrors.maxPrice = invalidPrice;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit({
      gameId: form.gameId,
      title: form.title.trim(),
      platform: form.platform,
      maxPrice: price === "" ? undefined : Number(price),
      minCondition: form.minCondition,
      notifyMe: form.notifyMe,
    });

    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
  }

  if (!mounted) {
    return null;
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity duration-200",
        shown ? "opacity-100" : "opacity-0",
      )}
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-label="Добавить в вишлист"
        onSubmit={handleSubmit}
        className={cn(
          "flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-200 dark:bg-zinc-900",
          shown
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-[0.98] opacity-0",
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Добавить в вишлист
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </header>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
          <div className="flex flex-col gap-1.5">
            <span className={LABEL_CLASS}>Игра</span>
            <Combobox
              options={GAME_OPTIONS}
              value={form.title}
              onChange={handleGameChange}
              placeholder="Начните вводить название игры…"
              label="Игра"
            />
            {errors.title ? (
              <p className="text-xs text-red-600 dark:text-red-400">
                {errors.title}
              </p>
            ) : null}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className={LABEL_CLASS}>Платформа</span>
              <select
                value={form.platform}
                onChange={(event) =>
                  update("platform", event.target.value as Platform)
                }
                className={INPUT_CLASS}
              >
                <option value="" disabled>
                  Выберите платформу
                </option>
                {PLATFORM_OPTIONS.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className={LABEL_CLASS}>Минимальное состояние</span>
              <select
                value={form.minCondition}
                onChange={(event) =>
                  update(
                    "minCondition",
                    event.target.value as WishlistCondition,
                  )
                }
                className={INPUT_CLASS}
              >
                {CONDITION_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className={LABEL_CLASS}>Максимальная цена</span>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="1"
                value={form.maxPrice}
                onChange={(event) => update("maxPrice", event.target.value)}
                placeholder="Максимальная цена"
                className={cn(INPUT_CLASS, "pr-10")}
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-zinc-400">
                ₽
              </span>
            </div>
            {errors.maxPrice ? (
              <p className="text-xs text-red-600 dark:text-red-400">
                {errors.maxPrice}
              </p>
            ) : null}
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Сколько вы готовы заплатить за эту игру?
            </p>
          </div>

          <label className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200">
            <input
              type="checkbox"
              checked={form.notifyMe}
              onChange={(event) => update("notifyMe", event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-zinc-300"
            />
            Уведомить меня, когда появится подходящее предложение
          </label>
        </div>

        <footer className="flex justify-end gap-3 border-t border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Отмена
          </button>
          <button
            type="submit"
            disabled={!isValid}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Добавить
          </button>
        </footer>
      </form>
    </div>
  );
}
