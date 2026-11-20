"use client";

import { useState } from "react";

import { Badge } from "@/components/Badge";
import { conditionLabel, conditionVariant } from "@/lib/games";
import type { Listing } from "@/lib/sample-data";
import { cn, formatDistance, formatPrice, haversineKm } from "@/lib/utils";

interface MapClientProps {
  listings: Listing[];
  /** Point distances are measured from. */
  reference: { latitude: number; longitude: number; label: string };
  radiiKm?: readonly number[];
}

interface NearbyListing {
  listing: Listing;
  distanceKm: number;
}

const DEFAULT_RADII_KM = [5, 10, 25, 50];

export function MapClient({
  listings,
  reference,
  radiiKm = DEFAULT_RADII_KM,
}: MapClientProps) {
  const [radiusKm, setRadiusKm] = useState<number>(
    radiiKm[0] ?? DEFAULT_RADII_KM[0],
  );

  const nearby: NearbyListing[] = listings
    .map((listing) => {
      const { owner } = listing;

      if (
        !owner?.isPublicLocation ||
        owner.latitude === undefined ||
        owner.longitude === undefined
      ) {
        return null;
      }

      return {
        listing,
        distanceKm: haversineKm(
          reference.latitude,
          reference.longitude,
          owner.latitude,
          owner.longitude,
        ),
      };
    })
    .filter(
      (item): item is NearbyListing =>
        item !== null && item.distanceKm <= radiusKm,
    )
    .sort((a, b) => a.distanceKm - b.distanceKm);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Searching around{" "}
          <span className="font-medium text-zinc-700 dark:text-zinc-200">
            {reference.label}
          </span>
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Search radius"
        >
          {radiiKm.map((radius) => (
            <button
              key={radius}
              type="button"
              onClick={() => setRadiusKm(radius)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                radius === radiusKm
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800",
              )}
            >
              {radius} km
            </button>
          ))}
        </div>
      </div>

      {/* Interactive map mounts here once the map provider is wired up. */}
      <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-500">
        Map placeholder — {nearby.length} copies within {radiusKm} km
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {nearby.length} {nearby.length === 1 ? "copy" : "copies"} within{" "}
          {radiusKm} km
        </p>

        {nearby.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
            No public listings in this radius. Try a larger one.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {nearby.map(({ listing, distanceKm: distance }) => (
              <li
                key={listing.copy.id}
                className="flex flex-col gap-2 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                      {listing.game.title}
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {listing.game.platform}
                    </p>
                  </div>
                  <Badge variant={conditionVariant(listing.copy.condition)}>
                    {conditionLabel(listing.copy.condition)}
                  </Badge>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {listing.copy.askingPrice !== undefined
                      ? formatPrice(listing.copy.askingPrice)
                      : "Price on request"}
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400">
                    {formatDistance(distance)} away
                    {listing.owner?.city ? ` · ${listing.owner.city}` : ""}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
