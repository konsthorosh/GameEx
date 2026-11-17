import type { Metadata } from "next";

import { MapClient } from "@/components/MapClient";
import { MAP_RADII_KM } from "@/lib/games";
import { SAMPLE_LISTINGS, publicLocationCentroid } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Map",
  description: "Find GameEx members and their copies near you.",
};

export default function MapPage() {
  const centroid = publicLocationCentroid();

  return (
    <div className="flex flex-col gap-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Map
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300">
          Copies from members who share their location, measured from the centre
          of the GameEx community. The interactive map replaces the placeholder
          once a map provider is wired up.
        </p>
      </header>

      <MapClient
        listings={SAMPLE_LISTINGS}
        reference={{ ...centroid, label: "Berlin" }}
        radiiKm={MAP_RADII_KM}
      />
    </div>
  );
}
