"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { Combobox, type ComboboxOption } from "@/components/Combobox";
import { SAMPLE_GAMES } from "@/lib/sample-data";
import type { Game, GameCondition } from "@/types";
import { cn } from "@/lib/utils";

export interface AddGameData {
  gameId: string;
  title: string;
  platform: string;
  genre: string;
  releaseYear?: number;
  condition: GameCondition;
  hasBox: boolean;
  hasManual: boolean;
  price?: number;
  showOnMap: boolean;
  photos: string[];
  notes?: string;
}

interface AddGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AddGameData) => void;
}

interface FormState {
  gameId: string;
  title: string;
  platform: string;
  genre: string;
  releaseYear: string;
  condition: GameCondition | "";
  hasBox: boolean;
  hasManual: boolean;
  price: string;
  showOnMap: boolean;
  notes: string;
}

type FormErrors = Partial<Record<"title" | "condition" | "price", string>>;

const CONDITION_OPTIONS: Array<{ value: GameCondition; label: string }> = [
  { value: "new", label: "Новая" },
  { value: "like_new", label: "Как новая" },
  { value: "good", label: "Хорошая" },
  { value: "fair", label: "Удовлетворительная" },
  { value: "poor", label: "Плохая" },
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
  genre: "",
  releaseYear: "",
  condition: "",
  hasBox: true,
  hasManual: false,
  price: "",
  showOnMap: false,
  notes: "",
};

const INPUT_CLASS =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900";

const READONLY_CLASS = cn(
  INPUT_CLASS,
  "bg-zinc-50 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400",
);

const LABEL_CLASS = "text-sm font-medium text-zinc-700 dark:text-zinc-200";

/** Price is optional, but a value must be a positive number. */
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

export function AddGameModal({ isOpen, onClose, onSubmit }: AddGameModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [recommendedPrice, setRecommendedPrice] = useState<
    number | undefined
  >();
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
      setRecommendedPrice(undefined);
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
    form.condition !== "" &&
    priceError(form.price) === undefined;

  function handleGameChange(value: string, option?: ComboboxOption) {
    const game = option?.data as Game | undefined;

    setForm((prev) => ({
      ...prev,
      title: value,
      gameId: game?.id ?? "",
      platform: game?.platform ?? "",
      genre: game?.genre ?? "",
      releaseYear:
        game?.releaseYear !== undefined ? String(game.releaseYear) : "",
    }));
    setRecommendedPrice(game?.averageMarketPrice);

    if (errors.title !== undefined) {
      setErrors((prev) => ({ ...prev, title: undefined }));
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));

    if (key === "condition" && errors.condition !== undefined) {
      setErrors((prev) => ({ ...prev, condition: undefined }));
    }

    if (key === "price" && errors.price !== undefined) {
      setErrors((prev) => ({ ...prev, price: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const condition = form.condition;
    const nextErrors: FormErrors = {};

    if (form.title.trim() === "" || form.gameId === "") {
      nextErrors.title = "Выберите игру из списка";
    }

    if (condition === "") {
      nextErrors.condition = "Выберите состояние";
    }

    const invalidPrice = priceError(form.price);

    if (invalidPrice) {
      nextErrors.price = invalidPrice;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    // Validation above already rejected an empty condition; this narrows the
    // union for the payload.
    if (condition === "") {
      return;
    }

    const price = form.price.trim();

    onSubmit({
      gameId: form.gameId,
      title: form.title.trim(),
      platform: form.platform,
      genre: form.genre,
      releaseYear:
        form.releaseYear.trim() === "" ? undefined : Number(form.releaseYear),
      condition,
      hasBox: form.hasBox,
      hasManual: form.hasManual,
      price: price === "" ? undefined : Number(price),
      showOnMap: form.showOnMap,
      photos: [],
      notes: form.notes.trim() === "" ? undefined : form.notes.trim(),
    });

    setForm(INITIAL_FORM);
    setErrors({});
    setRecommendedPrice(undefined);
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
        aria-label="Добавить игру в инвентарь"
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
            Добавить игру в инвентарь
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
              <input
                type="text"
                readOnly
                value={form.platform}
                placeholder="—"
                className={READONLY_CLASS}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className={LABEL_CLASS}>Жанр</span>
              <input
                type="text"
                readOnly
                value={form.genre}
                placeholder="—"
                className={READONLY_CLASS}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className={LABEL_CLASS}>Год выпуска</span>
              <input
                type="number"
                readOnly
                value={form.releaseYear}
                placeholder="—"
                className={READONLY_CLASS}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className={LABEL_CLASS}>Состояние</span>
              <select
                value={form.condition}
                onChange={(event) =>
                  update("condition", event.target.value as GameCondition)
                }
                className={INPUT_CLASS}
              >
                <option value="" disabled>
                  Выберите состояние
                </option>
                {CONDITION_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.condition ? (
                <p className="text-xs text-red-600 dark:text-red-400">
                  {errors.condition}
                </p>
              ) : null}
            </label>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-200">
              <input
                type="checkbox"
                checked={form.hasBox}
                onChange={(event) => update("hasBox", event.target.checked)}
                className="h-4 w-4 rounded border-zinc-300"
              />
              Есть коробка
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-200">
              <input
                type="checkbox"
                checked={form.hasManual}
                onChange={(event) => update("hasManual", event.target.checked)}
                className="h-4 w-4 rounded border-zinc-300"
              />
              Есть инструкция
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className={LABEL_CLASS}>Цена</span>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="1"
                value={form.price}
                onChange={(event) => update("price", event.target.value)}
                placeholder="Желаемая цена"
                className={cn(INPUT_CLASS, "pr-10")}
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-zinc-400">
                ₽
              </span>
            </div>
            {errors.price ? (
              <p className="text-xs text-red-600 dark:text-red-400">
                {errors.price}
              </p>
            ) : null}
            {recommendedPrice !== undefined ? (
              <button
                type="button"
                onClick={() => update("price", String(recommendedPrice))}
                className="self-start text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                💡 Рекомендуемая цена: {recommendedPrice} ₽
              </button>
            ) : null}
          </div>

          <label className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200">
            <input
              type="checkbox"
              checked={form.showOnMap}
              onChange={(event) => update("showOnMap", event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-zinc-300"
            />
            Показать мою локацию на карте (в радиусе 1 км)
          </label>

          <div className="flex flex-col gap-2">
            <span className={LABEL_CLASS}>Фотографии</span>
            <button
              type="button"
              className="self-start rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              📷 Загрузить фото
            </button>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Загрузка фотографий будет доступна позже
            </p>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className={LABEL_CLASS}>Комментарии</span>
            <textarea
              rows={4}
              value={form.notes}
              onChange={(event) => update("notes", event.target.value)}
              placeholder="Дополнительные комментарии о состоянии игры…"
              className={INPUT_CLASS}
            />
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
