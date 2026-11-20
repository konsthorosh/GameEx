"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { CONDITIONS, conditionLabel, PLATFORMS } from "@/lib/games";
import { SAMPLE_GAMES } from "@/lib/sample-data";

const INPUT_CLASS =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900";

export function AddGameForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Persistence arrives with the backend; for now just acknowledge.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
        Copy saved locally. It will appear in the catalogue once the backend is
        connected.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 sm:grid-cols-2"
      aria-label="Add a game copy"
    >
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Game
        </span>
        <select
          name="gameId"
          className={INPUT_CLASS}
          defaultValue={SAMPLE_GAMES[0]?.id}
        >
          {SAMPLE_GAMES.map((game) => (
            <option key={game.id} value={game.id}>
              {game.title}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Platform
        </span>
        <select
          name="platform"
          className={INPUT_CLASS}
          defaultValue={PLATFORMS[0]}
        >
          {PLATFORMS.map((platform) => (
            <option key={platform} value={platform}>
              {platform}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Condition
        </span>
        <select
          name="condition"
          className={INPUT_CLASS}
          defaultValue={CONDITIONS[0]}
        >
          {CONDITIONS.map((condition) => (
            <option key={condition} value={condition}>
              {conditionLabel(condition)}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Extras
        </span>
        <div className="flex gap-4 pt-1">
          <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            <input type="checkbox" name="hasBox" defaultChecked />
            Original box
          </label>
          <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            <input type="checkbox" name="hasManual" defaultChecked />
            Manual
          </label>
        </div>
      </div>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Purchase price (USD)
        </span>
        <input
          type="number"
          name="purchasePrice"
          min={0}
          step="0.01"
          placeholder="24.99"
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Asking price (USD)
        </span>
        <input
          type="number"
          name="askingPrice"
          min={0}
          step="0.01"
          placeholder="22.00"
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Notes
        </span>
        <textarea
          name="notes"
          rows={4}
          placeholder="Scratches, included extras, preferred platforms…"
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Photo URLs (comma separated)
        </span>
        <input
          type="text"
          name="photos"
          placeholder="https://example.com/photo-1.jpg, https://example.com/photo-2.jpg"
          className={INPUT_CLASS}
        />
      </label>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
        >
          Add copy
        </button>
      </div>
    </form>
  );
}
