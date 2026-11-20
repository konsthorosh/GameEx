import type { Metadata } from "next";

import { SettingsForm } from "@/components/SettingsForm";
import { SAMPLE_PROFILES } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Настройки",
  description: "Настройки профиля и видимости локации на GameEx.",
};

export default function ProfileSettingsPage() {
  const profile = SAMPLE_PROFILES[0];

  if (!profile) {
    throw new Error("No sample profile available.");
  }

  return (
    <div className="flex flex-col gap-8 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Настройки
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300">
          Управляйте профилем и видимостью вашей локации для обмена.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Профиль
        </h2>
        <SettingsForm initialProfile={profile} />
      </section>
    </div>
  );
}
