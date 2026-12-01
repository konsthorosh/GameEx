"use client";

import { useState } from "react";

import { AddGameModal, type AddGameData } from "@/components/AddGameModal";
import {
  AddWishlistModal,
  type WishlistData,
  type WishlistCondition,
} from "@/components/AddWishlistModal";
import type { GameCondition, Platform } from "@/types";
import { cn } from "@/lib/utils";

interface MyGame {
  id: string;
  title: string;
  platform: Platform;
  condition: GameCondition;
  price: number;
  hasBox: boolean;
  hasManual: boolean;
}

interface WishlistItem {
  id: string;
  title: string;
  platform: string;
  maxPrice?: number;
  minCondition: WishlistCondition;
  notifyMe: boolean;
}

const CONDITION_LABELS: Record<GameCondition, string> = {
  new: "Новая",
  like_new: "Как новая",
  good: "Хорошая",
  fair: "Удовлетворительная",
  poor: "Плохая",
};

const CONDITION_STYLES: Record<GameCondition, string> = {
  new: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  like_new: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  good: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  fair: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  poor: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const WISHLIST_CONDITION_LABELS: Record<WishlistCondition, string> = {
  any: "Любое состояние",
  good_or_better: "Хорошая или лучше",
  like_new_or_better: "Как новая или новая",
};

const INITIAL_GAMES: MyGame[] = [
  {
    id: "mg-001",
    title: "The Witcher 3: Wild Hunt — Complete Edition",
    platform: "PlayStation 5",
    condition: "good",
    price: 2500,
    hasBox: true,
    hasManual: true,
  },
  {
    id: "mg-002",
    title: "Forza Horizon 5",
    platform: "Xbox Series X|S",
    condition: "like_new",
    price: 3000,
    hasBox: true,
    hasManual: false,
  },
  {
    id: "mg-003",
    title: "The Legend of Zelda: Tears of the Kingdom",
    platform: "Nintendo Switch",
    condition: "new",
    price: 4500,
    hasBox: true,
    hasManual: true,
  },
  {
    id: "mg-004",
    title: "Elden Ring",
    platform: "PlayStation 4",
    condition: "fair",
    price: 2000,
    hasBox: false,
    hasManual: false,
  },
];

const INITIAL_WISHLIST: WishlistItem[] = [
  {
    id: "wl-001",
    title: "Baldur's Gate 3",
    platform: "PlayStation 5",
    maxPrice: 3500,
    minCondition: "good_or_better",
    notifyMe: true,
  },
  {
    id: "wl-002",
    title: "Starfield",
    platform: "Xbox Series X|S",
    maxPrice: 4000,
    minCondition: "like_new_or_better",
    notifyMe: true,
  },
  {
    id: "wl-003",
    title: "God of War Ragnarök",
    platform: "PlayStation 5",
    maxPrice: 3000,
    minCondition: "any",
    notifyMe: false,
  },
];

const CARD_CLASS =
  "rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900";

const PRIMARY_BUTTON =
  "rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500";

const SECONDARY_BUTTON =
  "rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800";

const SMALL_BUTTON =
  "rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800";

const INPUT_CLASS =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900";

function formatRub(amount: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(amount)} ₽`;
}

export default function ProfilePage() {
  const [address, setAddress] = useState("");
  const [isLocationPublic, setIsLocationPublic] = useState(false);
  const [myGames, setMyGames] = useState<MyGame[]>(INITIAL_GAMES);
  const [wishlist, setWishlist] = useState<WishlistItem[]>(INITIAL_WISHLIST);
  const [isAddGameModalOpen, setAddGameModalOpen] = useState(false);
  const [isAddWishlistModalOpen, setAddWishlistModalOpen] = useState(false);

  function handleAddGame(data: AddGameData) {
    const game: MyGame = {
      id: `mg-${Date.now()}`,
      title: data.title,
      platform: (data.platform || "PC") as Platform,
      condition: data.condition,
      price: data.price ?? 0,
      hasBox: data.hasBox,
      hasManual: data.hasManual,
    };

    setMyGames((prev) => [game, ...prev]);
    console.log("Добавлена игра в инвентарь:", game, "isLocationPublic:", isLocationPublic);
  }

  function handleAddWishlist(data: WishlistData) {
    const item: WishlistItem = {
      id: `wl-${Date.now()}`,
      title: data.title,
      platform: data.platform,
      maxPrice: data.maxPrice,
      minCondition: data.minCondition,
      notifyMe: data.notifyMe,
    };

    setWishlist((prev) => [item, ...prev]);
    console.log("Добавлено в вишлист:", item);
  }

  function removeGame(id: string) {
    setMyGames((prev) => prev.filter((game) => game.id !== id));
  }

  function removeWishlistItem(id: string) {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="flex flex-col gap-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Профиль
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300">
          Управляйте своим инвентарём, вишлистом и местоположением для обмена.
        </p>
      </header>

      <section className={CARD_CLASS} aria-labelledby="location-title">
        <h2
          id="location-title"
          className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
        >
          📍 Местоположение
        </h2>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              console.log("Определить местоположение автоматически")
            }
            className={SECONDARY_BUTTON}
          >
            📍 Определить автоматически
          </button>
          <button
            type="button"
            onClick={() => console.log("Выбрать местоположение на карте")}
            className={SECONDARY_BUTTON}
          >
            🗺️ Выбрать на карте
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-1.5">
          <label
            htmlFor="exchange-address"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
          >
            Адрес для обмена
          </label>
          <input
            id="exchange-address"
            type="text"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="г. Москва, ул. Примерная, д. 1"
            className={INPUT_CLASS}
          />
          <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Укажите адрес по которому вы готовы совершать обмен. Мы рекомендуем
            указывать адрес ближайшего общественного здания, магазина,
            административного здания или остановки общественного транспорта.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-1.5">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Координаты
          </span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            55.7558, 37.6173
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-3 p-4 rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isLocationPublic}
              onChange={(event) => setIsLocationPublic(event.target.checked)}
              className="sr-only"
            />
            <div className={`relative h-6 w-11 rounded-full transition-colors duration-200 ${isLocationPublic ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-600"}`}>
              <div className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${isLocationPublic ? "translate-x-5" : ""}`}></div>
            </div>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Показывать мое местоположение на карте для всех моих игр (в радиусе 1 км)
            </span>
          </label>
          <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Если выключено, ваши игры будут видны в общем каталоге, но не на карте.
          </p>
        </div>
      </section>

      <section className={CARD_CLASS} aria-labelledby="my-games-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="my-games-title"
            className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
          >
            🎮 Мои игры
          </h2>
          <button
            type="button"
            onClick={() => setAddGameModalOpen(true)}
            className={PRIMARY_BUTTON}
          >
            ➕ Добавить игру
          </button>
        </div>

        {myGames.length === 0 ? (
          <div className="mt-6 flex flex-col items-center gap-4 rounded-xl border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              У вас пока нет игр. Добавьте первую игру для обмена!
            </p>
            <button
              type="button"
              onClick={() => setAddGameModalOpen(true)}
              className={PRIMARY_BUTTON}
            >
              ➕ Добавить первую игру
            </button>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {myGames.map((game) => (
              <article
                key={game.id}
                className="flex flex-col gap-3 rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md dark:border-zinc-800"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {game.title}
                  </h3>
                  <span className="inline-flex shrink-0 items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    {game.platform}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                      CONDITION_STYLES[game.condition],
                    )}
                  >
                    {CONDITION_LABELS[game.condition]}
                  </span>
                </div>

                <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                  {formatRub(game.price)}
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-zinc-600 dark:text-zinc-300">
                  <span>📦 Коробка {game.hasBox ? "✓" : "✗"}</span>
                  <span>📖 Мануал {game.hasManual ? "✓" : "✗"}</span>
                </div>

                <div className="mt-auto flex gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => console.log("Редактировать игру:", game.id)}
                    className={SMALL_BUTTON}
                  >
                    ✏️ Редактировать
                  </button>
                  <button
                    type="button"
                    onClick={() => removeGame(game.id)}
                    className={SMALL_BUTTON}
                  >
                    🗑️ Удалить
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className={CARD_CLASS} aria-labelledby="wishlist-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="wishlist-title"
            className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
          >
            🎯 Вишлист
          </h2>
          <button
            type="button"
            onClick={() => setAddWishlistModalOpen(true)}
            className={PRIMARY_BUTTON}
          >
            ➕ Добавить в вишлист
          </button>
        </div>

        {wishlist.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
            Добавьте игры, которые вы ищете для обмена
          </p>
        ) : (
          <ul className="mt-5 flex flex-col gap-3">
            {wishlist.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 p-4 transition-shadow hover:shadow-md dark:border-zinc-800"
              >
                <div className="flex flex-col gap-1">
                  <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.title}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {item.platform}
                    {item.maxPrice !== undefined
                      ? ` · до ${formatRub(item.maxPrice)}`
                      : ""}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {WISHLIST_CONDITION_LABELS[item.minCondition]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeWishlistItem(item.id)}
                  className={SMALL_BUTTON}
                >
                  🗑️ Удалить
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <AddGameModal
        isOpen={isAddGameModalOpen}
        onClose={() => setAddGameModalOpen(false)}
        onSubmit={handleAddGame}
      />
      <AddWishlistModal
        isOpen={isAddWishlistModalOpen}
        onClose={() => setAddWishlistModalOpen(false)}
        onSubmit={handleAddWishlist}
      />
    </div>
  );
}
