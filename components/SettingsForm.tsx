"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const INPUT_CLASS =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900";

interface SettingsFormProps {
  initialProfile: {
    displayName: string;
    bio?: string;
    city?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    contactPhone?: string;
    isPublicLocation: boolean;
  };
}

export function SettingsForm({ initialProfile }: SettingsFormProps) {
  const [saved, setSaved] = useState(false);
  const [isPublicLocation, setIsPublicLocation] = useState(
    initialProfile.isPublicLocation,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Persistence arrives with the backend; for now just acknowledge.
    setSaved(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 sm:grid-cols-2"
      aria-label="Profile settings"
    >
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Display name
        </span>
        <input
          name="displayName"
          defaultValue={initialProfile.displayName}
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Contact phone
        </span>
        <input
          name="contactPhone"
          defaultValue={initialProfile.contactPhone}
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Bio
        </span>
        <textarea
          name="bio"
          rows={3}
          defaultValue={initialProfile.bio}
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          City
        </span>
        <input
          name="city"
          defaultValue={initialProfile.city}
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Street address
        </span>
        <input
          name="address"
          defaultValue={initialProfile.address}
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Latitude
        </span>
        <input
          type="number"
          name="latitude"
          step="any"
          defaultValue={initialProfile.latitude}
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-200">
          Longitude
        </span>
        <input
          type="number"
          name="longitude"
          step="any"
          defaultValue={initialProfile.longitude}
          className={INPUT_CLASS}
        />
      </label>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <label className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-200">
          <input
            type="checkbox"
            checked={isPublicLocation}
            onChange={(event) => setIsPublicLocation(event.target.checked)}
            className="h-4 w-4 rounded border-zinc-300"
          />
          Show my location to other members on the map
        </label>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          When this is off, your copies still appear in the catalogue but your
          distance is never calculated or shown.
        </p>
      </div>

      <div className="flex items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
        >
          Save settings
        </button>
        {saved ? (
          <span className="text-sm text-emerald-600 dark:text-emerald-400">
            Saved locally.
          </span>
        ) : null}
      </div>
    </form>
  );
}
