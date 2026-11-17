import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GameCard } from "@/components/GameCard";
import { formatPrice } from "@/lib/utils";
import {
  SAMPLE_GAMES,
  SAMPLE_PROFILES,
  copiesForGame,
  listingDistanceKm,
  publicLocationCentroid,
} from "@/lib/sample-data";

interface GamePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return SAMPLE_GAMES.map((game) => ({ id: game.id }));
}

export async function generateMetadata({
  params,
}: GamePageProps): Promise<Metadata> {
  const { id } = await params;
  const game = SAMPLE_GAMES.find((item) => item.id === id);

  return {
    title: game?.title ?? "Game",
    description: game?.description,
  };
}

export default async function GamePage({ params }: GamePageProps) {
  const { id } = await params;
  const game = SAMPLE_GAMES.find((item) => item.id === id);

  if (!game) {
    notFound();
  }

  const reference = publicLocationCentroid();
  const copies = copiesForGame(id);

  return (
    <div className="flex flex-col gap-8 py-12">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          {game.platform}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {game.title}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300">
          {game.genre}
          {game.releaseYear ? ` · ${game.releaseYear}` : ""}
          {game.averageMarketPrice !== undefined
            ? ` · Market avg ${formatPrice(game.averageMarketPrice)}`
            : ""}
        </p>
        {game.description ? (
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {game.description}
          </p>
        ) : null}
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Copies available for exchange ({copies.length})
        </h2>

        {copies.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
            No members are offering this game yet.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copies.map((copy) => {
              const owner = SAMPLE_PROFILES.find(
                (profile) => profile.userId === copy.userId,
              );

              return (
                <GameCard
                  key={copy.id}
                  game={game}
                  copy={copy}
                  ownerCity={owner?.city}
                  distanceKm={listingDistanceKm(
                    { copy, game, owner },
                    reference,
                  )}
                />
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
