import type { Metadata } from "next";

import { GameCard } from "@/components/GameCard";
import {
  SAMPLE_LISTINGS,
  listingDistanceKm,
  publicLocationCentroid,
} from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Browse console games available for exchange on GameEx.",
};

export default function CatalogPage() {
  const reference = publicLocationCentroid();

  return (
    <div className="flex flex-col gap-8 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Game catalogue
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300">
          Every copy listed here is owned by a GameEx member and open to a trade
          proposal.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_LISTINGS.map((listing) => (
          <GameCard
            key={listing.copy.id}
            game={listing.game}
            copy={listing.copy}
            ownerCity={listing.owner?.city}
            distanceKm={listingDistanceKm(listing, reference)}
          />
        ))}
      </div>
    </div>
  );
}
