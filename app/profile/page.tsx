import type { Metadata } from "next";

import { AddGameForm } from "@/components/AddGameForm";
import { SettingsForm } from "@/components/SettingsForm";
import { SAMPLE_PROFILES } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your GameEx profile, shelf and reputation.",
};

export default function ProfilePage() {
  const profile = SAMPLE_PROFILES[0];

  if (!profile) {
    throw new Error("No sample profile available.");
  }

  return (
    <div className="flex flex-col gap-12 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Profile
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300">
          Signed in as {profile.displayName}. Sign-in itself arrives with the
          backend integration.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Profile settings
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Your location is only ever shown to other members while the toggle
            below is on.
          </p>
        </div>
        <SettingsForm initialProfile={profile} />
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Add a copy
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            List a game from your shelf so other members can propose a swap.
          </p>
        </div>
        <AddGameForm />
      </section>
    </div>
  );
}
