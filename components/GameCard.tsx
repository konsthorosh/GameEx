import Link from "next/link";

import type { Game, UserGameCopy } from "@/types";

import { Badge } from "@/components/Badge";
import {
  conditionLabel,
  conditionVariant,
  listingStatusVariant,
} from "@/lib/games";
import { formatDistance, formatPrice } from "@/lib/utils";

interface GameCardProps {
  /** Catalogue title. */
  game: Game;
  /** The physical copy being offered. */
  copy: UserGameCopy;
  /** Owner's city, when their location is public. */
  ownerCity?: string;
  /** Distance from the searcher, when known. */
  distanceKm?: number;
}

export function GameCard({ game, copy, ownerCity, distanceKm }: GameCardProps) {
  const location =
    ownerCity || distanceKm !== undefined
      ? [ownerCity, distanceKm !== undefined && formatDistance(distanceKm)]
          .filter(Boolean)
          .join(" · ")
      : undefined;

  return (
    <Link href={`/games/${game.id}`} className="group block h-full">
      <article className="flex h-full flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-shadow group-hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            {game.title}
          </h3>
          <Badge variant={conditionVariant(copy.condition)}>
            {conditionLabel(copy.condition)}
          </Badge>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {game.platform} · {game.genre}
          {game.releaseYear ? ` · ${game.releaseYear}` : ""}
        </p>

        <p className="text-xs text-zinc-400 dark:text-zinc-500">
          {[copy.hasBox && "Box", copy.hasManual && "Manual"]
            .filter(Boolean)
            .join(" · ") || "No box or manual"}
        </p>

        {copy.notes ? (
          <p className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-300">
            {copy.notes}
          </p>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-3 pt-1">
          <div>
            <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {copy.askingPrice !== undefined
                ? formatPrice(copy.askingPrice)
                : "Price on request"}
            </p>
            {game.averageMarketPrice !== undefined ? (
              <p className="text-xs text-zinc-400">
                Market avg {formatPrice(game.averageMarketPrice)}
              </p>
            ) : null}
          </div>
          <Badge variant={listingStatusVariant(copy.status)}>
            {copy.status}
          </Badge>
        </div>

        {location ? (
          <p className="text-xs text-zinc-400 dark:text-zinc-500">{location}</p>
        ) : null}
      </article>
    </Link>
  );
}
